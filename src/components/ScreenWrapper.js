import { StyleSheet } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette } from '../theme/colors';

const ScreenWrapper = ({ children, backgroundColor = palette.cream }) => {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={[styles.base, { paddingTop: insets.top || 12, backgroundColor }]}>
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  base: {
    flex: 1,
  },
});

export default ScreenWrapper;

