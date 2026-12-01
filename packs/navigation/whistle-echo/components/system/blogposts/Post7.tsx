'use client';
/* Artifact: 90-Day Client Wellbeing Field Report | Echo: Checklist Notch | Interactions: audit signoff rows pivot registration notch 42deg and translate 5px right */
import {useState} from 'react';
import {ClipboardCheck} from 'lucide-react';
import {ARTICLE_PARAGRAPHS, ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

const CHECKPOINTS = [
  {metric: '30% Industry Failure · Communication', resolution: 'Direct Wellbeing Ambassador check-ins every 60–90 days'},
  {metric: '25% Industry Failure · Attendance', resolution: 'Dedicated police-checked cleaners paired with backup roster'},
  {metric: '20% Industry Failure · Proactive Follow-Through', resolution: 'Photographed high-traffic carpet & glazing notes before client prompts'},
];

export function Post7() {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const entry = ARCHIVE_ENTRIES[3];

  return (
    <article className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8 md:p-12">
      {/* Artifact: 90-Day Client Wellbeing Field Report | Echo: Checklist Notch */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-[#166F64]/15">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
            <ClipboardCheck className="h-4 w-4" />
            <span>Structured Wellbeing Audit Report · {entry.code}</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
            90-Day Wellbeing Audit: Eliminating Contractor Friction Across Melbourne
          </h1>
          <p className="mt-2 text-xs text-[#546E6A]">
            Prepared by Ivan · Client Wellbeing Ambassador · South Melbourne Studio
          </p>
        </div>

        <aside className="lg:col-span-5 rounded-xl bg-white border border-[#166F64]/15 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">Executive Summary</p>
          <p className="mt-2 text-xs leading-relaxed text-[#39524E]">
            Across 60–90 day site walkthroughs in Fitzroy, Southbank, and Melbourne CBD, structured accountability cuts facilities complaints before staff return at 8:00 a.m.
          </p>
          <p className="mt-3 text-xs font-semibold text-[#122623] tabular-nums">
            Lock-In Clause: 0 Months · Check-In Cycle: 60–90 Days
          </p>
        </aside>
      </header>

      <div className="mt-8 space-y-2.5">
        {CHECKPOINTS.map((item) => {
          const active = hoveredRow === item.metric;
          return (
            <div
              key={item.metric}
              onMouseEnter={() => setHoveredRow(item.metric)}
              onMouseLeave={() => setHoveredRow(null)}
              className="rounded-xl bg-white px-5 py-4 border border-[#166F64]/10 cursor-default"
            >
              <div
                className="flex flex-col md:flex-row md:items-center justify-between gap-2"
                style={{
                  transform: active ? 'translateX(5px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                    style={{
                      transform: active ? 'rotate(42deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="text-xs font-semibold text-[#166F64] tabular-nums">{item.metric}</span>
                </div>
                <span className="text-xs text-[#122623]">{item.resolution}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 columns-1 md:columns-2 gap-10 space-y-5 text-sm md:text-base leading-[1.72] text-[#122623]">
        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[3]}</p>
        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[0]}</p>
        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[1]}</p>
        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[2]}</p>
        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[4]}</p>
      </div>

      <footer className="mt-10 rounded-xl bg-[#E6F1EE] p-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#122623]">
        <span>Filed by Wellbeing Ambassadors Ivan &amp; Katrina · Clients include Cambridge University Press &amp; Atomos</span>
        <span className="font-semibold text-[#166F64]">24-Hour Walkthrough Quote</span>
      </footer>
    </article>
  );
}
