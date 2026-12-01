'use client';
/* Record type: One-Line Contact Datum | Echo: Checklist Notch | Hover: leading tick pivots 42deg and datum shifts 4px right */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Card9() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-xl bg-[#F8FBFA] border border-[#166F64]/12 px-5 py-3.5 max-w-md cursor-default"
    >
      {/* Record type: One-Line Contact Datum | Echo: Checklist Notch | Hover: leading tick pivots and datum shifts */}
      <div
        className="flex items-center justify-between gap-4"
        style={{
          transform: hovered ? 'translateX(4px)' : 'translateX(0px)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64]"
            style={{
              transform: hovered ? 'rotate(42deg)' : 'rotate(0deg)',
              transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <span className="text-xs font-semibold text-[#122623]">Direct Studio Desk</span>
        </div>
        <span className="text-xs font-semibold text-[#166F64] tabular-nums">{WHISTLE_FACTS.phonePrimary}</span>
      </div>
    </article>
  );
}
