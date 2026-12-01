'use client';
/* Mechanism: Clear Desk Horizon | Interaction: twin lower rules part 8px outward beneath the nav link | Duration: 200ms */
import {useState} from 'react';

export function Ui2({label = '90-Day Reviews'}: {label?: string}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href="#reviews"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="inline-flex flex-col items-stretch px-1 py-1.5 text-sm font-medium text-[#122623] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
    >
      {/* Mechanism: Clear Desk Horizon | Interaction: twin rules part outward on hover | Duration: 200ms */}
      <span className="whitespace-nowrap">{label}</span>
      <span aria-hidden="true" className="mt-1.5 flex items-center gap-2 overflow-hidden">
        <span
          className="h-[1.5px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.95 : 0.25,
            transform: hovered ? 'translateX(-6px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
        <span
          className="h-[1.5px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.95 : 0.25,
            transform: hovered ? 'translateX(6px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
      </span>
    </a>
  );
}
