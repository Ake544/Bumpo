import { Button, Text, TextInput, View, SafeAreaView, ScrollView, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';

const BLUE = '#1444F5';
const ORANGE = '#FF5A1F';
const INK = '#0B1020';
const INK2 = '#3A4256';
const MUTED = '#5B6478';
const LINE = '#E3E6EE';
const BACKGROUND = '#F6F7FA';

interface Message {
  id: string;
  sender_id: string;
  kind: string;
  body: string | null;
  client_msg_id: string | null;
  reply_to: string | null;
  pinned: boolean;
  created_at: string | null;
}

export default function ChatScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const conversationId = (params.id as string) || '';
  const [messages, setMessages] = useState<Message[]>([]);
  const [body, setBody] = useState('');
  const wsRef = useRef<WebSocket | null>(null);
  const [myId, setMyId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const token = localStorage.getItem('bumpo_token');
      if (!token) return;
      const payload = JSON.parse(atob(token.split('.')[1]));
      setMyId(payload.sub);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!conversationId || !myId) return;
    const ws = new WebSocket(`ws://localhost:8001/ws/conversations/${conversationId}`);
    wsRef.current = ws;
    ws.onopen = () => {
      ws.send(JSON.stringify({ token: localStorage.getItem('bumpo_token') }));
    };
    ws.onmessage = (evt) => {
      try {
        const data = JSON.parse(evt.data);
        if (data.type === 'chat.message') {
          setMessages((prev) => [data, ...prev]);
        }
      } catch {
        // ignore
      }
    };
    return () => ws.close();
  }, [conversationId, myId]);

  const loadMore = useCallback(async () => {
    if (!conversationId) return;
    try {
      const res = await fetch(`http://localhost:8000/v1/conversations/${conversationId}/messages`);
      const data = await res.json();
      setMessages((prev) => [...data.messages, ...prev]);
    } catch {
      // ignore
    }
  }, [conversationId]);

  useEffect(() => {
    loadMore();
  }, [loadMore]);

  const send = () => {
    if (!body.trim() || !conversationId || !wsRef.current) return;
    const id = crypto.randomUUID();
    wsRef.current.send(
      JSON.stringify({ kind: 'text', body, client_msg_id: id, reply_to: null })
    );
    setBody('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {messages.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.muted}>No messages yet.</Text>
          </View>
        )}
        {messages.map((m) => (
          <View
            key={m.id}
            style={[
              styles.msgWrap,
              m.sender_id === myId ? styles.msgMine : styles.msgTheirs,
            ]}
          >
            <Text style={[styles.msgText, m.sender_id === myId ? styles.msgTextMine : styles.msgTextTheirs]}>
              {m.body}
            </Text>
            <Text style={styles.msgTime}>
              {m.created_at ? new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          value={body}
          onChangeText={setBody}
          placeholder="Type a message…"
          editable={!!(wsRef.current && wsRef.current.readyState === WebSocket.OPEN)}
        />
        <TouchableOpacity
          style={[styles.sendBtn, !body.trim() ? styles.sendBtnDisabled : {}]}
          onPress={send}
          disabled={!body.trim() || !(wsRef.current && wsRef.current.readyState === WebSocket.OPEN)}
        >
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BACKGROUND },
  scrollContent: { padding: 12, flexGrow: 1 },
  empty: { paddingVertical: 40, alignItems: 'center' },
  muted: { color: MUTED, fontSize: 13 },
  msgWrap: { alignSelf: 'flex-start', maxWidth: '85%', marginBottom: 10 },
  msgMine: { alignSelf: 'flex-end' },
  msgTheirs: { alignSelf: 'flex-start' },
  msgText: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    fontSize: 14,
    lineHeight: 20,
  },
  msgTextMine: { color: '#fff', backgroundColor: BLUE },
  msgTextTheirs: { color: INK, backgroundColor: '#fff', borderWidth: 1, borderColor: LINE },
  msgTime: { fontSize: 10, color: MUTED, marginTop: 2, marginLeft: 4 },
  inputBar: { flexDirection: 'row', gap: 8, padding: 10, backgroundColor: '#fff', borderTopWidth: 1, borderColor: LINE },
  input: {
    flex: 1,
    height: 46,
    borderWidth: 1,
    borderColor: LINE,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 14,
    color: INK,
    backgroundColor: '#fff',
  },
  sendBtn: {
    width: 46,
    height: 46,
    backgroundColor: BLUE,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: '#CFD9FF' },
  sendText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});
