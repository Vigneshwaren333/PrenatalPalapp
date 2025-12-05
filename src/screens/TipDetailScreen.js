import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Share, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { palette } from '../theme/colors';
import ScreenWrapper from '../components/ScreenWrapper';

const TipDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { tip, month } = route.params || {};
  const { favorites, toggleFavorite, markSeen } = useApp();

  if (!tip) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Tip not found</Text>
      </View>
    );
  }

  const handleShare = async () => {
    await Share.share({ message: `${tip.title} — ${tip.detail}` });
  };

  return (
    <ScreenWrapper>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
        <TouchableOpacity onPress={() => navigation.goBack()} accessibilityLabel="Go back">
          <Ionicons name="chevron-back" size={22} color={palette.text} />
        </TouchableOpacity>
        <Text style={styles.month}>Month {month}</Text>
        <TouchableOpacity onPress={handleShare} accessibilityLabel="Share tip">
          <Ionicons name="share-outline" size={20} color={palette.text} />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>{tip.title}</Text>
      <Text style={styles.detail}>{tip.detail}</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={() => toggleFavorite(tip.id)} accessibilityLabel="Toggle favorite">
          <Ionicons name={favorites[tip.id] ? 'bookmark' : 'bookmark-outline'} size={18} color="#fff" />
          <Text style={styles.buttonText}>{favorites[tip.id] ? 'Saved' : 'Save'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.secondary]} onPress={() => markSeen(tip.id)} accessibilityLabel="Mark seen">
          <Ionicons name="eye" size={18} color={palette.text} />
          <Text style={[styles.buttonText, { color: palette.text }]}>Mark seen</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: palette.cream,
    padding: 16,
  },
  hero: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  month: {
    color: palette.subtext,
    fontWeight: '700',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.text,
    marginBottom: 10,
  },
  detail: {
    color: palette.subtext,
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: palette.primary,
    borderRadius: 14,
  },
  secondary: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: palette.border,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});

export default TipDetailScreen;

