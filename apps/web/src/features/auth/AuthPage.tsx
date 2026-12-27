import { BrandMark } from '@/components/ui';

import { AuthBrandPanel } from './components/AuthBrandPanel';
import { AuthCard } from './components/AuthCard';
import type { AuthMode, BuilderPath } from './types';

export function AuthPage({
  mode,
  path,
}: {
  mode: AuthMode;
  path?: BuilderPath;
}) {
  const isSignup = mode === 'signup';

  return (
    <main className="flex min-h-screen bg-background text-ink">
      <AuthBrandPanel />

      <section
        aria-label={isSignup ? 'Create your account' : 'Log in to your account'}
        className="relative flex min-h-screen flex-1 flex-col items-center justify-center overflow-hidden bg-background px-5 py-10 sm:px-12 lg:px-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span className="absolute right-[-70px] top-[-60px] block h-[260px] w-[260px] rounded-full bg-blue-100" />
          <span className="absolute bottom-[90px] left-[60px] block h-[90px] w-[90px] rounded-full bg-orange-100" />
        </div>

        <div className="relative z-10 mb-8 lg:hidden">
          <BrandMark href="/" priority />
        </div>

        <AuthCard mode={mode} path={path} />
      </section>
    </main>
  );
}
