import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ActivityIndicator, Alert } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const logo = require('../../assets/logo.png');

const API_URL = 'http://localhost:8000';

export default function WelcomeScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!email || !password) {
      Alert.alert('Missing fields', 'Please enter email and password.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/v1/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          country_code: 'ET',
          city: 'Addis Ababa',
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        Alert.alert('Signup failed', err.message || 'Could not create account.');
        return;
      }
      await handleLogin();
    } catch {
      Alert.alert('Network error', 'Make sure the API server is running on localhost:8000.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Missing fields', 'Please enter email and password.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        Alert.alert('Login failed', 'Invalid email or password.');
        return;
      }
      const data = await res.json();
      const token = data.access_token;
      if (token) {
        await SecureStore.setItemAsync('bumpo_token', token);
        // Navigate to M02 Choose path
        const { router } = require('expo-router');
        router.replace('/m02');
      } else {
        Alert.alert('Login failed', 'No token received.');
      }
    } catch {
      Alert.alert('Network error', 'Make sure the API server is running on localhost:8000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.frame}>
      {/* Layer 1: three flat circles */}
      <View style={styles.shapes} accessible={false}>
        <View style={styles.circleOrange} />
        <View style={styles.circleDarkBlue} />
        <View style={styles.circlePeach} />
      </View>

      {/* Layer 2a: header block */}
      <View style={styles.top}>
        <View style={styles.logoTile}>
          <Image source={logo} style={styles.logoImage} />
        </View>
        <Text style={styles.headline}>Find your team. Ship your idea.</Text>
        <Text style={styles.support}>
          Build real projects with builders from Addis, Adama and beyond.
        </Text>
      </View>

      {/* Layer 2b: glass login card */}
      <View style={styles.card}>
        <View style={styles.inputGroup}>
          <Text style={styles.lbl}>Email</Text>
          <TextInput
            style={styles.inp}
            value={email}
            onChangeText={setEmail}
            placeholder="hana@example.com"
            autoCapitalize="none"
            keyboardType="email-address"
            autoCompleteType="email"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.lbl}>Password</Text>
          <TextInput
            style={styles.inp}
            value={password}
            onChangeText={setPassword}
            placeholder="At least 8 characters"
            secureTextEntry
            autoCompleteType="password"
          />
        </View>

        {/* Light full-width buttons */}
        <TouchableOpacity style={styles.lightButton} activeOpacity={0.8} onPress={() => {}}>
          <Text style={styles.lightButtonText}>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.lightButton} activeOpacity={0.8} onPress={() => {}}>
          <Text style={styles.lightButtonText}>Continue with Telegram</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.lightButton} activeOpacity={0.8} onPress={() => {}}>
          <Text style={styles.lightButtonText}>Phone number (one-time code)</Text>
        </TouchableOpacity>

        {/* Primary large button */}
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8} onPress={handleSignup}>
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" style={styles.loading} />
          ) : (
            <Text style={styles.primaryButtonText}>Sign up with email</Text>
          )}
        </TouchableOpacity>

        {/* Already a member? Log in */}
        <View style={styles.login}>
          <Text style={styles.loginText}>Already a member?</Text>
          <TouchableOpacity style={styles.loginLinkWrap} activeOpacity={0.8} onPress={handleLogin}>
            <Text style={styles.loginLink}>Log in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    backgroundColor: '#1444F5',
    color: '#FFFFFF',
  },
  shapes: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
    zIndex: 0,
  },
  circleOrange: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: '#FF5A1F',
    right: -170,
    top: -140,
  },
  circleDarkBlue: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#0E34C4',
    left: -70,
    top: 300,
  },
  circlePeach: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FFD6C4',
    left: 70,
    top: 120,
  },
  top: {
    position: 'relative',
    zIndex: 1,
    flexDirection: 'column',
    gap: 14,
    paddingTop: 96,
    paddingBottom: 0,
    paddingLeft: 24,
    paddingRight: 24,
    width: 342,
    marginTop: 20,
  },
  logoTile: {
    width: 60,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E3E6EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: 44,
    height: 44,
  },
  headline: {
    fontSize: 42,
    lineHeight: 44.1,
    fontWeight: '800',
    letterSpacing: -1.47,
    color: '#FFFFFF',
  },
  support: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
    color: '#DDE4FF',
  },
  card: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    zIndex: 1,
    flexDirection: 'column',
    gap: 12,
    padding: 20,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
    shadowColor: '#1444F5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.10,
    shadowRadius: 32,
    elevation: 8,
  },
  inputGroup: {
    marginBottom: 8,
  },
  lbl: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0B1020',
    marginBottom: 6,
  },
  inp: {
    width: '100%',
    height: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E3E6EE',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    color: '#0B1020',
    fontSize: 14,
  },
  lightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    height: 46,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E3E6EE',
    backgroundColor: '#FFFFFF',
  },
  lightButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0B1020',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    height: 54,
    paddingHorizontal: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: '#1444F5',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  loading: {
    marginLeft: 8,
  },
  login: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: 13.5,
    color: '#5B6478',
  },
  loginLinkWrap: {
    padding: 4,
  },
  loginLink: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1444F5',
  },
});
