import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MonthTabs from '../components/MonthTabs';
import { useApp } from '../context/AppContext';
import { palette } from '../theme/colors';
import ScreenWrapper from '../components/ScreenWrapper';

const ProfileScreen = () => {

  const { profile, updateProfile, setCurrentMonth, authUser } = useApp();
  const [name, setName] = useState(profile.name || '');
  const [month, setMonth] = useState(profile.currentMonth || 2);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await updateProfile({ name: name.trim() || 'Friend', currentMonth: month });
    await setCurrentMonth(month);
    setSaving(false);
  };

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Profile</Text>
        <Text style={styles.subheading}>Personalize your greetings and default month.</Text>

        <View style={[styles.card, { alignItems: 'center', paddingTop: 28 }]}>
          <View style={styles.avatarWrapper}>
            <Ionicons name="person-circle" size={80} color={palette.primary} />
          </View>
          <Text style={styles.email}>{authUser?.email || 'No email'}</Text>
          <Text style={styles.label}>Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            style={styles.input}
            accessibilityLabel="Name"
          />
          <Text style={[styles.label, { marginTop: 12 }]}>Month of pregnancy</Text>
          <MonthTabs activeMonth={month} onChange={setMonth} />
          <TouchableOpacity style={[styles.cta, saving && styles.ctaDisabled]} onPress={handleSave} disabled={saving} accessibilityLabel="Save profile">
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={saving ? 'time-outline' : 'checkmark-circle'} size={22} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.ctaText}>{saving ? 'Saving...' : 'Save'}</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Privacy</Text>
          <Text style={styles.body}>Your data stays on this device for this MVP.</Text>
          <Text style={styles.body}>We only store name, month, saved tips, and calendar events locally.</Text>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: palette.cream,
    gap: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.text,
  },
  subheading: {
    color: palette.subtext,
    marginBottom: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: palette.border,
    gap: 10,
    marginBottom: 12,
  },
  avatarWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: palette.cream,
    borderWidth: 2,
    borderColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  email: {
    color: palette.subtext,
    fontSize: 15,
    marginBottom: 10,
    fontWeight: '600',
  },
  label: {
    fontWeight: '700',
    color: palette.text,
  },
  input: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 12,
    padding: 12,
    backgroundColor: palette.cream,
  },
  cta: {
    backgroundColor: palette.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: palette.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
    width: '70%',
  },
  ctaDisabled: {
    opacity: 0.7,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.3,
  },
  body: {
    color: palette.subtext,
  },
});

export default ProfileScreen;

