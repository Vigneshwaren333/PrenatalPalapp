import { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Ionicons } from '@expo/vector-icons';
import EventFormModal from '../components/EventFormModal';
import { useApp } from '../context/AppContext';
import { palette, categoryColors } from '../theme/colors';
import ScreenWrapper from '../components/ScreenWrapper';

const CalendarScreen = () => {
  const { events, addEvent, deleteEvent, fetchEvents } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const markedDates = useMemo(() => {
    const marks = {};
    events.forEach((evt) => {
      const color = categoryColors[evt.type] || palette.primary;
      if (!marks[evt.date]) {
        marks[evt.date] = { dots: [{ color }] };
      } else {
        marks[evt.date].dots.push({ color });
      }
    });
    marks[selectedDate] = { ...(marks[selectedDate] || {}), selected: true, selectedColor: palette.primary };
    return marks;
  }, [events, selectedDate]);

  const dayEvents = events.filter((evt) => evt.date === selectedDate).sort((a, b) => a.time.localeCompare(b.time));
  const upcoming = [...events].sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)).slice(0, 5);

  const handleAddEvent = async (data) => {
    await addEvent(data);
    setShowModal(false);
  };

  const renderEvent = ({ item }) => (
    <View style={styles.eventCard}>
      <View style={[styles.badge, { backgroundColor: categoryColors[item.type] || palette.primary }]} />
      <View style={{ flex: 1 }}>
        <Text style={styles.eventTitle}>{item.title || 'Event'}</Text>
        <Text style={styles.eventMeta}>
          {item.type} · {item.date} at {item.time}
        </Text>
        {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
      </View>
      <TouchableOpacity onPress={() => deleteEvent(item.id)} accessibilityLabel="Delete event">
        <Ionicons name="trash-outline" size={20} color={palette.subtext} />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScreenWrapper>
      <View style={styles.screen}>
      <Calendar
        markingType="multi-dot"
        markedDates={markedDates}
        onDayPress={(day) => {
          setSelectedDate(day.dateString);
          setShowModal(true);
        }}
        theme={{
          calendarBackground: palette.cream,
          textSectionTitleColor: palette.subtext,
          todayTextColor: palette.primary,
          dayTextColor: palette.text,
          arrowColor: palette.primary,
          monthTextColor: palette.text,
        }}
      />

      <View style={styles.headerRow}>
        <Text style={styles.heading}>Events on {selectedDate}</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setShowModal(true)} accessibilityLabel="Add event">
          <Ionicons name="add" size={18} color="#fff" />
          <Text style={styles.addLabel}>Add</Text>
        </TouchableOpacity>
      </View>

      {dayEvents.length === 0 ? <Text style={styles.empty}>No events yet. Tap a date to add one.</Text> : null}
      <FlatList data={dayEvents} renderItem={renderEvent} keyExtractor={(item) => item.id} />

      <Text style={[styles.heading, { marginTop: 16 }]}>Upcoming</Text>
      {upcoming.length === 0 ? <Text style={styles.empty}>You have no upcoming items.</Text> : null}
      <FlatList data={upcoming} renderItem={renderEvent} keyExtractor={(item) => `${item.id}-up`} />

      <EventFormModal visible={showModal} onClose={() => setShowModal(false)} onSubmit={handleAddEvent} defaultDate={selectedDate} />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.cream,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  heading: {
    fontSize: 18,
    fontWeight: '800',
    color: palette.text,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  addButton: {
    backgroundColor: palette.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  addLabel: {
    color: '#fff',
    fontWeight: '700',
  },
  eventCard: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 10,
    padding: 12,
    borderRadius: 14,
    borderColor: palette.border,
    borderWidth: 1,
  },
  badge: {
    width: 10,
    height: 10,
    borderRadius: 6,
    marginTop: 6,
  },
  eventTitle: {
    fontWeight: '700',
    color: palette.text,
  },
  eventMeta: {
    color: palette.subtext,
    fontSize: 13,
    marginTop: 2,
  },
  notes: {
    color: palette.subtext,
    marginTop: 6,
  },
  empty: {
    paddingHorizontal: 16,
    paddingTop: 6,
    color: palette.subtext,
  },
});

export default CalendarScreen;

