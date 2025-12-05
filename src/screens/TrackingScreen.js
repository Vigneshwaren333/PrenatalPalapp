import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { palette } from '../theme/colors';
import ScreenWrapper from '../components/ScreenWrapper';
import { useApp } from '../context/AppContext';

const Card = ({ title, icon, accent, children, subtitle }) => (
  <View style={[styles.card, { borderColor: accent || palette.border }]}>
    <View style={styles.cardHeader}>
      <View style={styles.titleRow}>
        <Ionicons name={icon} size={20} color={accent || palette.primary} />
        <View>
          <Text style={styles.cardTitle}>{title}</Text>
          {subtitle ? <Text style={styles.cardSubtitle}>{subtitle}</Text> : null}
        </View>
      </View>
    </View>
    {children}
  </View>
);

const TrackingScreen = () => {
  const { trackingEntries, addTrackingEntry, fetchTrackingEntries } = useApp();
  const [weight, setWeight] = useState('');
  const [water, setWater] = useState('');
  const [steps, setSteps] = useState('');
  const [mood, setMood] = useState('');

  useEffect(() => {
    fetchTrackingEntries();
  }, [fetchTrackingEntries]);

  const addEntry = async (type, value) => {
    if (!value) return;
    await addTrackingEntry({ type, value });
  };

  return (
    <ScreenWrapper>
      <ScrollView style={styles.screen} contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={styles.heading}>Health Tracking</Text>
      <Text style={styles.subheading}>Log quick stats for today. Data stays on your device.</Text>

      <Card title="Weight Tracker" icon="trending-up" subtitle="Log weight in kg" accent="#C4B5FD">
        <View style={styles.row}>
          <TextInput
            placeholder="Enter weight (kg)"
            keyboardType="decimal-pad"
            value={weight}
            onChangeText={setWeight}
            style={styles.input}
          />
          <TouchableOpacity style={styles.cta} onPress={() => addEntry('weight', weight)}>
            <Text style={styles.ctaText}>Add</Text>
          </TouchableOpacity>
        </View>
      </Card>

      <Card title="Water Intake" icon="water" subtitle="Liters per day" accent="#93C5FD">
        <View style={styles.row}>
          <TextInput
            placeholder="Liters (e.g., 2.5)"
            keyboardType="decimal-pad"
            value={water}
            onChangeText={setWater}
            style={styles.input}
          />
          <TouchableOpacity style={styles.cta} onPress={() => addEntry('water', water)}>
            <Text style={styles.ctaText}>Add</Text>
          </TouchableOpacity>
        </View>
      </Card>

      <Card title="Activity Logger" icon="flame" subtitle="Steps or minutes" accent="#FDBA74">
        <View style={styles.row}>
          <TextInput
            placeholder="Steps today"
            keyboardType="number-pad"
            value={steps}
            onChangeText={setSteps}
            style={styles.input}
          />
          <TouchableOpacity style={styles.cta} onPress={() => addEntry('steps', steps)}>
            <Text style={styles.ctaText}>Add</Text>
          </TouchableOpacity>
        </View>
      </Card>

      <Card title="Mood Journal" icon="happy-outline" subtitle="How are you feeling?" accent="#F9A8D4">
        <View style={styles.row}>
          <TextInput placeholder="Happy, calm, tired..." value={mood} onChangeText={setMood} style={styles.input} />
          <TouchableOpacity style={styles.cta} onPress={() => addEntry('mood', mood)}>
            <Text style={styles.ctaText}>Log</Text>
          </TouchableOpacity>
        </View>
      </Card>

      <Card title="Recent entries" icon="list" subtitle="Latest 10 logs" accent={palette.primary}>
        {trackingEntries.length === 0 ? <Text style={styles.empty}>No entries yet. Add your first log.</Text> : null}
        {trackingEntries.slice(0, 10).map((item) => (
          <View key={item.id} style={styles.entryRow}>
            <View style={[styles.badge, { backgroundColor: '#fff', borderColor: palette.border }]}>
              <Text style={styles.badgeText}>{item.type}</Text>
            </View>
            <Text style={styles.entryValue}>{item.value}</Text>
          </View>
        ))}
      </Card>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.cream,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.text,
  },
  subheading: {
    color: palette.subtext,
    marginBottom: 6,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cardTitle: {
    fontWeight: '800',
    fontSize: 18,
    color: palette.text,
  },
  cardSubtitle: {
    color: palette.subtext,
    fontSize: 13,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 12,
    padding: 12,
    backgroundColor: palette.cream,
  },
  cta: {
    backgroundColor: palette.primary,
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
  },
  empty: {
    color: palette.subtext,
  },
  entryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  badge: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: {
    fontWeight: '700',
    color: palette.subtext,
    textTransform: 'capitalize',
  },
  entryValue: {
    color: palette.text,
    fontWeight: '700',
  },
});

export default TrackingScreen;

