'use client';
/* Echo: Parting Horizon — twin lower threshold hairlines part outward by 12px on hover to clear space beneath the display statement */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Hero3() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#F8FBFA] px-6 py-16 md:px-14 md:py-24"
    >
      {/* Echo: Parting Horizon — twin horizontal hairlines part outward beneath the central statement */}
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold tracking-[0.06em] uppercase text-[#546E6A]">
          <span>Whistle Clean Australia</span>
          <span className="tabular-nums">Since {WHISTLE_FACTS.founded} · Melbourne</span>
        </div>

        <h1 className="mt-8 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#122623] text-balance">
          A clean space changes how people think before they sit down.
        </h1>

        <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[#39524E]">
          Commercial offices, medical clinics, and early learning centres cared for with plant-derived eucalyptus chemistry and quiet human consistency.
        </p>

        <div aria-hidden="true" className="mt-10 flex items-center justify-center gap-5 overflow-hidden">
          <span
            className="h-[1.5px] flex-1 bg-[#166F64]"
            style={{
              opacity: hovered ? 0.9 : 0.25,
              transform: hovered ? 'translateX(-12px)' : 'translateX(0px)',
              transition:
                'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
            }}
          />
          <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64] whitespace-nowrap">
            Love · Trust · Growth · Integrity · Contribution
          </span>
          <span
            className="h-[1.5px] flex-1 bg-[#166F64]"
            style={{
              opacity: hovered ? 0.9 : 0.25,
              transform: hovered ? 'translateX(12px)' : 'translateX(0px)',
              transition:
                'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
            }}
          />
        </div>
      </div>
    </section>
  );
}
