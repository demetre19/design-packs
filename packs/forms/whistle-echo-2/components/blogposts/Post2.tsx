/* Artifact: Spine-Guided Long-Form Essay | Echo: 04 · The 90-Day Calibration (flanking open-air bracket ticks expand across active and hovered chapter buttons) | Interactions: Clicking chapters highlights the corresponding reading movement. */
'use client';

import { useState } from 'react';
import { ARCHIVE_ENTRIES, ARTICLE_BODIES } from '@/lib/editorial';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Post2() {
  const entry = ARCHIVE_ENTRIES[4];
  const chapters = ['01. Cross-Over Risk', '02. Four Zones', '03. Laundry Discipline', '04. Clinical Mist', '05. 90-Day Audits'];
  const [activeChapter, setActiveChapter] = useState(0);

  return (
    <article className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-12 flex flex-col lg:flex-row gap-10">
      {/* Artifact: Spine-Guided Long-Form Essay | Echo: 04 · The 90-Day Calibration | Interactions: Clicking chapters highlights the corresponding reading movement. */}
      <aside className="lg:w-64 shrink-0 space-y-4">
        <div className="pb-4 border-b border-[#D9E6E3]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            {entry.series}
          </p>
          <p className="mt-1 text-xs text-[#4B6762]">
            {entry.date} · {entry.readTime}
          </p>
        </div>

        <nav aria-label="Article sections" className="space-y-1.5">
          {chapters.map((ch, i) => {
            const active = i === activeChapter;
            return (
              <button
                key={ch}
                type="button"
                onClick={() => setActiveChapter(i)}
                className={`group w-full rounded-lg border px-3.5 py-2 text-left text-xs cursor-pointer ${
                  active
                    ? 'bg-[#E1EEEC] border-[#166F64]/40 font-semibold text-[#132A26]'
                    : 'bg-white border-[#D9E6E3] font-medium text-[#132A26]'
                }`}
              >
                <CalibrationTicks active={active}>{ch}</CalibrationTicks>
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#132A26]">
          {entry.title}
        </h1>
        <p className="mt-3 text-xs text-[#4B6762]">
          Written by {entry.author}, {entry.role}
        </p>

        <div className="mt-8 space-y-5 text-base leading-[1.7] text-[#2B4843]">
          {ARTICLE_BODIES.protocol.map((para, i) => (
            <p
              key={i}
              className={
                i === activeChapter
                  ? 'pl-4 border-l-2 border-[#166F64] text-[#132A26]'
                  : ''
              }
            >
              {para}
            </p>
          ))}
        </div>

        <footer className="mt-10 pt-6 border-t border-[#D9E6E3] flex flex-wrap justify-between gap-4 text-xs text-[#4B6762]">
          <span>Next in series: {ARCHIVE_ENTRIES[5].title}</span>
          <span className="font-semibold text-[#166F64]">{entry.code}</span>
        </footer>
      </div>
    </article>
  );
}
