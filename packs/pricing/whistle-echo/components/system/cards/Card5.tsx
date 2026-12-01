'use client';
/* Record type: Glazing Clarity Ticket | Echo: Squeegee Pass | Hover: 14-degree specular sheen sweeps across horizontal glass plate */
import {useState} from 'react';
import {Maximize2} from 'lucide-react';

export function Card5() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl bg-[#E6F1EE] p-6 w-full max-w-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-default"
    >
      {/* Record type: Glazing Clarity Ticket | Echo: Squeegee Pass | Hover: diagonal light sheen sweeps pane */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-transparent via-white/70 to-transparent"
        style={{
          transform: hovered ? 'translateX(360%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
          opacity: hovered ? 0.95 : 0.4,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
        }}
      />
      <div className="relative z-10 flex items-center gap-3.5">
        <Maximize2 className="h-5 w-5 text-[#166F64] shrink-0" />
        <div>
          <h3 className="text-base font-semibold text-[#122623]">Atrium & Partition Glazing Pass</h3>
          <p className="text-xs text-[#39524E]">Pure de-ionised rinse · Zero surfactant film</p>
        </div>
      </div>
      <span className="relative z-10 text-xs font-semibold text-[#166F64] tabular-nums whitespace-nowrap">
        000 PPM · Streak-Free
      </span>
    </article>
  );
}
