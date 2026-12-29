import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput } from 'react-native';

const logo = require('../../assets/logo.png');

export default function M03SkillsAndProof() {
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
          <Text style={styles.stepText}>Step 2 of 3</Text>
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
          <Text style={styles.heading}>Show what you can do</Text>
          <Text style={styles.subheading}>Add your skills and proof of work</Text>
        </View>

        {/* Skills card */}
        <View style={styles.card}>
          <View style={styles.cardSection}>
            <Text style={styles.lbl}>Skills</Text>
            <View style={styles.chips}>
              <TouchableOpacity style={[styles.chip, styles.chipOn]} activeOpacity={0.8}>
                <Text style={styles.chipText}>Video Editing</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.chip, styles.chipOff]} activeOpacity={0.8}>
                <Text style={styles.chipText}>UI/UX Design</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.chip, styles.chipOff]} activeOpacity={0.8}>
                <Text style={styles.chipText}>Python</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.chip, styles.chipOff]} activeOpacity={0.8}>
                <Text style={styles.chipText}>React Native</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.levelSection}>
              <Text style={styles.lblLevel}>Level</Text>
              <View style={styles.seg}>
                <TouchableOpacity style={[styles.segBtn, styles.segBtnOn]} activeOpacity={0.8}>
                  <Text style={styles.segBtnText}>Beginner</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.segBtn, styles.segBtnOff]} activeOpacity={0.8}>
                  <Text style={styles.segBtnText}>Intermediate</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.segBtn, styles.segBtnOff]} activeOpacity={0.8}>
                  <Text style={styles.segBtnText}>Advanced</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Proof of work card */}
        <View style={styles.card}>
          <View style={styles.cardSection}>
            <Text style={styles.lbl}>Proof of work</Text>
            <View style={styles.proofRow}>
              <View style={styles.linkPreview}>
                <View style={styles.miniCover}>
                  <View style={styles.miniCoverInner} />
                </View>
                <View style={styles.linkInfo}>
                  <Text style={styles.linkTitle}>Hana Reels</Text>
                  <Text style={styles.linkSub}>12 edited shorts</Text>
                </View>
              </View>
              <View style={styles.linkStatus}>
                <Text style={styles.linkStatusText}>Link checked</Text>
              </View>
            </View>
            <View style={styles.addRow}>
              <TextInput style={[styles.inp, styles.inpLink]} placeholder="GitHub or portfolio link" />
              <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
                <Text style={styles.addBtnText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Availability card */}
        <View style={styles.card}>
          <View style={styles.cardSection}>
            <Text style={styles.lbl}>Availability</Text>
            <View style={styles.availabilityRow}>
              <View style={styles.avLabel}>
                <Text style={styles.avText}>Open to collabs · 10 hrs/week</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Fixed bottom bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.8}>
          <Text style={styles.primaryBtnText}>Save and see my feed</Text>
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
    width: '66%',
    height: '100%',
    backgroundColor: '#1444F5',
    borderRadius: 9999,
  },
  body: {
    flex: 1,
    paddingHorizontal: 16,
    gap: 16,
    backgroundColor: '#F6F7FA',
    paddingBottom: 94,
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
    fontSize: 14,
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
  cardSection: {
    flexDirection: 'column',
    gap: 12,
  },
  lbl: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0B1020',
    marginBottom: 6,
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
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: '#E3E6EE',
    backgroundColor: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    color: '#3A4256',
    whiteSpace: 'nowrap',
  },
  chipOn: {
    backgroundColor: '#0B1020',
    borderColor: '#0B1020',
  },
  chipOff: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E3E6EE',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  levelSection: {
    flexDirection: 'column',
    gap: 8,
  },
  lblLevel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0B1020',
    marginBottom: 6,
  },
  seg: {
    flexDirection: 'row',
    backgroundColor: '#E7EAF3',
    borderRadius: 13,
    padding: 4,
    gap: 2,
  },
  segBtn: {
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 10,
    fontWeight: '700',
    fontSize: 14,
    whiteSpace: 'nowrap',
  },
  segBtnOn: {
    backgroundColor: '#FFFFFF',
    color: '#0B1020',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.14,
    shadowRadius: 3,
    elevation: 2,
  },
  segBtnOff: {
    color: '#5B6478',
  },
  segBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  proofRow: {
    flexDirection: 'column',
    gap: 12,
  },
  linkPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E6EE',
    borderRadius: 12,
  },
  miniCover: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#CFD9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniCoverInner: {
    width: 24,
    height: 24,
    backgroundColor: '#1444F5',
    borderRadius: 6,
  },
  linkInfo: {
    flex: 1,
  },
  linkTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0B1020',
  },
  linkSub: {
    fontSize: 12,
    color: '#5B6478',
  },
  linkStatus: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#E2F5EC',
    borderRadius: 8,
  },
  linkStatusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0E7A4F',
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inpLink: {
    flex: 1,
  },
  addBtn: {
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  addBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1444F5',
  },
  availabilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 4,
  },
  avLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0B1020',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingBottom: 24,
    backgroundColor: '#F6F7FA',
  },
  primaryBtn: {
    width: '100%',
    height: 54,
    borderRadius: 14,
    backgroundColor: '#1444F5',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1444F5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
