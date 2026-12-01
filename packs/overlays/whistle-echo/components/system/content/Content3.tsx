'use client';
/* Artifact: The 90-Day Wellbeing Audit Ledger | Echo: Parting Horizon | Interactions: ledger rows part threshold rules on hover and toggle quarters */
import {useState} from 'react';

const QUARTERS: Record<string, {item: string; score: string; action: string}[]> = {
  'Q3 · 90-Day Review': [
    {item: 'High-touch brass & glass door handles', score: '100% Pass', action: 'Maintained daily eucalyptus wipe'},
    {item: 'Boardroom carpet traffic lane', score: 'Scheduled', action: 'Booked complimentary steam spot pass'},
    {item: 'Kitchenette biodegradable liner stock', score: '100% Pass', action: 'Auto-replenished from Truganina depot'},
  ],
  'Q4 · 90-Day Review': [
    {item: 'Level 4 internal partition clarity', score: '100% Pass', action: 'Pure-water squeegee pass completed'},
    {item: 'End-of-year deep vent & skirting clean', score: 'Booked', action: 'Confirmed with Ambassador Ivan'},
    {item: 'Tree-Nation visit tally', score: '+156 Trees', action: 'Certificate issued to workplace team'},
  ],
};

export function Content3() {
  const [quarter, setQuarter] = useState<'Q3 · 90-Day Review' | 'Q4 · 90-Day Review'>('Q3 · 90-Day Review');
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10">
      {/* Artifact: The 90-Day Wellbeing Audit Ledger | Echo: Parting Horizon */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            The 90-Day Wellbeing Audit Ledger
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold text-[#122623]">
            Proactive check-ins before issues ever accumulate.
          </h2>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-[#F8FBFA] p-1">
          {(['Q3 · 90-Day Review', 'Q4 · 90-Day Review'] as const).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuarter(q)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                quarter === q ? 'bg-[#166F64] text-white' : 'text-[#546E6A]'
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 space-y-2">
        {QUARTERS[quarter].map((row) => {
          const isHover = hoveredRow === row.item;
          return (
            <div
              key={row.item}
              onMouseEnter={() => setHoveredRow(row.item)}
              onMouseLeave={() => setHoveredRow(null)}
              className="pt-3 pb-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-[#122623]">{row.item}</span>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-[#39524E]">{row.action}</span>
                  <span className="font-semibold text-[#166F64] tabular-nums whitespace-nowrap">{row.score}</span>
                </div>
              </div>
              <div aria-hidden="true" className="mt-3 flex items-center gap-3 overflow-hidden">
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.16,
                    transform: isHover ? 'translateX(-10px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.16,
                    transform: isHover ? 'translateX(10px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
