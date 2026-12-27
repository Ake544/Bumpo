import { Avatar, BrandMark, IconBox } from '@/components/ui';

import { brandPanelContent } from '../data';

export function AuthBrandPanel() {
  const { headline, testimonial, proof, disclaimer } = brandPanelContent;

  return (
    <section
      aria-label="About Bumpo"
      className="relative hidden min-h-screen w-[46%] shrink-0 flex-col justify-between overflow-hidden bg-blue px-14 py-10 text-white lg:flex"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <span className="absolute bottom-[-140px] right-[-200px] block h-[520px] w-[520px] rounded-full bg-orange" />
        <span className="absolute left-[-60px] top-[260px] block h-[200px] w-[200px] rounded-full bg-blue-dark" />
      </div>

      <BrandMark
        href="/"
        theme="dark"
        priority
        className="relative z-10"
      />

      <div className="relative z-10 flex flex-col gap-6">
        <h1 className="text-[clamp(40px,3.34vw,48px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white">
          {headline}
        </h1>

        <figure className="glass-dark flex max-w-[420px] flex-col gap-3 rounded-[20px] p-5">
          <blockquote className="text-[15px] leading-[1.5]">
            {testimonial.quote}
          </blockquote>
          <figcaption className="flex items-center gap-3">
            <Avatar initials={testimonial.initials} tone={2} />
            <span className="flex flex-col">
              <span className="text-small font-bold">{testimonial.name}</span>
              <span className="text-caption text-[#D6DEFF]">
                {testimonial.role}
              </span>
            </span>
          </figcaption>
        </figure>

        <div className="glass-dark ml-14 flex max-w-[300px] items-center gap-3 rounded-[20px] p-4">
          <IconBox icon="check" tone="green" />
          <span className="text-small font-bold">{proof}</span>
        </div>
      </div>

      <p className="relative z-10 text-caption text-[#D6DEFF]">{disclaimer}</p>
    </section>
  );
}
