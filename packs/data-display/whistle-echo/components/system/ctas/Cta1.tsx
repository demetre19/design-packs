'use client';
/* Echo: Squeegee Pass — primary walkthrough CTA sweeps a 14-degree luminous refraction pass across its face */
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';

export function Cta1() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="rounded-2xl bg-[#E6F1EE] px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      {/* Echo: Squeegee Pass — diagonal light pass across primary CTA */}
      <div className="max-w-xl">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
          24-Hour Tailored Proposal
        </p>
        <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
          Walk your site with us—no lock-in, no pressure.
        </h2>
      </div>

      <button
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative overflow-hidden rounded-xl bg-[#166F64] px-6 py-3.5 text-sm font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          style={{
            transform: hovered ? 'translateX(210%) skewX(-14deg)' : 'translateX(-20%) skewX(-14deg)',
            opacity: hovered ? 0.95 : 0.4,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
          }}
        />
        <span className="relative z-10 inline-flex items-center gap-2">
          <span>Book Site Walkthrough</span>
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </button>
    </section>
  );
}
