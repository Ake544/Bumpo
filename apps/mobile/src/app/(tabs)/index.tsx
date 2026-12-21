import { Button, Text, TextInput, View, SafeAreaView, ScrollView, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';

const BLUE = '#1444F5';
const ORANGE = '#FF5A1F';
const INK = '#0B1020';
const INK2 = '#3A4256';
const MUTED = '#5B6478';
const LINE = '#E3E6EE';
const BACKGROUND = '#F6F7FA';

export default function FeedScreen() {
  const [pods, setPods] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('http://localhost:8000/v1/pods')
      .then((r) => r.json())
      .then((data: any) => {
        setPods(data.pods || []);
        setLoading(false);
      });
  }, []);

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/pod/${item.id}`)}
    >
      <View style={styles.headerRow}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.badge}>{item.category}</Text>
      </View>
      <Text style={styles.summary}>{item.problem_summary || 'No summary yet.'}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>{item.country_code}{item.city ? `, ${item.city}` : ''}</Text>
        <Text style={styles.meta}>{item.seats_filled} / {item.seats_total} seats</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Open Pods</Text>
          <TextInput style={styles.search} placeholder="Search pods, skills, locations…" />
        </View>

        {loading ? (
          <View style={styles.loading}>
            <Text style={styles.muted}>Loading…</Text>
          </View>
        ) : pods.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.muted}>No pods yet. Create your first Pod.</Text>
          </View>
        ) : (
          <FlatList
            data={pods}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BACKGROUND },
  scrollContent: { padding: 16 },
  header: { marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '800', color: INK, marginBottom: 8 },
  search: {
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: LINE,
    marginBottom: 12,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: INK },
  badge: { fontSize: 12, fontWeight: '600', color: BLUE },
  summary: { fontSize: 13, color: INK2, marginBottom: 8, lineHeight: 18 },
  metaRow: { flexDirection: 'row', gap: 12 },
  meta: { fontSize: 12, color: MUTED },
  loading: { paddingVertical: 40, alignItems: 'center' },
  muted: { color: MUTED },
  empty: { paddingVertical: 60, alignItems: 'center' },
});
