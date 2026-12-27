'use client';

import { useState } from 'react';

import { api } from '@/lib/api';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import Link from 'next/link';

type Tab = 'chat' | 'resources' | 'sprint' | 'team';

export default function PodWorkspacePage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const podId = (searchParams.id as string) || '';
  const [tab, setTab] = useState<Tab>('chat');
  const [resourceTitle, setResourceTitle] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [resources, setResources] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'chat', label: 'Chat' },
    { id: 'resources', label: 'Resources' },
    { id: 'sprint', label: 'Sprint' },
    { id: 'team', label: 'Team' },
  ];

  return (
    <div className="flex h-screen flex-col bg-background">
      <div aria-hidden="true" className="h-16 shrink-0" />
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-line bg-white h-16 flex items-center justify-between px-4">
        <Link href="/feed" className="text-sm text-muted hover:text-brand-blue">
          ← Back to feed
        </Link>
        <div className="text-sm font-semibold text-ink">Pod Workspace</div>
        <div className="w-8" />
      </nav>

      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Tab bar */}
        <div className="border-b border-line bg-white/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex gap-1 py-3 overflow-x-auto">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
                    tab === t.id
                      ? 'border-brand-blue text-brand-blue'
                      : 'border-transparent text-muted hover:text-ink-2'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-6 max-w-6xl mx-auto">
          {tab === 'chat' && (
            <div className="mb-6">
              <h2 className="text-xl font-bold text-ink mb-4">Team Chat</h2>
              <p className="text-muted text-sm mb-4">
                Real-time conversation for this Pod.
              </p>
              <a
                href={`/chat/${podId}`}
                className="btn-accent inline-flex items-center gap-2"
              >
                Open chat
                <span className="text-xs">→</span>
              </a>
            </div>
          )}

          {tab === 'resources' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-ink mb-4">Resources</h2>
              <Card>
                <div className="p-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      api
                        .createResource({
                          pod_id: podId,
                          title: resourceTitle,
                          url: resourceUrl,
                          kind: 'link',
                        })
                        .then(() => {
                          setResourceTitle('');
                          setResourceUrl('');
                        });
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      label="Title"
                      value={resourceTitle}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setResourceTitle(e.target.value)}
                      placeholder="Resource title"
                    />
                    <Input
                      label="URL"
                      value={resourceUrl}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setResourceUrl(e.target.value)}
                      placeholder="https://..."
                    />
                    <Button variant="accent" type="submit">
                      Add
                    </Button>
                  </form>
                </div>
              </Card>
              <div className="grid md:grid-cols-3 gap-4">
                {resources.map((r) => (
                  <Card key={r.id}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-ink">{r.title}</h3>
                        <Badge variant="neutral">{r.kind}</Badge>
                      </div>
                      <p className="text-sm text-muted truncate">{r.url}</p>
                    </a>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {tab === 'sprint' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-ink mb-4">Sprint Board</h2>
              <Card>
                <div className="p-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      // TODO: create sprint task via API
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      label="Task title"
                      value={taskTitle}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTaskTitle(e.target.value)}
                      placeholder="Task title"
                    />
                    <Button variant="accent" type="submit" disabled={!taskTitle}>
                      Add
                    </Button>
                  </form>
                </div>
              </Card>
              <div className="flex gap-4">
                {(['todo', 'in_progress', 'done'] as const).map((status) => (
                  <div key={status} className="flex-1 min-w-[200px]">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs font-semibold text-ink-2 uppercase tracking-wider">
                        {status.replace('_', ' ')}
                      </span>
                      <Badge variant="neutral">{tasks.filter((t) => t.status === status).length}</Badge>
                    </div>
                    <div className="space-y-2 min-h-[200px]">
                      {tasks
                        .filter((t) => t.status === status)
                        .map((t) => (
                          <Card key={t.id} className="p-3">
                            <div className="text-sm text-ink">{t.title}</div>
                            {t.assignee_id && (
                              <span className="text-[10px] text-muted mt-1">
                                Assigned
                              </span>
                            )}
                          </Card>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'team' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-ink mb-4">Team</h2>
              <p className="text-muted text-sm mb-4">
                Pod members and their roles.
              </p>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="avatar-large bg-brand-blue-50 text-brand-blue">
                    O
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-ink">Owner</h3>
                    <p className="text-sm text-muted">Pod owner</p>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
