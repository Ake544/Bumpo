'use client';

import { useEffect, useState } from 'react';

import { api } from '@/lib/api';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .listNotifications({ unread_only: unreadOnly })
      .then((res) => {
        setNotifications((res.data as any) || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [unreadOnly]);

  const markRead = async () => {
    const ids = notifications.filter((n) => !n.read).map((n) => n.id);
    if (ids.length === 0) return;
    try {
      await api.markNotificationsRead({ notification_ids: ids });
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-line bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <a href="/" className="font-extrabold text-brand-blue">
              bumpo
            </a>
            <a href="/feed" className="text-sm text-muted hover:text-brand-blue">
              Back to feed
            </a>
          </div>
        </div>
      </nav>
      <div aria-hidden="true" className="h-[65px]" />

      <div className="max-w-3xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[38px] font-extrabold text-ink">Notifications</h2>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={unreadOnly}
              onChange={(e) => setUnreadOnly(e.target.checked)}
              className="accent-brand-blue"
            />
            <span className="text-sm text-muted">Unread only</span>
          </label>
        </div>

        {loading ? (
          <div className="h-[400px] flex items-center justify-center">
            <div className="animate-pulse rounded-full bg-gray-200 w-[40px] h-[40px]" />
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-20 text-muted">
            <Badge variant="neutral">No notifications</Badge>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <Card
                key={n.id}
                className={`p-4 ${
                  !n.read ? 'border-brand-blue bg-brand-blue-50' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-ink">{n.title}</h3>
                  <Badge variant="neutral" className="text-[10px]">
                    {n.type}
                  </Badge>
                </div>
                {n.body && (
                  <p className="text-sm text-ink-2 mb-3">{n.body}</p>
                )}
                {!n.read && (
                  <Button variant="text" size="small" onClick={markRead}>
                    Mark as read
                  </Button>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
