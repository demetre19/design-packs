'use client';
/* Record type: Suburb Dispatch Strip | Echo: Checklist Notch | Hover: leading tick pivots 42deg and row translates 5px right */
import {useState} from 'react';
import {MapPin} from 'lucide-react';

export function Card2() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-xl px-5 py-3.5 w-full max-w-2xl transition-colors cursor-default"
      style={{backgroundColor: hovered ? '#E6F1EE' : '#FFFFFF'}}
    >
      {/* Record type: Suburb Dispatch Strip | Echo: Checklist Notch | Hover: leading tick pivots and strip shifts right */}
      <div
        className="flex flex-wrap items-center justify-between gap-4"
        style={{
          transform: hovered ? 'translateX(5px)' : 'translateX(0px)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64]"
            style={{
              transform: hovered ? 'rotate(42deg)' : 'rotate(0deg)',
              transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <span className="text-sm font-semibold text-[#122623]">Collingwood & Fitzroy Route</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166F64] tabular-nums">
          <MapPin className="h-3.5 w-3.5" />
          <span>Mon / Wed / Fri · 06:00 AM</span>
        </span>
      </div>
    </article>
  );
}
