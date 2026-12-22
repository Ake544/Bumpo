import { Button, Text, View, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';

const BLUE = '#1444F5';
const ORANGE = '#FF5A1F';
const INK = '#0B1020';
const INK2 = '#3A4256';
const MUTED = '#5B6478';
const LINE = '#E3E6EE';
const BACKGROUND = '#F6F7FA';

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/v1/notifications?unread_only=' + unreadOnly)
      .then((r) => r.json())
      .then((data: any) => {
        setNotifications(data || []);
        setLoading(false);
      });
  }, [unreadOnly]);

  const markRead = async () => {
    const ids = notifications.filter((n) => !n.read).map((n) => n.id);
    if (ids.length === 0) return;
    try {
      const res = await fetch('http://localhost:8000/v1/notifications/mark-read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notification_ids: ids }),
      });
      if (!res.ok) return;
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch {
      // ignore
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Notifications</Text>
            <TouchableOpacity
              style={styles.toggle}
              onPress={() => setUnreadOnly(!unreadOnly)}
            >
              <Text style={styles.toggleText}>
                {unreadOnly ? 'All' : 'Unread only'}
              </Text>
            </TouchableOpacity>
          </View>
          {notifications.some((n) => !n.read) && (
            <TouchableOpacity style={styles.markReadBtn} onPress={markRead}>
              <Text style={styles.markReadText}>Mark all read</Text>
            </TouchableOpacity>
          )}
        </View>

        {loading ? (
          <View style={styles.loading}>
            <Text style={styles.muted}>Loading…</Text>
          </View>
        ) : notifications.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.muted}>No notifications</Text>
          </View>
        ) : (
          notifications.map((n) => (
            <TouchableOpacity
              key={n.id}
              style={[styles.notificationCard, !n.read && styles.notificationUnread]}
            >
              <View style={styles.notificationBody}>
                <Text style={[styles.notificationTitle, !n.read && styles.notificationTitleUnread]}>
                  {n.title}
                </Text>
                {n.body && (
                  <Text style={[styles.notificationBodyText, !n.read && styles.notificationBodyTextUnread]}>
                    {n.body}
                  </Text>
                )}
                <Text style={styles.notificationTime}>
                  {new Date(n.created_at).toLocaleDateString()}
                </Text>
              </View>
              {!n.read && (
                <View style={styles.unreadDot} />
              )}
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
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '800', color: INK },
  toggle: { paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#E8EDFF', borderRadius: 8 },
  toggleText: { fontSize: 12, fontWeight: '600', color: BLUE },
  markReadBtn: { paddingHorizontal: 10, paddingVertical: 6, backgroundColor: '#fff', borderWidth: 1, borderColor: LINE, borderRadius: 8 },
  markReadText: { fontSize: 12, fontWeight: '600', color: BLUE },
  loading: { paddingVertical: 40, alignItems: 'center' },
  muted: { color: MUTED },
  empty: { paddingVertical: 40, alignItems: 'center' },
  notificationCard: { backgroundColor: '#fff', borderWidth: 1, borderColor: LINE, borderRadius: 12, padding: 14, marginBottom: 8 },
  notificationUnread: { backgroundColor: '#E8EDFF', borderColor: BLUE },
  notificationBody: { flex: 1 },
  notificationTitle: { fontSize: 14, fontWeight: '700', color: INK, marginBottom: 4 },
  notificationTitleUnread: { color: BLUE },
  notificationBodyText: { fontSize: 13, color: INK2, marginBottom: 6 },
  notificationBodyTextUnread: { color: INK },
  notificationTime: { fontSize: 11, color: MUTED },
  unreadDot: { width: 8, height: 8, backgroundColor: BLUE, borderRadius: 4, position: 'absolute', top: 14, right: 14 },
});
