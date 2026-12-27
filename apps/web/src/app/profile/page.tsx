import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profile — Bumpo',
  description: 'Your builder profile.',
};

export default function ProfilePage() {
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
        <Card className="p-0 overflow-hidden">
          <div className="flex items-center gap-4 p-6 border-b border-line">
            <div className="avatar-large bg-brand-blue-50 text-brand-blue">
              H
            </div>
            <div className="flex-1">
              <h2 className="text-[38px] font-extrabold text-ink mb-1">
                Hana Reels
              </h2>
              <div className="flex items-center gap-2 text-xs text-muted">
                <FlagChip city="Addis Ababa" countryCode="ET" />
                <span className="text-xs font-semibold text-ink-2">
                  Open to collabs · 10 hrs/week
                </span>
              </div>
            </div>
            <div className="shrink-0">
              <Button variant="accent">Message</Button>
            </div>
          </div>

          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-ink-2 uppercase tracking-wider">
                  Bio
                </p>
                <p className="text-ink-2">
                  Video editor and short-form content creator based in Addis
                  Ababa.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-ink-2 uppercase tracking-wider">
                  Languages
                </p>
                <div className="flex gap-2">
                  <Badge variant="blue">English</Badge>
                  <Badge variant="blue">አማርኛ</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-semibold text-ink-2 uppercase tracking-wider">
                Skills
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="green">Video Editing</Badge>
                <Badge variant="green">UI/UX Design</Badge>
                <Badge variant="green">Python</Badge>
                <Badge variant="green">React Native</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-semibold text-ink-2 uppercase tracking-wider">
                Proof of work
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <a
                    href="#"
                    className="text-brand-blue hover:underline text-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/hanareels
                  </a>
                  <Badge variant="green" className="text-[10px]">
                    Verified
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Card(props: any) {
  return (
    <div className="bg-white border border-line rounded-lg p-5 shadow-sm">{props.children}</div>
  );
}

function FlagChip(props: any) {
  return (
    <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-blue-50 text-brand-blue border-transparent">
      {props.children}
    </span>
  );
}

function Badge(props: any) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border">{props.children}</span>
  );
}

function Button(props: any) {
  return (
    <button className="inline-flex items-center justify-center font-semibold transition-colors border px-4 py-2.5 rounded-sm text-sm">
      {props.children}
    </button>
  );
}
