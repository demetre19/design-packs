'use client';
/* Mechanism: Eucalyptus Mist Vent | Interaction: twin curved flank brackets breathe 5px outward on hover | Duration: 200ms */
import {useState} from 'react';

export function Ui1({label = 'Office Cleaning'}: {label?: string}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href="#office-cleaning"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="inline-flex items-center px-2 py-1.5 text-sm font-semibold text-[#122623] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
    >
      {/* Mechanism: Eucalyptus Mist Vent | Interaction: curved flank brackets breathe outward | Duration: 200ms */}
      <span
        aria-hidden="true"
        className="h-5 w-1.5 rounded-l-full border-l-[1.5px] border-[#166F64]"
        style={{
          opacity: hovered ? 1 : 0.25,
          transform: hovered ? 'translateX(-4px)' : 'translateX(0px)',
          transition: 'transform 200ms ease-out, opacity 200ms ease-out',
        }}
      />
      <span className="px-2 whitespace-nowrap">{label}</span>
      <span
        aria-hidden="true"
        className="h-5 w-1.5 rounded-r-full border-r-[1.5px] border-[#166F64]"
        style={{
          opacity: hovered ? 1 : 0.25,
          transform: hovered ? 'translateX(4px)' : 'translateX(0px)',
          transition: 'transform 200ms ease-out, opacity 200ms ease-out',
        }}
      />
    </a>
  );
}
