import { ScrollView, StyleSheet, Text } from 'react-native';
import TipCard from '../components/TipCard';
import { monthlyContent, MONTHS } from '../constants/monthlyContent';
import { useApp } from '../context/AppContext';
import { palette } from '../theme/colors';
import ScreenWrapper from '../components/ScreenWrapper';

const collectTips = () => {
  const tips = [];
  MONTHS.forEach((month) => {
    const content = monthlyContent[month];
    ['nutrition', 'avoid', 'exercises', 'reminders'].forEach((bucket) => {
      content[bucket].forEach((tip) => tips.push({ ...tip, month, bucket }));
    });
  });
  return tips;
};

const allTips = collectTips();

const SavedTipsScreen = () => {
  const { favorites, seenTips, toggleFavorite, markSeen } = useApp();
  const saved = allTips.filter((tip) => favorites[tip.id]);

  return (
    <ScreenWrapper>
      <ScrollView style={styles.screen} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.header}>Saved tips</Text>
      <Text style={styles.subheader}>Keep your bookmarked reminders handy.</Text>

      {saved.length === 0 ? <Text style={styles.empty}>No saved tips yet. Tap the bookmark on any card to save it.</Text> : null}

      {saved.map((tip) => (
        <TipCard
          key={tip.id}
          title={`${tip.title} (Month ${tip.month})`}
          detail={tip.detail}
          isFavorite
          isSeen={!!seenTips[tip.id]}
          onFavorite={() => toggleFavorite(tip.id)}
          onSeen={() => markSeen(tip.id)}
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
  header: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.text,
  },
  subheader: {
    color: palette.subtext,
    marginBottom: 14,
  },
  empty: {
    color: palette.subtext,
    marginTop: 6,
  },
});

export default SavedTipsScreen;

