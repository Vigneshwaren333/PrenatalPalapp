import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import MonthTabs from '../components/MonthTabs';
import Section from '../components/Section';
import TipCard from '../components/TipCard';
import { monthlyContent } from '../constants/monthlyContent';
import { useApp } from '../context/AppContext';
import { palette } from '../theme/colors';
import ScreenWrapper from '../components/ScreenWrapper';

const NutritionScreen = () => {
  const { profile, setCurrentMonth, favorites, seenTips, toggleFavorite, markSeen } = useApp();
  const [month, setMonth] = useState(profile.currentMonth || 2);
  const content = monthlyContent[month] || monthlyContent[2];

  const handleMonthChange = (nextMonth) => {
    setMonth(nextMonth);
    setCurrentMonth(nextMonth);
  };

  const renderTips = (tips, label) => (
    <Section title={label}>
      {tips.map((tip) => (
        <TipCard
          key={tip.id}
          title={tip.title}
          detail={tip.detail}
          isFavorite={!!favorites[tip.id]}
          isSeen={!!seenTips[tip.id]}
          onFavorite={() => toggleFavorite(tip.id)}
          onSeen={() => markSeen(tip.id)}
        />
      ))}
    </Section>
  );

  return (
    <ScreenWrapper>
      <ScrollView style={styles.screen} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.header}>Month-by-month care</Text>
      <MonthTabs activeMonth={month} onChange={handleMonthChange} />

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Focus this month</Text>
        <Text style={styles.summaryText}>{content.summary}</Text>
      </View>

      {renderTips(content.nutrition, 'Nutrition highlights')}
      {renderTips(content.avoid, 'Foods to avoid/limit')}
      {renderTips(content.exercises, 'Safe movement')}
      {renderTips(content.reminders, 'Well-being reminders')}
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
    marginBottom: 8,
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    borderColor: palette.border,
    borderWidth: 1,
    shadowColor: palette.shadow,
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  summaryTitle: {
    fontWeight: '700',
    color: palette.text,
    marginBottom: 6,
  },
  summaryText: {
    color: palette.subtext,
    lineHeight: 20,
  },
});

export default NutritionScreen;

