'use client';
/* Record type: Night Shift Security Card | Echo: Squeegee Pass | Hover: 14-degree soft light pass sweeps dark slate card */
import {useState} from 'react';
import {ShieldCheck} from 'lucide-react';

export function Card10() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl bg-[#122623] p-6 text-[#F8FBFA] max-w-xs cursor-default"
    >
      {/* Record type: Night Shift Security Card | Echo: Squeegee Pass | Hover: pale refraction sweep crosses card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        style={{
          transform: hovered ? 'translateX(260%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
          opacity: hovered ? 0.9 : 0.3,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
        }}
      />
      <ShieldCheck className="h-5 w-5 text-[#E6F1EE]" />
      <h3 className="mt-4 text-base font-semibold">Police-Checked Keyholders</h3>
      <p className="mt-1.5 text-xs text-[#E6F1EE]/80 leading-relaxed">
        Verified background clearance, public liability cover, and alarm sign-off protocols.
      </p>
    </article>
  );
}
