import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { palette } from '../theme/colors';

const TipCard = ({ title, detail, isFavorite, isSeen, onFavorite, onSeen, onPress }) => (
  <TouchableOpacity style={styles.card} activeOpacity={0.94} onPress={onPress}>
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.actions}>
        <TouchableOpacity accessibilityLabel="Save tip" onPress={onFavorite} style={styles.iconButton}>
          <Ionicons name={isFavorite ? 'bookmark' : 'bookmark-outline'} size={20} color={isFavorite ? palette.primary : palette.subtext} />
        </TouchableOpacity>
        <TouchableOpacity accessibilityLabel="Mark seen" onPress={onSeen} style={styles.iconButton}>
          <Ionicons name={isSeen ? 'eye' : 'eye-outline'} size={20} color={isSeen ? palette.success : palette.subtext} />
        </TouchableOpacity>
      </View>
    </View>
    <Text style={styles.detail}>{detail}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: palette.shadow,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    borderWidth: 1,
    borderColor: palette.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  title: {
    flex: 1,
    fontWeight: '700',
    color: palette.text,
    fontSize: 16,
  },
  detail: {
    color: palette.subtext,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    padding: 4,
    borderRadius: 10,
  },
});

export default TipCard;

