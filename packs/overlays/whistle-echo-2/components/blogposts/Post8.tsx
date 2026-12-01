/* Artifact: 90-Day Audit Report | Echo: 04 · The 90-Day Calibration (flanking open-air bracket ticks expand across active and hovered audit view tabs) | Interactions: Switching audit tabs updates highlighted verification metrics. */
'use client';

import { useState } from 'react';
import { ARCHIVE_ENTRIES, ARTICLE_BODIES } from '@/lib/editorial';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Post8() {
  const entry = ARCHIVE_ENTRIES[7];
  const tabs = ['All Sections', 'Summary Metrics', 'Sign-Off Log'] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]>('All Sections');

  return (
    <article className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-12">
      {/* Artifact: 90-Day Audit Report | Echo: 04 · The 90-Day Calibration | Interactions: Switching audit tabs updates highlighted verification metrics. */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D9E6E3]">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Audit Document · {entry.code}
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#132A26]">
            {entry.title}
          </h1>
          <p className="mt-2 text-xs text-[#4B6762]">
            {entry.author} · {entry.date} · {entry.readTime}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {tabs.map((t) => {
            const active = t === tab;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`group rounded-lg border px-4 py-2 text-xs font-semibold cursor-pointer ${
                  active
                    ? 'bg-[#E1EEEC] border-[#166F64]/40 text-[#132A26]'
                    : 'bg-white border-[#D9E6E3] text-[#4B6762]'
                }`}
              >
                <CalibrationTicks active={active}>{t}</CalibrationTicks>
              </button>
            );
          })}
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl bg-white border border-[#D9E6E3] p-4">
          <p className="text-xs text-[#4B6762]">Wash Temperature</p>
          <p className="mt-1 text-lg font-semibold text-[#166F64] tabular-nums">60°C Hygienic</p>
        </div>
        <div className="rounded-xl bg-white border border-[#D9E6E3] p-4">
          <p className="text-xs text-[#4B6762]">Softener Content</p>
          <p className="mt-1 text-lg font-semibold text-[#166F64] tabular-nums">0%</p>
        </div>
        <div className="rounded-xl bg-white border border-[#D9E6E3] p-4">
          <p className="text-xs text-[#4B6762]">Active View</p>
          <p className="mt-1 text-lg font-semibold text-[#132A26]">{tab}</p>
        </div>
      </div>

      <div className="mt-8 max-w-3xl space-y-5 text-sm sm:text-base leading-[1.7] text-[#2B4843]">
        {ARTICLE_BODIES.protocol.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <footer className="mt-10 pt-6 border-t border-[#D9E6E3] flex flex-wrap justify-between gap-4 text-xs text-[#4B6762]">
        <span>Verified by {entry.author} · {entry.role}</span>
        <span>Ref: {entry.series}</span>
      </footer>
    </article>
  );
}
