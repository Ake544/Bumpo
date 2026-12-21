import { Button, Text, TextInput, View, SafeAreaView, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

const BLUE = '#1444F5';
const ORANGE = '#FF5A1F';
const INK = '#0B1020';
const INK2 = '#3A4256';
const MUTED = '#5B6478';
const LINE = '#E3E6EE';
const BACKGROUND = '#F6F7FA';

export default function PodDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [pitch, setPitch] = useState('');

  const handleApply = async () => {
    // TODO: get role_id from selected role, call apply API
    alert('Apply to role (API integration pending)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.avatarBlue} />
            <View style={styles.flex1}>
              <Text style={styles.title}>FaceCut video studio</Text>
              <Text style={styles.meta}>Creator · Open · Addis Ababa, ET</Text>
            </View>
            <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.chatButton} onPress={() => router.push(`/chat/${params.id}`)}>
              <Text style={styles.chatText}>Chat</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>The pitch</Text>
          <Text style={styles.pitchText}>
            Need short-form video editors for TikTok and Reels. Looking for
            creators who can deliver 10+ reels per week.
          </Text>

          <Text style={styles.sectionTitle}>Open roles</Text>
          <View style={styles.roleCard}>
            <View style={styles.roleInfo}>
              <Text style={styles.roleTitle}>Video editor</Text>
              <Text style={styles.roleMeta}>1 seat · 5-10 hrs/wk · Equity</Text>
            </View>
            <TouchableOpacity style={styles.selectRole} onPress={() => {}}>
              <Text style={styles.selectText}>Select</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Quick Pitch</Text>
            <TextInput
              style={[styles.input, { height: 100 }]}
              value={pitch}
              onChangeText={setPitch}
              placeholder="Why should we pick you?"
            />
          </View>

          <TouchableOpacity style={[styles.button, { backgroundColor: ORANGE }]} onPress={handleApply}>
            <Text style={styles.buttonText}>Send application</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BACKGROUND },
  scrollContent: { padding: 16, flexGrow: 1 },
  card: { backgroundColor: '#fff', borderRadius: 28, padding: 20, borderWidth: 1, borderColor: LINE },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  avatarBlue: { width: 48, height: 48, backgroundColor: BLUE, borderRadius: 14 },
  flex1: { flex: 1 },
  title: { fontSize: 22, fontWeight: '800', color: INK, marginBottom: 4 },
  meta: { fontSize: 13, color: MUTED },
  applyButton: { paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#E8EDFF', borderRadius: 12 },
  applyText: { fontSize: 13, fontWeight: '700', color: BLUE },
  chatButton: { paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#fff', borderWidth: 1, borderColor: LINE, borderRadius: 12, marginLeft: 8 },
  chatText: { fontSize: 13, fontWeight: '600', color: INK },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: INK, marginTop: 20, marginBottom: 8 },
  pitchText: { fontSize: 14, color: INK2, lineHeight: 20 },
  roleCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F6F7FA', borderRadius: 16, padding: 16, marginTop: 8 },
  roleInfo: { flex: 1 },
  roleTitle: { fontSize: 15, fontWeight: '700', color: INK },
  roleMeta: { fontSize: 12, color: MUTED, marginTop: 2 },
  selectRole: { paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#fff', borderWidth: 1, borderColor: LINE, borderRadius: 10 },
  selectText: { fontSize: 13, fontWeight: '600', color: BLUE },
  inputGroup: { marginTop: 16 },
  label: { fontSize: 13, fontWeight: '700', color: INK2, marginBottom: 6 },
  input: {
    width: '100%',
    height: 100,
    borderWidth: 1,
    borderColor: LINE,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 14,
    color: INK,
    backgroundColor: '#fff',
    textAlignVertical: 'top',
  },
  button: {
    width: '100%',
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  buttonText: { color: INK, fontSize: 15, fontWeight: '700' },
});
