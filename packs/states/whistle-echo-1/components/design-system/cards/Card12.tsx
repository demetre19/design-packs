/* Record type: Pure Typography Client Diagnostic Scorecard (No Image) | Echo: Canopy Arch crowning diagnostic plate | Hover: Arch widens cleanly above client priority breakdown */
import React from 'react';
import { CanopyArchCrown } from '../echo/EchoPrimitives';

export function Card12() {
  return (
    <article
      tabIndex={0}
      className="group relative max-w-md overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: Pure Typography Client Diagnostic Scorecard | Echo: Canopy Arch | Hover: Top arch widens over manager survey percentages */}
      <CanopyArchCrown />

      <p className="text-[11px] font-semibold tracking-[0.06em] text-[#166F64]">
        WHY CLIENTS SWITCH TO WHISTLE CLEAN
      </p>

      <div className="mt-4 space-y-3">
        {[
          { pct: '30%', label: 'Wanted open two-way communication' },
          { pct: '25%', label: 'Required reliable, police-checked trust' },
          { pct: '20%', label: 'Sought proactive 90-day check-ins' },
        ].map((item) => (
          <div
            key={item.pct}
            className="flex items-baseline justify-between gap-4 border-b border-[#E6ECEA] pb-2.5 last:border-b-0 last:pb-0"
          >
            <span className="text-xs text-[#526460]">{item.label}</span>
            <span className="text-lg font-semibold tabular-nums text-[#14201E]">
              {item.pct}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}
