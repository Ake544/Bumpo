import { BrandMark, Button } from '@/components/ui';

import { landingNavLinks } from '../data';

export function LandingNav() {
  return (
    <header className="relative z-20">
      <nav
        aria-label="Primary"
        className="glass-dark mt-5 flex items-center justify-between gap-2 rounded-[20px] py-3 pl-5 pr-4 sm:gap-4"
      >
        <BrandMark theme="dark" href="/" priority />

        <div className="hidden items-center gap-6 text-[13.5px] font-bold lg:flex">
          {landingNavLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white/80"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button href="/auth/login" variant="glass" size="small">
            Log in
          </Button>
          <Button href="/auth/signup" variant="accent" size="small">
            Join free
          </Button>
        </div>
      </nav>
    </header>
  );
}
