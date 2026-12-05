import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, type IconName } from '../../src/ui/components';
import { color, space } from '../../src/ui/theme';

const tabs = [
  { name: 'index', title: 'Ana Sayfa', icon: 'home' },
  { name: 'rutinler', title: 'Rutinler', icon: 'view-list' },
  { name: 'egzersizler', title: 'Egzersizler', icon: 'fitness-center' },
  { name: 'gecmis', title: 'Geçmiş', icon: 'bar-chart' },
  { name: 'profil', title: 'Profil', icon: 'person-outline' },
] satisfies { name: string; title: string; icon: IconName }[];

export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();
  const { fontScale } = useWindowDimensions();
  const tabHeight = fontScale > 1.1 ? 70 : 60;

  return (
    <Tabs
      backBehavior="history"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: color.accent,
        tabBarInactiveTintColor: color.muted,
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: { backgroundColor: color.tabBar, borderTopColor: color.border, height: tabHeight + bottom },
        tabBarItemStyle: { minHeight: 48 },
        sceneStyle: { backgroundColor: color.background },
      }}
    >
      {tabs.map(({ name, title, icon }) => (
        <Tabs.Screen key={name} name={name} options={{
          title,
          tabBarAccessibilityLabel: title,
          tabBarIcon: ({ focused }) => (
            <MaterialIcons name={icon} color={focused ? color.accent : color.muted} size={22} accessible={false} />
          ),
          tabBarLabel: ({ focused }) => (
            <AppText
              variant="small"
              tint={focused ? color.accent : color.muted}
              maxFontSizeMultiplier={1.25}
              style={{ textAlign: 'center', paddingHorizontal: space.xs }}
            >
              {title}
            </AppText>
          ),
        }} />
      ))}
    </Tabs>
  );
}
