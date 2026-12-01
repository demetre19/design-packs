/* Artifact: Reverse-Chronological Field Timeline | Echo: 06 · The Breath Mark (twin open #166F64 arcs rotate cleanly on hover across sort button and timeline entries) | Interactions: Sorting oldest/newest flips timeline order. */
'use client';

import { useState } from 'react';
import { ArrowUpDown, ArrowRight } from 'lucide-react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Archive2() {
  const [reverse, setReverse] = useState(false);
  const items = reverse ? [...ARCHIVE_ENTRIES].reverse() : ARCHIVE_ENTRIES;

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: Reverse-Chronological Field Timeline | Echo: 06 · The Breath Mark | Interactions: Sorting oldest/newest flips timeline order. */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D9E6E3]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Chronological Timeline
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            Melbourne Hygiene Bulletins
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setReverse((v) => !v)}
          className="group rounded-xl bg-white border border-[#D9E6E3] px-4 py-2 text-xs font-semibold text-[#132A26] cursor-pointer inline-flex items-center gap-2.5"
        >
          <BreathMark active={reverse}>
            <ArrowUpDown className="w-3.5 h-3.5 text-[#166F64]" />
          </BreathMark>
          <span>Order: {reverse ? 'Oldest First' : 'Newest First'}</span>
        </button>
      </div>

      <div className="mt-8 pl-6 border-l-2 border-[#166F64]/40 space-y-4">
        {items.map((entry) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="group block rounded-xl bg-white border border-[#D9E6E3] p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B6762]">
                  <span className="font-semibold text-[#166F64] tabular-nums">{entry.date}</span>
                  <span>
                    {entry.series} · {entry.readTime}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-[#132A26]">{entry.title}</h3>
                <p className="mt-1 text-sm text-[#4B6762]">{entry.summary}</p>
              </div>
              <BreathMark>
                <ArrowRight className="w-3.5 h-3.5 text-[#166F64]" />
              </BreathMark>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
