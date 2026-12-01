'use client';
/* Echo: Squeegee Pass — quote confirmation CTA runs a 14-degree specular pass across the teal button face */
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';

export function Pricing3() {
  const [visits, setVisits] = useState(3);
  const [ctaHover, setCtaHover] = useState(false);

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
      {/* Echo: Squeegee Pass — calculator output button sweeps light across on hover */}
      <div className="max-w-lg">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
          Cadence & Tree Impact Estimator
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#122623]">
          {visits} {visits === 1 ? 'visit' : 'visits'} weekly = {visits * 52} trees planted per year.
        </h2>
        <div className="mt-4 flex items-center gap-3">
          {[1, 2, 3, 5].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setVisits(count)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                visits === count ? 'bg-[#166F64] text-white' : 'bg-white text-[#122623]'
              }`}
            >
              {count}x / wk
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onMouseEnter={() => setCtaHover(true)}
        onMouseLeave={() => setCtaHover(false)}
        className="relative overflow-hidden rounded-xl bg-[#166F64] px-6 py-3.5 text-sm font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          style={{
            transform: ctaHover ? 'translateX(210%) skewX(-14deg)' : 'translateX(-20%) skewX(-14deg)',
            opacity: ctaHover ? 0.95 : 0.4,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
          }}
        />
        <span className="relative z-10 inline-flex items-center gap-2">
          <span>Get {visits}x Weekly Quote</span>
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </button>
    </section>
  );
}
