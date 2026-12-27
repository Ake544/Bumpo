'use client';

import { useState } from 'react';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Badge } from '@/components/Badge';
import { FlagChip } from '@/components/FlagChip';
import { api } from '@/lib/api';

type Step = 1 | 2 | 3 | 4;

const CATEGORIES = [
  { id: 'startup', label: 'Startup / MVP', desc: 'Build a product from scratch' },
  { id: 'creator', label: 'Creator', desc: 'Content, media, or creative collab' },
  { id: 'sprint', label: 'Sprint', desc: '14-day focused delivery' },
];

export default function PodCreatePage() {
  const [step, setStep] = useState<Step>(1);
  const [draft, setDraft] = useState({
    title: '',
    problem_summary: '',
    category: 'startup' as string,
    country_code: 'ET',
    city: '',
    first_deliverable: '',
    roles: [{ title: '', seats: 1, compensation_type: '', hours_min: undefined as number | undefined, hours_max: undefined as number | undefined, screening_question: undefined as string | undefined }],
  });
  const [error, setError] = useState('');

  const next = () => setStep((s) => (s < 4 ? (s + 1) as Step : s));
  const back = () => setStep((s) => (s > 1 ? (s - 1) as Step : s));

  const handleSaveDraft = async () => {
    // Autosave draft to localStorage
    localStorage.setItem('bumpo_pod_draft', JSON.stringify(draft));
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:8000/v1/pods', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: draft.title,
          problem_summary: draft.problem_summary,
          category: draft.category,
          country_code: draft.country_code,
          city: draft.city || undefined,
          roles: draft.roles.map((r) => ({
            title: r.title,
            seats: r.seats,
            compensation_type: r.compensation_type,
            hours_min: r.hours_min,
            hours_max: r.hours_max,
            screening_question: r.screening_question,
          })),
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.detail || 'Failed to create draft');
        return;
      }
      const pod = await res.json();

      // Publish with gate
      const pubRes = await fetch(`http://localhost:8000/v1/pods/${pod.id}/publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ first_deliverable: draft.first_deliverable }),
      });
      if (!pubRes.ok) {
        const err = await pubRes.json();
        setError(err.detail || 'Publish failed');
        return;
      }
      localStorage.removeItem('bumpo_pod_draft');
      // TODO: navigate to published pod page
    } catch {
      setError('Network error');
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <Card className="p-0">
        <div className="border-b border-line p-6">
          <h2 className="text-xl font-extrabold text-ink">Create a Pod</h2>
          <p className="text-sm text-muted mt-1">
            A Pod is your project with open roles. Launch when ready.
          </p>
          <div className="flex gap-2 mt-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className={`h-1.5 rounded-full transition-colors ${
                  n <= step
                    ? 'bg-brand-blue'
                    : 'bg-gray-200'
                } w-[40px]`}
              />
            ))}
          </div>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-5">
              <Input
                label="Pod title"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="e.g. FaceCut — faceless video studio"
              />
              <Input
                label="Problem summary"
                value={draft.problem_summary}
                onChange={(e) =>
                  setDraft({ ...draft, problem_summary: e.target.value })
                }
                placeholder="What problem are you solving?"
                className="h-[96px]"
              />
              <div>
                <label className="label">Category</label>
                <div className="grid md:grid-cols-3 gap-3">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() =>
                        setDraft({ ...draft, category: cat.id })
                      }
                      className={`chip ${draft.category === cat.id ? 'chip-selected' : 'chip'}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Country (required)"
                  value={draft.country_code}
                  onChange={(e) =>
                    setDraft({ ...draft, country_code: e.target.value })
                  }
                />
                <Input
                  label="City (optional)"
                  value={draft.city}
                  onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                  placeholder="Addis Ababa"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm text-muted">
                Add at least one open role. Each role needs a seat and title.
              </p>
              {draft.roles.map((role, i) => (
                <Card key={i} className="p-4 border-dashed">
                  <div className="flex justify-between items-start mb-3">
                    <Input
                      label="Role title"
                      value={role.title}
                      onChange={(e) => {
                        const roles = [...draft.roles];
                        roles[i] = { ...roles[i], title: e.target.value };
                        setDraft({ ...draft, roles });
                      }}
                      placeholder="e.g. Video editor"
                      className="w-full max-w-md"
                    />
                    <Button
                      variant="danger-soft"
                      size="small"
                      onClick={() => {
                        if (draft.roles.length > 1) {
                          const roles = draft.roles.filter((_, j) => j !== i);
                          setDraft({ ...draft, roles });
                        }
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                  <div className="grid md:grid-cols-4 gap-3">
                    <Input
                      label="Seats"
                      type="number"
                      value={role.seats.toString()}
                      onChange={(e) => {
                        const roles = [...draft.roles];
                        roles[i] = { ...roles[i], seats: parseInt(e.target.value) || 1 };
                        setDraft({ ...draft, roles });
                      }}
                    />
                    <Input
                      label="Compensation type"
                      value={role.compensation_type}
                      onChange={(e) => {
                        const roles = [...draft.roles];
                        roles[i] = { ...roles[i], compensation_type: e.target.value };
                        setDraft({ ...draft, roles });
                      }}
                      placeholder="equity | paid | volunteer"
                    />
                    <Input
                      label="Hours / week (min)"
                      type="number"
                      value={role.hours_min?.toString() || ''}
                      onChange={(e) => {
                        const roles = [...draft.roles];
                        roles[i] = { ...roles[i], hours_min: parseInt(e.target.value) || undefined };
                        setDraft({ ...draft, roles });
                      }}
                    />
                    <Input
                      label="Hours / week (max)"
                      type="number"
                      value={role.hours_max?.toString() || ''}
                      onChange={(e) => {
                        const roles = [...draft.roles];
                        roles[i] = { ...roles[i], hours_max: parseInt(e.target.value) || undefined };
                        setDraft({ ...draft, roles });
                      }}
                    />
                  </div>
                  <Input
                    label="Screening question (optional)"
                    value={role.screening_question || ''}
                    onChange={(e) => {
                      const roles = [...draft.roles];
                      roles[i] = { ...roles[i], screening_question: e.target.value };
                      setDraft({ ...draft, roles });
                    }}
                    placeholder="e.g. Which tools do you use daily?"
                  />
                </Card>
              ))}
              <Button
                variant="text"
                onClick={() => {
                  setDraft({
                    ...draft,
                    roles: [...draft.roles, { title: '', seats: 1, compensation_type: '', hours_min: undefined, hours_max: undefined, screening_question: undefined }],
                  });
                }}
              >
                + Add another role
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <Input
                label="First 14-day deliverable"
                value={draft.first_deliverable}
                onChange={(e) =>
                  setDraft({ ...draft, first_deliverable: e.target.value })
                }
                placeholder="e.g. 10 edited reels for pilot client"
              />
              <FlagChip city={draft.city} countryCode={draft.country_code} />
              <Badge variant="glass">
                Publish gate: summary + 1+ role + deliverable
              </Badge>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="card">
                <h3 className="font-bold text-ink mb-3">Review before publishing</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Title</span>
                    <span className="font-semibold">{draft.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Category</span>
                    <span className="font-semibold">{draft.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Roles</span>
                    <span className="font-semibold">
                      {draft.roles.length} open
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Location</span>
                    <span className="font-semibold">
                      {draft.country_code}{draft.city ? `, ${draft.city}` : ''}
                    </span>
                  </div>
                </div>
              </div>
              <div className="pt-4">
                <Badge variant={draft.problem_summary ? 'green' : 'orange'}>
                  {draft.problem_summary ? 'Problem summary set' : 'Missing problem summary'}
                </Badge>
                <Badge variant={draft.roles.length > 0 ? 'green' : 'orange'}>
                  {draft.roles.length > 0 ? 'Roles configured' : 'No roles yet'}
                </Badge>
                <Badge variant={draft.first_deliverable ? 'green' : 'orange'}>
                  {draft.first_deliverable ? 'Deliverable defined' : 'Missing deliverable'}
                </Badge>
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-sm bg-orange-50 border border-orange-100 text-orange-text text-sm">
              {error}
            </div>
          )}

          <div className="flex justify-between pt-6">
            {step > 1 && (
              <Button variant="light" onClick={back} disabled={step === 1}>
                Back
              </Button>
            )}
            <div className="flex gap-3">
              {step < 4 ? (
                <Button variant="primary" onClick={next} disabled={step === 4}>
                  Next
                </Button>
              ) : (
                <Button
                  variant="accent"
                  onClick={handlePublish}
                  disabled={
                    !draft.problem_summary ||
                    draft.roles.length === 0 ||
                    !draft.first_deliverable
                  }
                >
                  Publish Pod
                </Button>
              )}
              <Button variant="text" onClick={handleSaveDraft} className="text-muted">
                Save draft
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
