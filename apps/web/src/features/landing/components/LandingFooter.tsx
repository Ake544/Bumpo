import Link from 'next/link';

import { BrandMark } from '@/components/ui';

import { footerColumns } from '../data';

export function LandingFooter() {
  return (
    <footer className="bg-ink py-12 text-[#C9D0E4]">
      <div className="container-page flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3">
          <BrandMark theme="dark" href="/" />
          <span className="text-small">Find your team. Ship your idea.</span>
        </div>

        <div className="flex flex-wrap gap-10 text-small sm:gap-12">
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col gap-2">
              <span className="font-bold text-white">{column.title}</span>
              {column.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
