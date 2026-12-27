import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)/index" options={{ headerShown: false }} />
      <Stack.Screen name="pod/[id]" options={{ title: 'Pod' }} />
      <Stack.Screen name="auth/signup" options={{ title: 'Sign up' }} />
      <Stack.Screen name="auth/login" options={{ title: 'Log in' }} />
      <Stack.Screen name="onboarding" options={{ title: 'Onboarding' }} />
      <Stack.Screen name="chat/[id]" options={{ title: 'Conversation' }} />
      <Stack.Screen name="notifications" options={{ title: 'Notifications' }} />
    </Stack>
  );
}
