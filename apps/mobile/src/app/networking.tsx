import { Button, Text, TextInput, View, SafeAreaView, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';

const BLUE = '#1444F5';
const ORANGE = '#FF5A1F';
const INK = '#0B1020';
const INK2 = '#3A4256';
const MUTED = '#5B6478';
const LINE = '#E3E6EE';
const BACKGROUND = '#F6F7FA';

export default function NetworkingScreen() {
  const [connections, setConnections] = useState<any[]>([]);
  const [peerId, setPeerId] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('http://localhost:8000/v1/connections')
      .then((r) => r.json())
      .then((data: any) => {
        setConnections(data || []);
        setLoading(false);
      });
  }, []);

  const sendConnect = async () => {
    try {
      const res = await fetch('http://localhost:8000/v1/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ peer_id: peerId }),
      });
      if (!res.ok) {
        alert('Connect failed');
        return;
      }
      setPeerId('');
      setLoading(true);
      fetch('http://localhost:8000/v1/connections')
        .then((r) => r.json())
        .then((data: any) => {
          setConnections(data || []);
          setLoading(false);
        });
    } catch {
      alert('Network error');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Network</Text>
          <Text style={styles.subtitle}>Connect with builders</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Connect with a builder</Text>
          <View style={styles.inputGroup}>
            <TextInput
              style={styles.input}
              value={peerId}
              onChangeText={setPeerId}
              placeholder="Peer user ID"
            />
          </View>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: ORANGE }]}
            onPress={sendConnect}
            disabled={!peerId}
          >
            <Text style={styles.buttonText}>Connect</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Your connections</Text>
        </View>

        {loading ? (
          <View style={styles.loading}>
            <Text style={styles.muted}>Loading…</Text>
          </View>
        ) : connections.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.muted}>No connections yet.</Text>
          </View>
        ) : (
          connections.map((c) => (
            <TouchableOpacity key={c.id} style={styles.connectionCard}>
              <View style={styles.connectionInfo}>
                <Text style={styles.connectionId}>{c.peer_id}</Text>
                <View style={styles.statusPill}>
                  <View style={[styles.statusDot, c.status === 'accepted' && styles.statusAccepted]} />
                  <Text style={styles.statusText}>{c.status}</Text>
                </View>
              </View>
              <View style={styles.connectionActions}>
                {c.status === 'pending' && (
                  <>
                    <TouchableOpacity style={styles.declineBtn} onPress={() => {}}>
                      <Text style={styles.declineText}>Decline</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.acceptBtn} onPress={() => {}}>
                      <Text style={styles.acceptText}>Accept</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BACKGROUND },
  scrollContent: { padding: 16, flexGrow: 1 },
  header: { marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '800', color: INK, marginBottom: 4 },
  subtitle: { fontSize: 14, color: MUTED },
  card: { backgroundColor: '#fff', borderRadius: 28, padding: 20, borderWidth: 1, borderColor: LINE, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: INK, marginBottom: 12 },
  inputGroup: { marginBottom: 16 },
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
  button: {
    width: '100%',
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: INK, fontSize: 15, fontWeight: '700' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 12 },
  loading: { paddingVertical: 40, alignItems: 'center' },
  muted: { color: MUTED },
  empty: { paddingVertical: 40, alignItems: 'center' },
  connectionCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: LINE, borderRadius: 12, padding: 14, marginBottom: 8 },
  connectionInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  connectionId: { fontSize: 14, fontWeight: '600', color: INK },
  statusPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#E8EDFF', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: BLUE },
  statusAccepted: { backgroundColor: '#0E7A4F' },
  statusText: { fontSize: 11, fontWeight: '600', color: BLUE },
  connectionActions: { flexDirection: 'row', gap: 6 },
  declineBtn: { paddingHorizontal: 8, paddingVertical: 6, backgroundColor: '#FEE2E2', borderRadius: 8 },
  declineText: { fontSize: 11, fontWeight: '600', color: '#B83A08' },
  acceptBtn: { paddingHorizontal: 8, paddingVertical: 6, backgroundColor: '#E2F5EC', borderRadius: 8 },
  acceptText: { fontSize: 11, fontWeight: '600', color: '#0E7A4F' },
});
