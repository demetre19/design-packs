'use client';
/* Mechanism: Sapling Growth Ring | Interaction: open-arc outer ring rotates 60deg around seed core on hover | Duration: 220ms */
import {useState} from 'react';

export function Ui4({label = 'Book 10-Min Discovery'}: {label?: string}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="inline-flex items-center gap-3 rounded-xl bg-white border border-[#166F64]/20 px-4 py-2.5 text-sm font-semibold text-[#122623] hover:bg-[#E6F1EE] transition-colors cursor-pointer"
    >
      {/* Mechanism: Sapling Growth Ring | Interaction: outer ring rotates 60deg | Duration: 220ms */}
      <span aria-hidden="true" className="relative flex h-6 w-6 shrink-0 items-center justify-center">
        <span
          className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
          style={{
            transform: hovered ? 'rotate(60deg)' : 'rotate(-15deg)',
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <span className="h-1.5 w-1.5 rounded-full bg-[#166F64]" />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </button>
  );
}
