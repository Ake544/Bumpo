'use client';

import { useEffect, useState } from 'react';

import { BrandMark, Button } from '@/components/ui';
import { cn } from '@/lib/cn';

import { landingNavLinks } from '../data';

const FIXED_NAV_OFFSET = 86;

export function LandingNav() {
  const [overLightSection, setOverLightSection] = useState(false);

  useEffect(() => {
    function updateNavTheme() {
      const hero = document.querySelector('main > section');
      if (!hero) return;
      setOverLightSection(
        hero.getBoundingClientRect().bottom <= FIXED_NAV_OFFSET
      );
    }

    updateNavTheme();
    window.addEventListener('scroll', updateNavTheme, { passive: true });
    window.addEventListener('resize', updateNavTheme);
    return () => {
      window.removeEventListener('scroll', updateNavTheme);
      window.removeEventListener('resize', updateNavTheme);
    };
  }, []);

  return (
    <>
      <header className="fixed left-1/2 top-5 z-50 w-[calc(100%-2.5rem)] max-w-[1176px] -translate-x-1/2 sm:w-[calc(100%-4rem)]">
        <nav
          aria-label="Primary"
          className={cn(
            'flex items-center justify-between gap-2 rounded-[20px] py-3 pl-5 pr-4 transition-colors sm:gap-4',
            overLightSection ? 'nav-glass' : 'glass-dark'
          )}
        >
          <BrandMark
            theme={overLightSection ? 'light' : 'dark'}
            href="/"
            priority
          />

          <div className="hidden items-center gap-6 text-[13.5px] font-bold lg:flex">
            {landingNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'transition-colors',
                  overLightSection
                    ? 'text-ink hover:text-blue'
                    : 'text-white hover:text-white/80'
                )}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              href="/auth/login"
              variant={overLightSection ? 'light' : 'glass'}
              size="small"
            >
              Log in
            </Button>
            <Button href="/auth/signup" variant="accent" size="small">
              Join free
            </Button>
          </div>
        </nav>
      </header>
      <div aria-hidden="true" className="h-[86px]" />
    </>
  );
}
