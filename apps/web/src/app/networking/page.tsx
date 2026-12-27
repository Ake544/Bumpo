'use client';

import { useEffect, useState } from 'react';

import { api } from '@/lib/api';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';

export default function NetworkingPage() {
  const [connections, setConnections] = useState<any[]>([]);
  const [peerId, setPeerId] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .listConnections()
      .then((res) => {
        setConnections((res.data as any) || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const sendConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.connectPeer({ peer_id: peerId });
      setPeerId('');
      setLoading(true);
      api.listConnections().then((res) => {
        setConnections((res.data as any) || []);
        setLoading(false);
      });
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

      <div className="max-w-4xl mx-auto py-8 px-4">
        <h2 className="text-[38px] font-extrabold text-ink mb-6">Network</h2>

        <Card className="mb-8 p-0 overflow-hidden">
          <div className="p-6 border-b border-line">
            <h3 className="font-bold text-ink mb-4">Connect with a builder</h3>
            <form onSubmit={sendConnect} className="flex gap-2">
              <Input
                label="Peer user ID"
                value={peerId}
                onChange={(e) => setPeerId(e.target.value)}
                placeholder="Enter user ID"
              />
              <Button variant="accent" type="submit" disabled={!peerId}>
                Connect
              </Button>
            </form>
          </div>
        </Card>

        <h3 className="text-xl font-bold text-ink mb-4">Your connections</h3>
        {loading ? (
          <div className="h-[300px] flex items-center justify-center">
            <div className="animate-pulse rounded-full bg-gray-200 w-[40px] h-[40px]" />
          </div>
        ) : connections.length === 0 ? (
          <div className="text-center py-20 text-muted">
            No connections yet. Connect with a builder to get started.
          </div>
        ) : (
          <div className="space-y-3">
            {connections.map((c) => (
              <Card key={c.id}>
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-ink">{c.peer_id}</h3>
                    <Badge
                      variant={
                        c.status === 'accepted'
                          ? 'green'
                          : c.status === 'pending'
                          ? 'orange'
                          : 'neutral'
                      }
                    >
                      {c.status}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    {c.status === 'pending' && (
                      <>
                        <Button
                          variant="danger-soft"
                          size="small"
                          onClick={() => {
                            // TODO: decline
                          }}
                        >
                          Decline
                        </Button>
                        <Button variant="accent" size="small">
                          Accept
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
