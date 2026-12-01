'use client';
/* Echo: Squeegee Pass — a 14-degree luminous refraction sweep rests at the trailing edge of the primary CTA and glides across on hover */
import {useState} from 'react';
import {ArrowUpRight, Leaf, ShieldCheck} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Hero1() {
  const [ctaHover, setCtaHover] = useState(false);

  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 px-6 py-16 md:px-14 md:py-24">
      {/* Echo: Squeegee Pass — primary CTA glides a 14-degree daylight refraction band across its face */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-60"
        style={{
          background:
            'linear-gradient(104deg, transparent 22%, rgba(22,111,100,0.06) 54%, rgba(230,241,238,0.85) 100%)',
        }}
      />
      <div className="relative z-10 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
          Melbourne Commercial & Specialist Cleaning · Est. {WHISTLE_FACTS.founded}
        </p>
        <h1 className="mt-4 text-4xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#122623] text-balance">
          Light, oxygen, and quiet clarity for Melbourne workplaces.
        </h1>
        <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[#39524E]">
          Dedicated, police-checked cleaners using {WHISTLE_FACTS.eucalyptusRatio} eucalyptus-oil biodegradable formulas and colour-coded microfibre systems—with zero lock-in contracts and one tree planted per visit.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onMouseEnter={() => setCtaHover(true)}
            onMouseLeave={() => setCtaHover(false)}
            onFocus={() => setCtaHover(true)}
            onBlur={() => setCtaHover(false)}
            className="relative overflow-hidden rounded-xl bg-[#166F64] px-6 py-3.5 text-sm font-semibold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              style={{
                transform: ctaHover
                  ? 'translateX(220%) skewX(-14deg)'
                  : 'translateX(-20%) skewX(-14deg)',
                opacity: ctaHover ? 0.95 : 0.4,
                transition:
                  'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
              }}
            />
            <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
              <span>Request a 24-Hour Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#39524E]">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <ShieldCheck className="h-4 w-4 text-[#166F64]" />
              <span>ISO Medical & Childcare Safe</span>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Leaf className="h-4 w-4 text-[#166F64]" />
              <span>{WHISTLE_FACTS.treesPlanted} Trees Planted</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
