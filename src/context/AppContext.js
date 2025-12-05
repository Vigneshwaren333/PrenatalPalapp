import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase, isSupabaseReady } from '../lib/supabase';

const STORAGE_KEYS = {
  profile: 'pp_profile',
  favorites: 'pp_favorite_tips',
  seen: 'pp_seen_tips',
};

const AppContext = createContext();

const defaultProfile = {
  name: '',
  currentMonth: 2,
};

export const AppProvider = ({ children }) => {
  const [profile, setProfile] = useState(defaultProfile);
  const [favorites, setFavorites] = useState({});
  const [seenTips, setSeenTips] = useState({});
  const [events, setEvents] = useState([]);
  const [trackingEntries, setTrackingEntries] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const [userId, setUserId] = useState(null);
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
      }),
    });
  }, []);

  const requestNotificationPermission = useCallback(async () => {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    if (existingStatus === 'granted') return true;
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        const [profileRaw, favRaw, seenRaw] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.profile),
          AsyncStorage.getItem(STORAGE_KEYS.favorites),
          AsyncStorage.getItem(STORAGE_KEYS.seen),
        ]);
        if (profileRaw) setProfile(JSON.parse(profileRaw));
        if (favRaw) setFavorites(JSON.parse(favRaw));
        if (seenRaw) setSeenTips(JSON.parse(seenRaw));
        // Get Supabase user id
        if (isSupabaseReady()) {
          const { data: { user } = {} } = await supabase.auth.getUser();
          setUserId(user?.id || null);
          setAuthUser(user || null);
        }
        // Listen for auth changes
        if (isSupabaseReady()) {
          supabase.auth.onAuthStateChange((_event, session) => {
            setUserId(session?.user?.id || null);
            setAuthUser(session?.user || null);
          });
        }
      } catch (error) {
        console.warn('Failed to load saved data', error);
      } finally {
        setIsReady(true);
      }
    };
    load();
  }, []);
  // Auth helpers
  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    setUserId(data.user.id);
    setAuthUser(data.user);
    return data.user;
  };

  const signup = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({ email, password }, { emailRedirectTo: null });
    if (error) throw error;
    // If user is returned, login immediately
    if (data.user) {
      setUserId(data.user.id);
      setAuthUser(data.user);
      return data.user;
    }
    // If session is returned, login immediately
    if (data.session?.user) {
      setUserId(data.session.user.id);
      setAuthUser(data.session.user);
      return data.session.user;
    }
    return null;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUserId(null);
    setAuthUser(null);
  };

  const persist = useCallback((key, value) => AsyncStorage.setItem(key, JSON.stringify(value)), []);

  const updateProfile = useCallback(
    async (nextProfile) => {
      const merged = { ...defaultProfile, ...nextProfile };
      setProfile(merged);
      await persist(STORAGE_KEYS.profile, merged);
    },
    [persist],
  );

  const setCurrentMonth = useCallback(
    async (month) => {
      const next = { ...profile, currentMonth: month };
      setProfile(next);
      await persist(STORAGE_KEYS.profile, next);
    },
    [persist, profile],
  );

  const toggleFavorite = useCallback(
    async (tipId) => {
      setFavorites((prev) => {
        const next = { ...prev, [tipId]: !prev[tipId] };
        persist(STORAGE_KEYS.favorites, next);
        return next;
      });
    },
    [persist],
  );

  const markSeen = useCallback(
    async (tipId) => {
      setSeenTips((prev) => {
        if (prev[tipId]) return prev;
        const next = { ...prev, [tipId]: true };
        persist(STORAGE_KEYS.seen, next);
        return next;
      });
    },
    [persist],
  );

  const scheduleReminder = useCallback(
    async (event) => {
      if (!event?.reminderMinutes || !event.date || !event.time) return;
      const permission = await requestNotificationPermission();
      if (!permission) return;
      const eventDate = new Date(`${event.date}T${event.time}:00`);
      const trigger = new Date(eventDate.getTime() - event.reminderMinutes * 60 * 1000);
      if (Number.isNaN(trigger.getTime()) || trigger < new Date()) return;
      await Notifications.scheduleNotificationAsync({
        content: {
          title: event.title || 'Appointment reminder',
          body: `${event.type || 'Event'} at ${event.time}`,
        },
        trigger,
      });
    },
    [requestNotificationPermission],
  );

  const fetchEvents = useCallback(async () => {
    if (!isSupabaseReady() || !userId) return;
    const { data, error } = await supabase
      .from('calendar_events')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: true })
      .order('time', { ascending: true });
    if (error) {
      console.warn('Failed to fetch events', error);
      return;
    }
    setEvents(data || []);
  }, []);

  const addEvent = useCallback(
    async (event) => {
      if (!isSupabaseReady() || !userId) return null;
      const payload = { ...event, user_id: userId };
      const { data, error } = await supabase.from('calendar_events').insert(payload).select().single();
      if (error) {
        console.warn('Failed to add event', error);
        return null;
      }
      setEvents((prev) => [...prev, data]);
      await scheduleReminder({ ...data, reminderMinutes: event.reminderMinutes });
      return data;
    },
    [scheduleReminder, userId],
  );

  const updateEvent = useCallback(
    async (eventId, updates) => {
      if (!isSupabaseReady() || !userId) return;
      const { data, error } = await supabase
        .from('calendar_events')
        .update(updates)
        .eq('id', eventId)
        .eq('user_id', userId)
        .select()
        .single();
      if (error) {
        console.warn('Failed to update event', error);
        return;
      }
      setEvents((prev) => prev.map((evt) => (evt.id === eventId ? data : evt)));
    },
    [userId],
  );

  const deleteEvent = useCallback(
    async (eventId) => {
      if (!isSupabaseReady() || !userId) return;
      const { error } = await supabase
        .from('calendar_events')
        .delete()
        .eq('id', eventId)
        .eq('user_id', userId);
      if (error) {
        console.warn('Failed to delete event', error);
        return;
      }
      setEvents((prev) => prev.filter((evt) => evt.id !== eventId));
    },
    [userId],
  );

  const fetchTrackingEntries = useCallback(async () => {
    if (!isSupabaseReady() || !userId) return;
    const { data, error } = await supabase
      .from('tracking_entries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(50);
    if (error) {
      console.warn('Failed to fetch tracking entries', error);
      return;
    }
    setTrackingEntries(data || []);
  }, [userId]);

  const addTrackingEntry = useCallback(async (entry) => {
    if (!isSupabaseReady() || !userId) return null;
    const payload = { ...entry, user_id: userId };
    const { data, error } = await supabase.from('tracking_entries').insert(payload).select().single();
    if (error) {
      console.warn('Failed to add tracking entry', error);
      return null;
    }
    await fetchTrackingEntries();
    return data;
  }, [userId, fetchTrackingEntries]);

  useEffect(() => {
    if (isSupabaseReady()) {
      fetchEvents();
      fetchTrackingEntries();
    }
  }, [fetchEvents, fetchTrackingEntries]);

  const value = useMemo(
    () => ({
      profile,
      favorites,
      seenTips,
      events,
      trackingEntries,
      isReady,
      userId,
      authUser,
      login,
      signup,
      logout,
      updateProfile,
      setCurrentMonth,
      toggleFavorite,
      markSeen,
      addEvent,
      updateEvent,
      deleteEvent,
      fetchEvents,
      fetchTrackingEntries,
      addTrackingEntry,
    }),
    [
      addEvent,
      addTrackingEntry,
      deleteEvent,
      events,
      favorites,
      fetchEvents,
      fetchTrackingEntries,
      isReady,
      markSeen,
      profile,
      setCurrentMonth,
      toggleFavorite,
      trackingEntries,
      updateEvent,
      updateProfile,
      userId,
      authUser,
      login,
      signup,
      logout,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);

