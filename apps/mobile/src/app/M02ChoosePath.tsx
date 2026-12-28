import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput } from 'react-native';

const logo = require('../../assets/logo.png');

export default function M02ChoosePath() {
  return (
    <View style={styles.frame}>
      {/* Layer 1: two flat circles */}
      <View style={styles.shapes} accessible={false}>
        <View style={styles.circleBlue} />
        <View style={styles.circleOrange} />
      </View>

      {/* Top bar */}
      <View style={styles.top}>
        <TouchableOpacity style={styles.backBtn} activeOpacity={0.8}>
          <Text style={styles.backArrow}>&#8592;</Text>
        </TouchableOpacity>
        <View style={styles.topRight}>
          <Text style={styles.stepText}>Step 1 of 3</Text>
          <View style={styles.barWrap}>
            <View style={styles.barTrack}>
              <View style={styles.barFill} />
            </View>
          </View>
        </View>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <View style={styles.headingWrap}>
          <Text style={styles.heading}>Where are you building from?</Text>
          <Text style={styles.subheading}>This shows as a badge on your profile.</Text>
        </View>

        <View style={styles.card}>
          <View style={[styles.row, { gap: 10 }]}>
            <View style={styles.field}>
              <Text style={styles.lbl}>Country</Text>
              <TextInput style={styles.inp} value="Ethiopia" editable={false} />
            </View>
            <View style={styles.field}>
              <Text style={styles.lbl}>City (optional)</Text>
              <TextInput style={styles.inp} value="Addis Ababa" />
            </View>
          </View>
          <View style={styles.langSection}>
            <Text style={styles.lblLang}>Languages</Text>
            <View style={styles.chips}>
              <View style={[styles.chip, styles.chipOn]}><Text style={styles.chipText}>Amharic</Text></View>
              <View style={[styles.chip, styles.chipOn]}><Text style={styles.chipText}>English</Text></View>
              <View style={[styles.chip, styles.chipOff]}><Text style={styles.chipText}>Afaan Oromo</Text></View>
              <View style={[styles.chip, styles.chipOff]}><Text style={styles.chipText}>Swahili</Text></View>
            </View>
          </View>
        </View>

        <Text style={styles.capsLabel}>What brings you here?</Text>

        <TouchableOpacity style={[styles.cardPath, styles.cardBlue]} activeOpacity={0.8}>
          <View style={styles.pathCircle}>
            <View style={styles.pathCircleBlue} />
          </View>
          <View style={styles.pathTextWrap}>
            <Text style={styles.pathTitle}>I have an idea and need a team</Text>
            <Text style={styles.pathSub}>Jump to the quick-post Pod flow.</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.cardPath, styles.cardOrange]} activeOpacity={0.8}>
          <View style={styles.pathCircle}>
            <View style={styles.pathCircleOrange} />
          </View>
          <View style={styles.pathTextWrap}>
            <Text style={styles.pathTitle}>I have a skill and want to join</Text>
            <Text style={styles.pathSub}>Pick skills and add one proof link.</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    flex: 1,
    backgroundColor: '#F6F7FA',
    color: '#0B1020',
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
  circleBlue: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#CFD9FF',
    right: -80,
    top: -60,
  },
  circleOrange: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#FFD6C4',
    left: -50,
    bottom: 140,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    paddingHorizontal: 16,
    height: 60,
    backgroundColor: '#F6F7FA',
    zIndex: 1,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E6EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 18,
    color: '#0B1020',
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5B6478',
    textTransform: 'uppercase',
    letterSpacing: 0.09 * 12,
  },
  barWrap: {
    width: 80,
    height: 8,
  },
  barTrack: {
    width: '100%',
    height: 8,
    backgroundColor: '#E3E7F2',
    borderRadius: 9999,
    overflow: 'hidden',
  },
  barFill: {
    width: '33%',
    height: '100%',
    backgroundColor: '#1444F5',
    borderRadius: 9999,
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
    gap: 16,
    backgroundColor: '#F6F7FA',
  },
  headingWrap: {
    flexDirection: 'column',
    gap: 4,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0B1020',
    letterSpacing: -0.02 * 16,
  },
  subheading: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#5B6478',
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.64)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
    shadowColor: '#1444F5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.10,
    shadowRadius: 32,
    elevation: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  field: {
    flex: 1,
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
  langSection: {
    marginTop: 4,
  },
  lblLang: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0B1020',
    marginBottom: 8,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 26,
    paddingHorizontal: 10,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: '#E3E6EE',
    backgroundColor: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    color: '#3A4256',
    whiteSpace: 'nowrap',
  },
  chipOn: {
    backgroundColor: '#0B1020',
    borderColor: '#0B1020',
    color: '#FFFFFF',
  },
  chipOff: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E3E6EE',
    color: '#3A4256',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  capsLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#5B6478',
    textTransform: 'uppercase',
    letterSpacing: 0.09 * 12,
  },
  cardPath: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 24,
    overflow: 'hidden',
    width: '100%',
  },
  cardBlue: {
    backgroundColor: '#1444F5',
  },
  cardOrange: {
    backgroundColor: '#FF5A1F',
  },
  pathCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    position: 'absolute',
    right: -30,
    bottom: -40,
  },
  pathCircleBlue: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#0E34C4',
  },
  pathCircleOrange: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFD6C4',
  },
  pathTextWrap: {
    flex: 1,
    marginRight: 16,
  },
  pathTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  pathSub: {
    fontSize: 13.5,
    fontWeight: '500',
  },
});
