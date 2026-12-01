/* Artifact: Split Plate & Commentary | Echo: 05 · The Sunlit Threshold (18-degree clear morning daylight glides across alternating mineral plates on hover) | Interactions: Hovering figure bands washes sunlit clarity across labels. */
'use client';

import { ARCHIVE_ENTRIES, ARTICLE_BODIES } from '@/lib/editorial';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Post6() {
  const entry = ARCHIVE_ENTRIES[6];

  return (
    <article className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-12 space-y-10">
      {/* Artifact: Split Plate & Commentary | Echo: 05 · The Sunlit Threshold | Interactions: Hovering figure bands washes sunlit clarity across labels. */}
      <header className="max-w-3xl">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Visual Essay · {entry.code} · {entry.date}
        </span>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#132A26]">
          {entry.title}
        </h1>
        <p className="mt-2 text-xs text-[#4B6762]">
          {entry.author} · {entry.readTime}
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8 items-center">
        <div className="group relative overflow-hidden lg:w-80 w-full h-44 rounded-xl bg-[#E1EEEC] border border-[#D9E6E3] p-5 flex items-end shrink-0">
          <SunlitShaft />
          <span className="relative z-10 text-xs font-medium text-[#132A26]">
            Fig 1. Chrome tapware mineral lift
          </span>
        </div>
        <div className="space-y-4 text-sm sm:text-base leading-[1.7] text-[#2B4843]">
          <p>{ARTICLE_BODIES.eucalyptus[0]}</p>
          <p>{ARTICLE_BODIES.eucalyptus[1]}</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row-reverse gap-8 items-center">
        <div className="group relative overflow-hidden lg:w-80 w-full h-44 rounded-xl bg-[#E1EEEC] border border-[#D9E6E3] p-5 flex items-end shrink-0">
          <SunlitShaft />
          <span className="relative z-10 text-xs font-medium text-[#132A26]">
            Fig 2. Citric rinse &amp; dry buff
          </span>
        </div>
        <div className="space-y-4 text-sm sm:text-base leading-[1.7] text-[#2B4843]">
          <p>{ARTICLE_BODIES.eucalyptus[2]}</p>
          <p>{ARTICLE_BODIES.eucalyptus[3]}</p>
          <p>{ARTICLE_BODIES.eucalyptus[4]}</p>
        </div>
      </div>

      <footer className="pt-6 border-t border-[#D9E6E3] flex flex-wrap justify-between gap-4 text-xs text-[#4B6762]">
        <span>By {entry.author} · {entry.role}</span>
        <span>Series: {entry.series}</span>
      </footer>
    </article>
  );
}
