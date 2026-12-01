/* Artifact: Interactive Workshop SOP Guide (Wildcard) | Echo: 03 · The Microfibre Fold (corner fold tucks and lifts across SOP step toggles) | Interactions: Checking off SOP steps locks each folded cloth indicator. */
'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { ARCHIVE_ENTRIES, ARTICLE_BODIES } from '@/lib/editorial';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Post10() {
  const entry = ARCHIVE_ENTRIES[0];
  const [checkedSteps, setCheckedSteps] = useState<number[]>([0]);

  const toggleStep = (idx: number) =>
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );

  return (
    <article className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-12">
      {/* Artifact: Interactive Workshop SOP Guide (Wildcard) | Echo: 03 · The Microfibre Fold | Interactions: Checking off SOP steps locks each folded cloth indicator. */}
      <header className="pb-6 border-b border-[#D9E6E3] flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Standard Operating Guide · {entry.code}
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#132A26]">
            Morning Botanical Routine — Step-by-Step SOP
          </h1>
          <p className="mt-2 text-xs text-[#4B6762]">
            {entry.author} · {entry.date} · {entry.readTime}
          </p>
        </div>

        <span className="text-xs font-semibold text-[#166F64] tabular-nums">
          {checkedSteps.length}/5 steps acknowledged
        </span>
      </header>

      <div className="mt-8 space-y-4">
        {ARTICLE_BODIES.protocol.map((paragraph, idx) => {
          const isChecked = checkedSteps.includes(idx);
          return (
            <div
              key={idx}
              className="rounded-xl bg-white border border-[#D9E6E3] p-6 flex flex-col md:flex-row gap-6 items-start"
            >
              <button
                type="button"
                onClick={() => toggleStep(idx)}
                className={`group relative overflow-hidden md:w-44 w-full shrink-0 rounded-lg border px-4 pr-10 py-2.5 flex items-center justify-between text-xs font-semibold cursor-pointer ${
                  isChecked
                    ? 'bg-[#166F64] border-[#166F64] text-white'
                    : 'bg-[#F6F9F8] border-[#E1ECE9] text-[#132A26]'
                }`}
              >
                <MicrofibreFold active={isChecked} tone={isChecked ? 'dark' : 'light'} />
                <span className="relative z-10 tabular-nums">Step 0{idx + 1}</span>
                <Check
                  className={`relative z-10 w-3.5 h-3.5 ${
                    isChecked ? 'text-white' : 'text-[#9BB2AC]'
                  }`}
                />
              </button>

              <p className="text-sm sm:text-base leading-[1.7] text-[#2B4843]">{paragraph}</p>
            </div>
          );
        })}
      </div>

      <footer className="mt-10 pt-6 border-t border-[#D9E6E3] flex flex-wrap justify-between gap-4 text-xs text-[#4B6762]">
        <span>SOP Owner: {entry.author} ({entry.role})</span>
        <span>Series: {entry.series}</span>
      </footer>
    </article>
  );
}
