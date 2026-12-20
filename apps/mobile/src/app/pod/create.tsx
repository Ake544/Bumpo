import { Button, Text, TextInput, View, SafeAreaView, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';

const BLUE = '#1444F5';
const ORANGE = '#FF5A1F';
const INK = '#0B1020';
const INK2 = '#3A4256';
const MUTED = '#5B6478';
const LINE = '#E3E6EE';
const BACKGROUND = '#F6F7FA';

export default function QuickPostPodScreen() {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [problem, setProblem] = useState('');
  const [category, setCategory] = useState('startup');
  const [countryCode, setCountryCode] = useState('ET');
  const [city, setCity] = useState('');
  const [deliverable, setDeliverable] = useState('');
  const [roles, setRoles] = useState([{ title: '', seats: 1, comp: '' }]);
  const router = useRouter();

  const categories = [
    { id: 'startup', label: 'Startup / MVP' },
    { id: 'creator', label: 'Creator' },
    { id: 'sprint', label: 'Sprint' },
  ];

  const handlePublish = async () => {
    try {
      const res = await fetch('http://localhost:8000/v1/pods', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          problem_summary: problem,
          category,
          country_code: countryCode,
          city: city || undefined,
          roles: roles.map((r) => ({
            title: r.title,
            seats: r.seats,
            compensation_type: r.comp,
          })),
        }),
      });
      if (!res.ok) {
        alert('Failed to create Pod');
        return;
      }
      const pod = await res.json();

      const pubRes = await fetch(`http://localhost:8000/v1/pods/${pod.id}/publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ first_deliverable: deliverable }),
      });
      if (!pubRes.ok) {
        alert('Publish failed');
        return;
      }
      router.replace('/(tabs)/index');
    } catch {
      alert('Network error');
    }
  };

  if (step === 1) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.title}>Create your Pod</Text>
            <Text style={styles.subtitle}>
              A Pod is your project with open roles. Launch when ready.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Pod title</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="e.g. FaceCut video studio"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Problem summary</Text>
              <TextInput
                style={[styles.input, { height: 100 }]}
                value={problem}
                onChangeText={setProblem}
                placeholder="What problem are you solving?"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Category</Text>
              <View style={styles.catRow}>
                {categories.map((c) => (
                  <TouchableOpacity
                    key={c.id}
                    style={[styles.catChip, category === c.id && styles.catChipSelected]}
                    onPress={() => setCategory(c.id)}
                  >
                    <Text style={[styles.catChipText, category === c.id && styles.catChipTextSelected]}>
                      {c.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Country (required)</Text>
              <TextInput
                style={styles.input}
                value={countryCode}
                onChangeText={setCountryCode}
                placeholder="ET"
              />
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
          </View>

          <View style={styles.bottomBar}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: BLUE }]}
              onPress={() => setStep(2)}
              disabled={!title || !problem}
            >
              <Text style={styles.buttonText}>Add roles</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (step === 2) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.backButton} onPress={() => setStep(1)}>
              <Text style={styles.backText}>←</Text>
            </TouchableOpacity>
            <Text style={styles.stepText}>Step 2 of 3</Text>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '66%' }]} />
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>Add open roles</Text>
            <Text style={styles.subtitle}>
              Each role needs a title and seat count.
            </Text>

            {roles.map((role, i) => (
              <View key={i} style={styles.roleRow}>
                <TextInput
                  style={styles.input}
                  value={role.title}
                  onChangeText={(t) => {
                    const nr = [...roles];
                    nr[i] = { ...nr[i], title: t };
                    setRoles(nr);
                  }}
                  placeholder="Role title"
                />
                <TextInput
                  style={[styles.input, { width: 60 }]}
                  value={role.seats.toString()}
                  onChangeText={(t) => {
                    const nr = [...roles];
                    nr[i] = { ...nr[i], seats: parseInt(t) || 1 };
                    setRoles(nr);
                  }}
                  placeholder="1"
                />
              </View>
            ))}

            <TouchableOpacity style={styles.addButton} onPress={() => {
              setRoles([...roles, { title: '', seats: 1, comp: '' }]);
            }}>
              <Text style={styles.addButtonText}>+ Add role</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.bottomBar}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: BLUE }]}
              onPress={() => setStep(3)}
              disabled={!roles.some((r) => r.title.trim())}
            >
              <Text style={styles.buttonText}>Set deliverable</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Step 3: Deliverable + publish
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backButton} onPress={() => setStep(2)}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.stepText}>Step 3 of 3</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '100%' }]} />
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>First 14-day deliverable</Text>
          <Text style={styles.subtitle}>
            What will the team ship in the first 14 days?
          </Text>

          <View style={styles.inputGroup}>
            <TextInput
              style={[styles.input, { height: 100 }]}
              value={deliverable}
              onChangeText={setDeliverable}
              placeholder="e.g. 10 edited reels for pilot client"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Publish gate</Text>
            <View style={styles.gateRow}>
              <View style={[styles.gateItem, problem ? styles.gateOk : styles.gateMissing]}>
                <Text style={[styles.gateText, problem ? styles.gateOkText : styles.gateMissingText]}>
                  {problem ? '✓' : '○'} Problem summary
                </Text>
              </View>
              <View style={[styles.gateItem, roles.some((r) => r.title.trim()) ? styles.gateOk : styles.gateMissing]}>
                <Text style={[styles.gateText, roles.some((r) => r.title.trim()) ? styles.gateOkText : styles.gateMissingText]}>
                  {roles.some((r) => r.title.trim()) ? '✓' : '○'} Open roles
                </Text>
              </View>
              <View style={[styles.gateItem, deliverable ? styles.gateOk : styles.gateMissing]}>
                <Text style={[styles.gateText, deliverable ? styles.gateOkText : styles.gateMissingText]}>
                  {deliverable ? '✓' : '○'} 14-day deliverable
                </Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: ORANGE }]}
            onPress={handlePublish}
            disabled={!problem || !roles.some((r) => r.title.trim()) || !deliverable}
          >
            <Text style={styles.buttonText}>Publish Pod</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BACKGROUND },
  scrollContent: { padding: 16, flexGrow: 1 },
  card: { backgroundColor: '#fff', borderRadius: 28, padding: 20, borderWidth: 1, borderColor: LINE, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '800', color: INK, marginBottom: 8 },
  subtitle: { fontSize: 14, color: MUTED, marginBottom: 20 },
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
  catRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: LINE,
    borderRadius: 17,
  },
  catChipSelected: {
    backgroundColor: BLUE,
    borderColor: BLUE,
  },
  catChipText: { fontSize: 13, fontWeight: '600', color: INK2 },
  catChipTextSelected: { color: '#fff' },
  roleRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  addButton: { paddingHorizontal: 12, paddingVertical: 14, alignItems: 'center' },
  addButtonText: { fontSize: 14, fontWeight: '600', color: BLUE },
  button: {
    width: '100%',
    height: 46,
    backgroundColor: BLUE,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: INK, fontSize: 15, fontWeight: '700' },
  bottomBar: { marginTop: 20, paddingHorizontal: 4 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  backButton: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: LINE, alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 20, color: INK },
  stepText: { fontSize: 14, fontWeight: '700', color: INK2 },
  progressTrack: { height: 4, backgroundColor: '#E7EAF3', borderRadius: 2, marginBottom: 20, overflow: 'hidden' },
  progressFill: { height: 4, backgroundColor: BLUE, borderRadius: 2 },
  gateRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  gateItem: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#fff', borderWidth: 1, borderRadius: 12 },
  gateOk: { borderColor: '#0E7A4F', backgroundColor: '#E2F5EC' },
  gateMissing: { borderColor: LINE, backgroundColor: '#fff' },
  gateText: { fontSize: 13, fontWeight: '600' },
  gateOkText: { color: '#0E7A4F' },
  gateMissingText: { color: MUTED },
});
