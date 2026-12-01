'use client';
/* Record type: Inverted Bond Guarantee Card | Echo: Checklist Notch | Hover: tick pivots and reveals property-manager pass guarantee */
import {useState} from 'react';

export function Card15() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#122623] p-6 text-[#F8FBFA] max-w-sm cursor-default"
    >
      {/* Record type: Inverted Bond Guarantee Card | Echo: Checklist Notch | Hover: tick pivots and reveals sign-off guarantee */}
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#E6F1EE]"
          style={{
            transform: hovered ? 'rotate(42deg)' : 'rotate(0deg)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#E6F1EE]">End of Lease</span>
      </div>
      <h3 className="mt-3 text-lg font-semibold">Commercial & Residential Bond Clean</h3>
      <p
        className="mt-3 text-xs text-[#E6F1EE]/85"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0px)' : 'translateY(4px)',
          transition: 'opacity 180ms ease-out, transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        Includes internal oven, skirting, carpet steam & glazing sign-off check.
      </p>
    </article>
  );
}
