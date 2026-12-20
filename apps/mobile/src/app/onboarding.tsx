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

export default function OnboardingScreen() {
  const [step, setStep] = useState(1);
  const [countryCode, setCountryCode] = useState('ET');
  const [city, setCity] = useState('');
  const [languages, setLanguages] = useState<string[]>(['en']);
  const [path, setPath] = useState<'idea' | 'skill' | null>(null);
  const router = useRouter();

  const langs = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'am', label: 'Amharic', native: 'አማርኛ' },
    { code: 'om', label: 'Afaan Oromo', native: 'Afaan Oromo' },
  ];

  const toggleLang = (code: string) => {
    setLanguages((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
  };

  const handleNext = () => {
    if (step === 1) {
      if (!path) return alert('Please select a path');
      setStep(2);
    } else {
      router.replace('/(tabs)/index');
    }
  };

  if (step === 1) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.topBar}>
            <TouchableOpacity style={styles.backButton}>
              <Text style={styles.backText}>←</Text>
            </TouchableOpacity>
            <Text style={styles.stepText}>Step 1 of 3</Text>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '33%' }]} />
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>Where are you building from?</Text>
            <Text style={styles.subtitle}>
              Your location shapes your feed and the flag badge on your profile.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Country</Text>
              <PickerOS value={countryCode} onValueChange={setCountryCode}>
                <PickerOS.Item label="Ethiopia (ET)" value="ET" />
              </PickerOS>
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
              <Text style={styles.label}>Languages</Text>
              <View style={styles.langRow}>
                {langs.map((l) => (
                  <TouchableOpacity
                    key={l.code}
                    style={[styles.langChip, languages.includes(l.code) ? styles.langChipSelected : {}]}
                    onPress={() => toggleLang(l.code)}
                  >
                    <Text style={[styles.langChipText, languages.includes(l.code) ? styles.langChipTextSelected : {}]}>
                      {l.native}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.flagRow}>
              <View style={styles.flagStripe}>
                <View style={styles.flagColorGreen} />
                <View style={styles.flagColorYellow} />
                <View style={styles.flagColorRed} />
              </View>
              <Text style={styles.flagText}>{city || 'Addis Ababa'}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>What brings you here?</Text>
          <View style={styles.pathRow}>
            <TouchableOpacity
              style={[styles.pathCard, path === 'idea' ? styles.pathCardSelected : {}]}
              onPress={() => setPath('idea')}
            >
              <View style={styles.pathIconBlue} />
              <Text style={[styles.pathTitle, path === 'idea' && styles.pathTitleSelected]}>
                I have an idea and need a team
              </Text>
              <Text style={styles.pathSubtitle}>Create a Pod</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.pathCard, path === 'skill' ? styles.pathCardSelected : {}]}
              onPress={() => setPath('skill')}
            >
              <View style={styles.pathIconOrange} />
              <Text style={[styles.pathTitle, path === 'skill' && styles.pathTitleSelected]}>
                I have a skill and want to join
              </Text>
              <Text style={styles.pathSubtitle}>Set up my profile</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: ORANGE }]}
            onPress={handleNext}
            disabled={!path}
            opacity={!path ? 0.5 : 1}
          >
            <Text style={styles.buttonText}>
              {path === 'idea' ? 'Create a Pod' : 'Set up my profile'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Step 2: Skills and proof
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backButton}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.stepText}>Step 2 of 3</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '66%' }]} />
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Show what you can do</Text>
          <Text style={styles.subtitle}>Add your skills and proof of work</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Skills</Text>
            <View style={styles.langRow}>
              {[
                { label: 'Video Editing' },
                { label: 'UI/UX Design' },
                { label: 'Python' },
                { label: 'React Native' },
              ].map((s, i) => (
                <TouchableOpacity key={i} style={styles.langChip} onPress={() => {}}>
                  <Text style={styles.langChipText}>{s.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Level</Text>
            <PickerOS value="intermediate" onValueChange={() => {}}>
              <PickerOS.Item label="Beginner" value="beginner" />
              <PickerOS.Item label="Intermediate" value="intermediate" />
              <PickerOS.Item label="Advanced" value="advanced" />
            </PickerOS>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Proof of work</Text>
            <View style={styles.proofRow}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="GitHub or portfolio link"
              />
              <TouchableOpacity style={styles.addButton} onPress={() => {}}>
                <Text style={styles.addButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.checkedRow}>
              <View style={styles.checkedCover} />
              <Text style={styles.checkedTitle}>Hana Reels</Text>
              <Text style={styles.checkedSubtitle}>12 edited shorts</Text>
              <View style={styles.checkedChip}>
                <View style={styles.checkedChipColor} />
                <Text style={styles.checkedChipText}>Link checked</Text>
              </View>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Availability</Text>
            <PickerOS value="open" onValueChange={() => {}}>
              <PickerOS.Item label="Open to collabs · 10 hrs/week" value="open" />
              <PickerOS.Item label="Not available" value="closed" />
            </PickerOS>
          </View>
        </View>

        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: ORANGE }]}
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>Save and see my feed</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Platform-agnostic picker wrapper
const PickerOS = (props: any) => {
  if (Platform.OS === 'ios') {
    return <PickerIOS {...props} />;
  }
  return <PickerAndroid {...props} />;
};

const PickerIOS = (props: any) => {
  const { Picker } = require('react-native');
  return <Picker {...props} mode="dropdown" />;
};

const PickerAndroid = (props: any) => {
  const { Picker } = require('react-native');
  return <Picker {...props} />;
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BACKGROUND },
  scrollContent: { padding: 16, flexGrow: 1 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  backButton: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: LINE, alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 20, color: INK },
  stepText: { fontSize: 14, fontWeight: '700', color: INK2 },
  progressTrack: { height: 4, backgroundColor: '#E7EAF3', borderRadius: 2, marginBottom: 20, overflow: 'hidden' },
  progressFill: { height: 4, backgroundColor: BLUE, borderRadius: 2 },
  card: { backgroundColor: '#fff', borderRadius: 28, padding: 20, borderWidth: 1, borderColor: LINE },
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
  langRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  langChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: LINE,
    borderRadius: 17,
  },
  langChipSelected: {
    backgroundColor: INK,
    borderColor: INK,
  },
  langChipText: { fontSize: 13, fontWeight: '600', color: INK2 },
  langChipTextSelected: { color: '#fff' },
  flagRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16 },
  flagStripe: { width: 18, height: 13, flexDirection: 'column' },
  flagColorGreen: { flex: 1, backgroundColor: '#2E9E44' },
  flagColorYellow: { flex: 1, backgroundColor: '#FFD400' },
  flagColorRed: { flex: 1, backgroundColor: '#E5322D' },
  flagText: { marginLeft: 8, fontSize: 14, fontWeight: '600', color: INK },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: INK, marginTop: 20, marginBottom: 12 },
  pathRow: { flexDirection: 'row', gap: 10 },
  pathCard: {
    flex: 1,
    height: 140,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: LINE,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  pathCardSelected: {
    borderColor: BLUE,
    backgroundColor: '#E8EDFF',
  },
  pathIconBlue: {
    width: 48,
    height: 48,
    backgroundColor: BLUE,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  pathIconOrange: {
    width: 48,
    height: 48,
    backgroundColor: ORANGE,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  pathTitle: { fontSize: 15, fontWeight: '700', color: INK, textAlign: 'center', marginBottom: 4 },
  pathTitleSelected: { color: BLUE },
  pathSubtitle: { fontSize: 12, color: MUTED, textAlign: 'center' },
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
  proofRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  checkedCover: { width: 84, height: 48, backgroundColor: '#CFD9FF', borderRadius: 14 },
  checkedTitle: { fontSize: 14, fontWeight: '700', color: INK },
  checkedSubtitle: { fontSize: 12, color: MUTED },
  checkedChip: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  checkedChipColor: { width: 8, height: 8, backgroundColor: '#0E7A4F', borderRadius: 4, marginRight: 6 },
  checkedChipText: { fontSize: 11, fontWeight: '600', color: '#0E7A4F' },
  addButton: { paddingHorizontal: 12, paddingVertical: 14 },
  addButtonText: { fontSize: 14, fontWeight: '600', color: BLUE },
});
