'use client';

import { useEffect, useState } from 'react';

import { api } from '@/lib/api';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { FlagChip } from '@/components/FlagChip';
import { Button } from '@/components/Button';
import Link from 'next/link';

export default function FeedPage() {
  const [pods, setPods] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.listPods().then((res) => {
      setPods((res.data as any)?.pods || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-line bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <a href="/" className="font-extrabold text-brand-blue">
              bumpo
            </a>
            <div className="flex items-center gap-4 text-sm text-muted">
              <Link href="/feed" className="text-brand-blue font-medium">
                Find a Pod
              </Link>
              <Link href="/builders" className="hover:text-brand-blue">
                Find Builders
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[38px] font-extrabold text-ink">Open Pods</h2>
          <div className="flex gap-2">
            <input className="input w-[200px]" placeholder="Search pods, skills, locations…" />
            <Button variant="primary">Filter</Button>
          </div>
        </div>

        {loading ? (
          <div className="h-[400px] flex items-center justify-center">
            <div className="animate-pulse rounded-full bg-gray-200 w-[40px] h-[40px]" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pods.length === 0 ? (
              <div className="col-span-full text-center py-20 text-muted">
                No pods yet. Create your first Pod.
              </div>
            ) : (
              pods.map((pod) => (
                <Card key={pod.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                  <Link href={`/pods/${pod.id}`}>
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-bold text-ink group-hover:text-brand-blue">{pod.title}</h3>
                      <Badge variant="blue">{pod.category}</Badge>
                    </div>
                    <p className="text-sm text-muted mb-4">{pod.problem_summary || 'No summary yet.'}</p>
                    <div className="flex gap-2 mb-4">
                      <FlagChip city={pod.city} countryCode={pod.country_code} />
                      <Badge variant="neutral">{pod.seats_filled} / {pod.seats_total} seats</Badge>
                    </div>
                    <div className="flex gap-2">
                      {(pod.readiness_tags || []).slice(0, 2).map((t: string) => (
                        <Badge key={t} variant="orange">{t}</Badge>
                      ))}
                    </div>
                  </Link>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Input(props: any) {
  return <input {...props} />;
}
