/* Artifact: The Cleaner Wellbeing Charter | Echo: 05 The Sunlit Threshold — 18-degree morning light beams wash across left-rail values and charter statement | Interactions: Hovering charter cards sweeps daylight softly across mineral stone. */
'use client';

import { CORE_VALUES, WHISTLE_BRAND } from '@/lib/brand';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Content9() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-12 flex flex-col lg:flex-row gap-12">
      {/* Artifact: The Cleaner Wellbeing Charter | Echo: 05 The Sunlit Threshold — 18-degree morning light beams wash across left-rail values and charter statement | Interactions: Hovering charter cards sweeps daylight softly across mineral stone. */}
      <aside className="lg:w-72 shrink-0 space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64] mb-3">
          Charter Values
        </p>
        {CORE_VALUES.map((v) => (
          <div
            key={v.title}
            className="group relative overflow-hidden rounded-2xl bg-[#EEF5F3] border border-[#D9E6E3] px-4 py-3"
          >
            <SunlitShaft />
            <p className="relative z-10 text-xs font-semibold text-[#132A26]">{v.title}</p>
            <p className="relative z-10 text-[11px] text-[#4B6762] mt-0.5">{v.detail}</p>
          </div>
        ))}
      </aside>

      <div className="flex-1 flex flex-col justify-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B6762]">
          Our Why · {WHISTLE_BRAND.founder}
        </p>
        <blockquote className="mt-4 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-[1.25] text-[#132A26]">
          “Cleaners are among the hardest working people on earth, yet rarely receive the respect
          and integrity they deserve. We built Whistle Clean to change that narrative.”
        </blockquote>
        <p className="mt-5 text-sm leading-[1.65] text-[#4B6762] max-w-2xl">
          When cleaners are trusted, properly supported, and never rushed through unsustainable
          rates, every studio receives consistent, unhurried care.
        </p>
      </div>
    </section>
  );
}
