'use client';
/* Record type: 24-Hour Quote Slip | Echo: Sapling Ring | Hover: open arc rotates 60deg around quote turnaround numeral */
import {useState} from 'react';

export function Card12() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-6 max-w-xs cursor-default"
    >
      {/* Record type: 24-Hour Quote Slip | Echo: Sapling Ring | Hover: ring rotates around turnaround datum */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#546E6A]">Turnaround</span>
        <span aria-hidden="true" className="relative flex h-6 w-6 items-center justify-center">
          <span
            className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
            style={{
              transform: hovered ? 'rotate(60deg)' : 'rotate(-15deg)',
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <span className="h-1.5 w-1.5 rounded-full bg-[#166F64]" />
        </span>
      </div>
      <p className="mt-4 text-3xl font-semibold text-[#122623] tabular-nums">24 Hours</p>
      <p className="mt-1.5 text-xs text-[#39524E]">Issued after 10-min call & site walkthrough</p>
    </article>
  );
}
