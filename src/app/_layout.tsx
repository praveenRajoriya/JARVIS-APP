
import { Stack } from 'expo-router';

import {
  AppSettingsProvider,
} from '../context/AppSettingsContext';

export default function RootLayout() {
  return (
    <AppSettingsProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="about/index" />
        <Stack.Screen name="commands/index" />
        <Stack.Screen name="permissions/index" />
        <Stack.Screen name="profile/index" />
      </Stack>
    </AppSettingsProvider>
  );
}
