import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { palette } from '../theme/colors';
import MonthTabs from '../components/MonthTabs';
import { useApp } from '../context/AppContext';
import ScreenWrapper from '../components/ScreenWrapper';

const OnboardingScreen = () => {
  const { updateProfile } = useApp();
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [month, setMonth] = useState(2);

  const handleContinue = async () => {
    await updateProfile({ name: name.trim() || 'Friend', currentMonth: month });
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Welcome to PrenatalPal</Text>
        <Text style={styles.subheading}>We tailor gentle guidance to your month.</Text>

        <Text style={styles.label}>What should we call you?</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          style={styles.input}
          accessibilityLabel="Your name"
        />

        <Text style={[styles.label, { marginTop: 12 }]}>Which month are you in?</Text>
        <MonthTabs activeMonth={month} onChange={setMonth} />

        <TouchableOpacity style={styles.cta} onPress={handleContinue} accessibilityLabel="Continue to app">
          <Text style={styles.ctaText}>Continue</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.footnote}>
        <Text style={styles.footnoteText}>We keep data on this device only for this MVP.</Text>
      </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: palette.cream,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    gap: 12,
    shadowColor: palette.shadow,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: palette.text,
  },
  subheading: {
    color: palette.subtext,
    marginBottom: 8,
  },
  label: {
    color: palette.text,
    fontWeight: '700',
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
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  footnote: {
    marginTop: 16,
    alignItems: 'center',
  },
  footnoteText: {
    color: palette.subtext,
    fontSize: 13,
  },
});

export default OnboardingScreen;

