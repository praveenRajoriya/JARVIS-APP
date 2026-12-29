
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="about/index" />
      <Stack.Screen name="commands/index" />
      <Stack.Screen name="permissions/index" />
      <Stack.Screen name="profile/index" />
    </Stack>
  );
}
