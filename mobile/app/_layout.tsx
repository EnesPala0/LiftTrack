import { DMSans_400Regular } from '@expo-google-fonts/dm-sans/400Regular';
import { DMSans_600SemiBold } from '@expo-google-fonts/dm-sans/600SemiBold';
import { JetBrainsMono_500Medium } from '@expo-google-fonts/jetbrains-mono/500Medium';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useFonts } from 'expo-font';
import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { color, space } from '../src/ui/theme';

const fonts = {
  DMSans_400Regular,
  DMSans_600SemiBold,
  JetBrainsMono_500Medium,
  PlusJakartaSans_700Bold,
  ...MaterialIcons.font,
};

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: color.background,
    card: color.tabBar,
    text: color.text,
    border: color.border,
    primary: color.accent,
  },
};

export const unstable_settings = { initialRouteName: '(tabs)' };

export default function RootLayout() {
  const [loaded, error] = useFonts(fonts);

  return (
    <>
      <StatusBar style="light" />
      {loaded || error ? (
        <ThemeProvider value={navigationTheme}>
          <Stack screenOptions={{ headerBackButtonDisplayMode: 'minimal' }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="antrenman" options={{ title: 'Aktif antrenman' }} />
            <Stack.Screen name="kayit/[id]" options={{ title: 'Antrenman detayı' }} />
          </Stack>
        </ThemeProvider>
      ) : (
        <View style={styles.loading} accessibilityLiveRegion="polite" accessibilityState={{ busy: true }}>
          <ActivityIndicator color={color.accent} accessible={false} />
          <Text style={styles.loadingLabel}>LiftTrack yükleniyor…</Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: color.background, gap: space.sm,
  },
  loadingLabel: { color: color.muted },
});
