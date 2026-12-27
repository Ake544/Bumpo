import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { api } from '@/lib/api';

export interface PodPageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PodPageProps): Promise<Metadata> {
  try {
    const res = await api.getPod(params.id);
    const pod = res.data as any;
    return {
      title: `${pod.title} — Bumpo`,
      description: pod.problem_summary || 'A Bumpo Pod looking for teammates.',
      openGraph: {
        title: `${pod.title} — Bumpo`,
        description: pod.problem_summary || 'A Bumpo Pod looking for teammates.',
        type: 'website',
        images: [
          {
            url: `/api/og/pod/${params.id}`,
            width: 1200,
            height: 630,
            alt: pod.title,
          },
        ],
      },
    };
  } catch {
    return { title: 'Pod — Bumpo', description: 'A Bumpo Pod looking for teammates.' };
  }
}

export default async function PodDetailPage({ params }: PodPageProps) {
  let pod: any = null;
  try {
    const res = await api.getPod(params.id);
    pod = res.data;
  } catch {
    notFound();
  }

  if (!pod) notFound();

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

      <div className="max-w-6xl mx-auto py-8 px-4">
        {/* Hero */}
        <div className="mb-8">
          <div className="flex items-start gap-4">
            <div className="shrink-0">
              <div className="avatar-large bg-brand-blue-50 text-brand-blue">
                {pod.title.charAt(0)}
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-[38px] font-extrabold text-ink leading-[42px] mb-2">
                {pod.title}
              </h1>
              <div className="flex items-center gap-2 text-xs text-muted mb-2">
                <Badge variant={pod.category === 'startup' ? 'blue' : pod.category === 'creator' ? 'orange' : 'green'}>
                  {pod.category}
                </Badge>
                <Badge variant="neutral">{pod.status}</Badge>
                <FlagChip city={pod.city} countryCode={pod.country_code} />
              </div>
              <p className="text-lg text-ink-2 mb-4">
                {pod.problem_summary || 'No problem summary yet.'}
              </p>
              <div className="flex gap-2">
                <span className="text-xs font-semibold text-ink-2">
                  {pod.roles_open} open role{(pod.roles_open as number) !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
            <div className="shrink-0">
              <Button variant="accent">Apply</Button>
            </div>
          </div>
        </div>

        {/* Roles */}
        <div className="grid md:grid-cols-3 gap-6">
          {(pod.roles || []).map((role: any) => (
            <Card key={role.id}>
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-ink">{role.title}</h3>
                <Badge variant={role.is_open ? 'green' : 'neutral'}>
                  {role.is_open ? 'Open' : 'Filled'}
                </Badge>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Seats</span>
                  <span className="text-ink">
                    {role.seats_filled} / {role.seats}
                  </span>
                </div>
                {role.compensation_type && (
                  <div className="flex justify-between">
                    <span className="text-muted">Compensation</span>
                    <span className="text-ink">{role.compensation_type}</span>
                  </div>
                )}
                {role.hours_min && role.hours_max && (
                  <div className="flex justify-between">
                    <span className="text-muted">Hours / week</span>
                    <span className="text-ink">
                      {role.hours_min}-{role.hours_max}
                    </span>
                  </div>
                )}
              </div>
              {role.screening_question && (
                <div className="mt-3 pt-3 border-t border-line">
                  <p className="text-xs text-muted">Screening:</p>
                  <p className="text-sm text-ink-2">{role.screening_question}</p>
                </div>
              )}
              {role.is_open ? (
                <Button variant="accent" size="small" className="w-full mt-4">
                  Apply
                </Button>
              ) : (
                <Button variant="light" size="small" className="w-full mt-4" disabled>
                  Filled
                </Button>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function Badge(props: any) {
  return <span {...props} />;
}

function Button(props: any) {
  return <button {...props} />;
}

function FlagChip(props: any) {
  return <span {...props} />;
}

function Card(props: any) {
  return <div className="bg-white border border-line rounded-lg p-5 shadow-sm">{props.children}</div>;
}
