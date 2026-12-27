import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Applicant Inbox — Bumpo',
  description: 'Review applications for your Pods.',
};

export default function InboxPage() {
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
        <h2 className="text-[38px] font-extrabold text-ink mb-6">
          Applicant Inbox
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2].map((i) => (
            <Card key={i}>
              <div className="flex items-start gap-4 mb-4">
                <div className="avatar-large bg-brand-blue-50 text-brand-blue">
                  A
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-ink">Hana Reels</h3>
                  <p className="text-sm text-muted">
                    Applied to Short-form editor
                  </p>
                </div>
              </div>
              <p className="text-sm text-ink-2 mb-4">
                "I have 3 years of editing short-form content for TikTok and
                Instagram Reels. I can deliver 10 reels per week."
              </p>
              <div className="flex gap-2">
                <Button variant="accent" size="small">
                  Shortlist
                </Button>
                <Button variant="danger-soft" size="small">
                  Decline
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function Card(props: any) {
  return (
    <div className="bg-white border border-line rounded-lg p-5 shadow-sm">{props.children}</div>
  );
}

function Avatar(props: any) {
  return (
    <div className="flex items-center justify-center rounded-full font-extrabold text-sm overflow-hidden" style={{ width: 48, height: 48, backgroundColor: '#E8EDFF', color: '#1444F5' }}>
      {props.children}
    </div>
  );
}

function Button(props: any) {
  return <button className="inline-flex items-center justify-center font-semibold transition-colors border px-4 py-2.5 rounded-sm text-sm">{props.children}</button>;
}
