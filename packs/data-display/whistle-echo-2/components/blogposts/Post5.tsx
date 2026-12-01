/* Artifact: Visual Monograph (Plate-Led Essay) | Echo: 05 · The Sunlit Threshold (18-degree morning light shaft crosses architectural tonal plates on hover) | Interactions: Hovering figure captions illuminates surface protocol plates. */
'use client';

import { ARCHIVE_ENTRIES, ARTICLE_BODIES } from '@/lib/editorial';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Post5() {
  const entry = ARCHIVE_ENTRIES[1];

  return (
    <article className="rounded-2xl bg-white border border-[#D9E6E3] overflow-hidden">
      {/* Artifact: Visual Monograph (Plate-Led Essay) | Echo: 05 · The Sunlit Threshold | Interactions: Hovering figure captions illuminates surface protocol plates. */}
      <figure className="group relative overflow-hidden bg-[#E1EEEC] border-b border-[#D9E6E3] p-10 md:p-14">
        <SunlitShaft />
        <div className="relative z-10 max-w-3xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Figure 01 · {entry.series} · {entry.readTime}
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#132A26]">
            {entry.title}
          </h1>
          <figcaption className="mt-4 text-xs text-[#4B6762]">
            Plate Study: Sealed Victorian ash desk under 7:30 AM daylight · {entry.date}
          </figcaption>
        </div>
      </figure>

      <div className="p-8 md:p-12 space-y-8">
        <div className="max-w-3xl space-y-5 text-base leading-[1.75] text-[#2B4843]">
          <p>{ARTICLE_BODIES.eucalyptus[0]}</p>
          <p>{ARTICLE_BODIES.eucalyptus[1]}</p>
        </div>

        <figure className="group relative overflow-hidden rounded-xl bg-[#E1EEEC]/70 border border-[#D9E6E3] p-6 max-w-3xl">
          <SunlitShaft />
          <div className="relative z-10 h-28 rounded-lg bg-gradient-to-r from-[#FFFFFF] to-[#DCEBE7] border border-[#D9E6E3]" />
          <figcaption className="relative z-10 mt-3 text-xs text-[#4B6762]">
            <strong className="text-[#132A26]">Plate 02:</strong> pH-neutral castile mist
            preserves matte timber pore grain without waxy build-up.
          </figcaption>
        </figure>

        <div className="max-w-3xl space-y-5 text-base leading-[1.75] text-[#2B4843]">
          <p>{ARTICLE_BODIES.eucalyptus[2]}</p>
          <p>{ARTICLE_BODIES.eucalyptus[3]}</p>
          <p>{ARTICLE_BODIES.eucalyptus[4]}</p>
        </div>

        <footer className="max-w-3xl pt-6 border-t border-[#EBF2F0] flex flex-wrap justify-between gap-4 text-xs text-[#4B6762]">
          <span>Photography &amp; Text: {entry.author}</span>
          <span>Previous: {ARCHIVE_ENTRIES[0].code} · Next: {ARCHIVE_ENTRIES[2].code}</span>
        </footer>
      </div>
    </article>
  );
}
