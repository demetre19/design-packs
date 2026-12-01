'use client';
/* Record type: Childcare Safety Dossier | Echo: Microfibre Fold | Hover: top-right corner unfolds and reveals Working With Children check note */
import {useState} from 'react';
import {Baby} from 'lucide-react';

export function Card14() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl bg-white border border-[#166F64]/12 p-6 w-full max-w-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-default"
    >
      {/* Record type: Childcare Safety Dossier | Echo: Microfibre Fold | Hover: reveals WWCC verification layer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-7 w-7 origin-top-right bg-[#E6F1EE]"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
          transform: hovered ? 'scale(1.35)' : 'scale(1)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-7 w-7 origin-top-right bg-[#166F64]/20"
        style={{
          clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
          transform: hovered ? 'scale(1.35)' : 'scale(1)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-xl bg-[#E6F1EE] flex items-center justify-center shrink-0">
          <Baby className="h-5 w-5 text-[#166F64]" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-[#122623]">Early Learning Centre Care</h3>
          <p className="text-xs text-[#39524E]">Earth & child-friendly botanical sanitisation</p>
        </div>
      </div>

      <span
        className="text-xs font-semibold text-[#166F64] pr-4"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateX(0px)' : 'translateX(6px)',
          transition: 'opacity 180ms ease-out, transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        WWCC & Police-Verified Crew
      </span>
    </article>
  );
}
