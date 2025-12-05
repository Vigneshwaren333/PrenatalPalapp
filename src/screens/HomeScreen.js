import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import TipCard from '../components/TipCard';
import { monthlyContent } from '../constants/monthlyContent';
import { useApp } from '../context/AppContext';
import { palette } from '../theme/colors';
import ScreenWrapper from '../components/ScreenWrapper';

const QuickCard = ({ icon, title, subtitle, onPress, color }) => (
  <TouchableOpacity style={[styles.quickCard, { backgroundColor: color }]} onPress={onPress} activeOpacity={0.9}>
    <Ionicons name={icon} size={24} color={palette.text} />
    <View style={{ flex: 1 }}>
      <Text style={styles.quickTitle}>{title}</Text>
      <Text style={styles.quickSubtitle}>{subtitle}</Text>
    </View>
    <Ionicons name="chevron-forward" size={18} color={palette.text} />
  </TouchableOpacity>
);

const HomeScreen = () => {
  const navigation = useNavigation();
  const { profile, favorites, seenTips, toggleFavorite, markSeen } = useApp();
  
  // Get updated profile name - ensure it updates when profile changes
  const displayName = profile?.name && profile.name.trim() ? profile.name : 'there';
  
  const monthContent = monthlyContent[profile.currentMonth] || monthlyContent[2];
  const featured = monthContent.nutrition.slice(0, 2);
  const progress = ((profile.currentMonth - 2) / 5) * 100;

  return (
    <ScreenWrapper>
      <ScrollView style={styles.screen} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.hero}>
        <Text style={styles.greeting}>Hi {displayName} 👋</Text>
        <Text style={styles.subtitle}>Here’s your guide for Month {profile.currentMonth}</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>Month {profile.currentMonth} of 7</Text>
      </View>

      <View style={styles.quickRow}>
        <QuickCard
          icon="restaurant"
          title="Nutrition"
          subtitle="Foods to include & avoid"
          onPress={() => navigation.navigate('Nutrition')}
          color={palette.pink}
        />
        <QuickCard
          icon="calendar"
          title="Calendar"
          subtitle="Appointments & scans"
          onPress={() => navigation.navigate('Calendar')}
          color={palette.mint}
        />
        <QuickCard
          icon="bookmark"
          title="Saved tips"
          subtitle="Favorites to revisit"
          onPress={() => navigation.navigate('Saved')}
          color={palette.lavender}
        />
      </View>

      <Text style={styles.sectionTitle}>Featured this month</Text>
      {featured.map((tip) => (
        <TipCard
          key={tip.id}
          title={tip.title}
          detail={tip.detail}
          isFavorite={!!favorites[tip.id]}
          isSeen={!!seenTips[tip.id]}
          onFavorite={() => toggleFavorite(tip.id)}
          onSeen={() => markSeen(tip.id)}
          onPress={() => navigation.navigate('TipDetail', { tip, month: profile.currentMonth })}
        />
      ))}
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.cream,
  },
  hero: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    shadowColor: palette.shadow,
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.text,
  },
  subtitle: {
    marginTop: 4,
    color: palette.subtext,
  },
  progressBar: {
    height: 8,
    backgroundColor: palette.border,
    borderRadius: 8,
    marginTop: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: palette.primary,
    borderRadius: 8,
  },
  progressText: {
    marginTop: 6,
    color: palette.subtext,
    fontWeight: '600',
  },
  quickRow: {
    gap: 10,
    marginBottom: 16,
  },
  quickCard: {
    padding: 14,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quickTitle: {
    fontWeight: '700',
    color: palette.text,
  },
  quickSubtitle: {
    color: palette.subtext,
    fontSize: 13,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: palette.text,
    marginBottom: 10,
  },
});

export default HomeScreen;

