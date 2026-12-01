/* Artifact: The 90-Day Service Ledger | Echo: 04 The 90-Day Calibration — open #166F64 bracket ticks frame the active audit milestone | Interactions: Clicking any ledger row calibrates ambassador audit focus. */
'use client';

import { useState } from 'react';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Content3() {
  const entries = [
    { date: 'Day 01', site: 'Southbank Studio', ambassador: 'Ivan Tan', note: 'Baseline eucalyptus routine & key-hold verified' },
    { date: 'Day 30', site: 'Southbank Studio', ambassador: 'Katrina', note: 'Added weekly partition glazing polish per request' },
    { date: 'Day 60', site: 'Southbank Studio', ambassador: 'Katrina', note: 'Virtual check-in: 10/10 kitchen & carpet score' },
    { date: 'Day 90', site: 'Southbank Studio', ambassador: 'Ivan Tan', note: 'Quarterly steam extraction scheduled · 36 trees planted' },
  ];
  const [activeIdx, setActiveIdx] = useState(3);

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The 90-Day Service Ledger | Echo: 04 The 90-Day Calibration — open #166F64 bracket ticks frame the active audit milestone | Interactions: Clicking any ledger row calibrates ambassador audit focus. */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#D9E6E3]">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          The 90-Day Service Ledger
        </h2>
        <span className="text-xs font-medium text-[#166F64]">
          Proactive Account Care · Never Wait for a Complaint
        </span>
      </div>

      <div className="divide-y divide-[#EBF2F0]">
        {entries.map((entry, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={entry.date}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`group w-full text-left py-4 px-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-6 cursor-pointer transition-colors duration-[220ms] ${
                active ? 'bg-[#F6F9F8]' : 'bg-white'
              }`}
            >
              <span className="w-28 text-xs font-semibold text-[#166F64] tabular-nums shrink-0">
                {active ? <CalibrationTicks active>{entry.date}</CalibrationTicks> : entry.date}
              </span>
              <span className="w-40 text-sm font-semibold text-[#132A26] shrink-0">
                {entry.site}
              </span>
              <span className="flex-1 text-sm text-[#4B6762]">{entry.note}</span>
              <span className="text-xs text-[#4B6762] shrink-0">
                Lead: {entry.ambassador}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
