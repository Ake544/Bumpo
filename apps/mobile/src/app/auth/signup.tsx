import { Button, Text, TextInput, View, SafeAreaView, ScrollView, TouchableOpacity, StyleSheet, Picker, Platform } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';

const BLUE = '#1444F5';
const ORANGE = '#FF5A1F';
const INK = '#0B1020';
const INK2 = '#3A4256';
const MUTED = '#5B6478';
const LINE = '#E3E6EE';
const BACKGROUND = '#F6F7FA';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [countryCode, setCountryCode] = useState('ET');
  const [city, setCity] = useState('');
  const [language, setLanguage] = useState('en');
  const router = useRouter();

  const handleSignup = async () => {
    try {
      const res = await fetch('http://localhost:8000/v1/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          country_code: countryCode,
          city: city || undefined,
          language,
        }),
      });
      if (!res.ok) {
        alert('Signup failed');
        return;
      }
      const data = await res.json();
      if (data.access_token) {
        // TODO: store token in expo-secure-store
        router.replace('/(tabs)/index');
      }
    } catch {
      alert('Network error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.logoRow}>
          <View style={styles.logoTile}>
            <Text style={styles.logoText}>B</Text>
          </View>
          <Text style={styles.wordmark}>bumpo</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Create your Bumpo account</Text>
          <Text style={styles.subtitle}>
            Launching first in Ethiopia. Country is required; city is optional.
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="hana@example.com"
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="At least 8 characters"
              secureTextEntry
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Country (required)</Text>
            <Picker
              selectedValue={countryCode}
              onValueChange={setCountryCode}
              style={styles.picker}
              itemStyle={{ color: INK, fontSize: 14 }}
            >
              <Picker.Item label="Ethiopia (ET)" value="ET" />
              <Picker.Item label="Kenya (KE)" value="KE" />
              <Picker.Item label="Nigeria (NG)" value="NG" />
            </Picker>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>City (optional)</Text>
            <TextInput
              style={styles.input}
              value={city}
              onChangeText={setCity}
              placeholder="Addis Ababa"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Language</Text>
            <Picker
              selectedValue={language}
              onValueChange={setLanguage}
              style={styles.picker}
              itemStyle={{ color: INK, fontSize: 14 }}
            >
              <Picker.Item label="English" value="en" />
              <Picker.Item label="Amharic (አማርኛ)" value="am" />
              <Picker.Item label="Afaan Oromo" value="om" />
            </Picker>
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: ORANGE }]}
            onPress={handleSignup}
          >
            <Text style={styles.buttonText}>Create account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already a member?</Text>
          <TouchableOpacity onPress={() => router.push('/auth/login')}>
            <Text style={styles.footerLink}>Log in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BACKGROUND },
  scrollContent: { padding: 20, flexGrow: 1, justifyContent: 'center' },
  logoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  logoTile: {
    width: 38,
    height: 38,
    backgroundColor: '#fff',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: LINE,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  logoText: { fontSize: 18, fontWeight: '800', color: BLUE },
  wordmark: { fontSize: 21, fontWeight: '800', color: BLUE, letterSpacing: -0.5 },
  card: { backgroundColor: '#fff', borderRadius: 28, padding: 24, borderWidth: 1, borderColor: LINE },
  title: { fontSize: 22, fontWeight: '800', color: INK, marginBottom: 4 },
  subtitle: { fontSize: 14, color: MUTED, marginBottom: 24 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '700', color: INK2, marginBottom: 6 },
  input: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: LINE,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 14,
    color: INK,
    backgroundColor: '#fff',
  },
  picker: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: LINE,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 14,
    color: INK,
    backgroundColor: '#fff',
  },
  button: {
    width: '100%',
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonText: { color: INK, fontSize: 15, fontWeight: '700' },
  footerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  footerText: { fontSize: 13, color: MUTED },
  footerLink: { fontSize: 13, fontWeight: '700', color: BLUE, marginLeft: 4 },
});
