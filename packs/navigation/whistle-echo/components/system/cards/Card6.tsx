'use client';
/* Record type: 90-Day Wellbeing Index Line | Echo: Parting Horizon | Hover: twin lower rules widen cleanly on hover */
import {useState} from 'react';

export function Card6() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-xl bg-white border border-[#166F64]/12 px-5 py-4 max-w-md cursor-default"
    >
      {/* Record type: 90-Day Wellbeing Index Line | Echo: Parting Horizon | Hover: twin threshold lines separate */}
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-semibold text-[#122623]">Quarter 4 · Ambassador Check-In</span>
        <span className="text-xs font-semibold text-[#166F64] tabular-nums">90 Days</span>
      </div>
      <div aria-hidden="true" className="mt-3 flex items-center gap-3 overflow-hidden">
        <span
          className="h-[1px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.2,
            transform: hovered ? 'translateX(-10px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
        <span
          className="h-[1px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.2,
            transform: hovered ? 'translateX(10px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
      </div>
    </article>
  );
}
