import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { fonts, spacing } from '../../theme';
import { useThemeColors } from '../../theme/useThemeStyles';

export default function TabLayout() {
  const colors = useThemeColors();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.mutedText,
        tabBarStyle: {
          height: 68,
          paddingTop: spacing.xs,
          paddingBottom: spacing.xs,
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: {
          fontFamily: fonts.medium,
          fontSize: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Feather color={String(color)} name="compass" size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="favourites"
        options={{
          title: 'Favourites',
          tabBarIcon: ({ color, size }) => (
            <Feather color={String(color)} name="heart" size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Feather color={String(color)} name="user" size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
