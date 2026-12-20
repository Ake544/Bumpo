import { Stack } from 'expo-router';
import { ReactNode, useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)/index" options={{ title: 'Feed' }} />
      <Stack.Screen name="pod/[id]" options={{ title: 'Pod' }} />
      <Stack.Screen name="auth/signup" options={{ title: 'Sign up' }} />
      <Stack.Screen name="auth/login" options={{ title: 'Log in' }} />
      <Stack.Screen name="onboarding" options={{ title: 'Onboarding' }} />
      <Stack.Screen name="chat" options={{ title: 'Messages' }} />
      <Stack.Screen name="chat/[id]" options={{ title: 'Conversation' }} />
      <Stack.Screen name="profile" options={{ title: 'Profile' }} />
      <Stack.Screen name="notifications" options={{ title: 'Notifications' }} />
    </Stack>
  );
}

export function PlaceholderScreen({ title }: { title: string }): ReactNode {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);
  if (!loaded) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#1444F5" />
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>
          Placeholder screen — wired to the real API in stage 8.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F7FA', padding: 16 },
  card: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '600', color: '#0B1020', marginTop: 12 },
  subtitle: { fontSize: 14, color: '#5B6478', textAlign: 'center', marginTop: 6 },
});
