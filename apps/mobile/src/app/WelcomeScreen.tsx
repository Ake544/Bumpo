import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const logo = require('../../assets/logo.png');

export default function WelcomeScreen() {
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
        <TouchableOpacity style={styles.btn} activeOpacity={0.8}>
          <Text style={styles.btnLabel}>Continue with Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} activeOpacity={0.8}>
          <Text style={styles.btnLabel}>Continue with Telegram</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} activeOpacity={0.8}>
          <Text style={styles.btnLabel}>Phone number (one-time code)</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.8}>
          <Text style={styles.btnPrimaryLabel}>Sign up with email</Text>
        </TouchableOpacity>
        <View style={styles.login}>
          <Text style={styles.loginText}>Already a member? </Text>
          <Text style={styles.loginLink}>Log in</Text>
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
  btn: {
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
  btnLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0B1020',
  },
  btnPrimary: {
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
  btnPrimaryLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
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
  loginLink: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1444F5',
  },
});
