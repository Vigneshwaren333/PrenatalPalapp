import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import HomeScreen from '../screens/HomeScreen';
import NutritionScreen from '../screens/NutritionScreen';
import CalendarScreen from '../screens/CalendarScreen';
import SavedTipsScreen from '../screens/SavedTipsScreen';
import TrackingScreen from '../screens/TrackingScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ChatScreen from '../screens/ChatScreen';
import TipDetailScreen from '../screens/TipDetailScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import { palette } from '../theme/colors';
import { useApp } from '../context/AppContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#FFF7EE',
  },
};

const iconForRoute = (routeName) => {
  switch (routeName) {
    case 'Home':
      return 'home';
    case 'Nutrition':
      return 'restaurant';
    case 'Calendar':
      return 'calendar';
    case 'Saved':
      return 'bookmark';
    case 'Tracking':
      return 'fitness';
    case 'Chat':
      return 'chatbubble';
    case 'Profile':
      return 'person';
    default:
      return 'ellipse';
  }
};

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: palette.primary,
      tabBarInactiveTintColor: palette.subtext,
      tabBarStyle: { backgroundColor: '#fff', borderTopColor: palette.border },
      tabBarIcon: ({ color, size, focused }) => (
        <Ionicons name={`${iconForRoute(route.name)}${focused ? '' : '-outline'}`} color={color} size={size} />
      ),
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Tracking" component={TrackingScreen} />
    <Tab.Screen name="Nutrition" component={NutritionScreen} />
    <Tab.Screen name="Calendar" component={CalendarScreen} />
    <Tab.Screen name="Saved" component={SavedTipsScreen} />
    <Tab.Screen name="Chat" component={ChatScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

const LoadingGate = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <ActivityIndicator size="large" color={palette.primary} />
  </View>
);

const RootStack = () => {
  const { profile, isReady, authUser } = useApp();
  const isOnboarded = useMemo(() => !!profile?.name, [profile]);

  if (!isReady) return <LoadingGate />;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!authUser && <Stack.Screen name="Auth" component={require('../screens/AuthScreen').default} />}
      {authUser && !isOnboarded && <Stack.Screen name="Onboarding" component={OnboardingScreen} />}
      {authUser && <Stack.Screen name="MainTabs" component={MainTabs} />}
      {authUser && <Stack.Screen name="TipDetail" component={TipDetailScreen} />}
    </Stack.Navigator>
  );
};

const AppNavigator = () => (
  <NavigationContainer theme={navTheme}>
    <RootStack />
  </NavigationContainer>
);

export default AppNavigator;

