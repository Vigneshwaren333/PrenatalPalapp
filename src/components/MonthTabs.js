import { ScrollView, TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { MONTHS } from '../constants/monthlyContent';
import { palette } from '../theme/colors';

const MonthTabs = ({ activeMonth, onChange }) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {MONTHS.map((month) => {
        const isActive = month === activeMonth;
        return (
          <TouchableOpacity
            key={month}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onChange(month)}
            accessibilityRole="button"
            accessibilityLabel={`Month ${month}`}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>Month {month}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    gap: 8,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: palette.cream,
    borderWidth: 1,
    borderColor: palette.border,
  },
  chipActive: {
    backgroundColor: palette.pink,
    borderColor: palette.primary,
  },
  label: {
    color: palette.subtext,
    fontWeight: '600',
  },
  labelActive: {
    color: palette.text,
  },
});

export default MonthTabs;

