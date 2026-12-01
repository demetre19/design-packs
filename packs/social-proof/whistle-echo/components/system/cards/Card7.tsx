'use client';
/* Record type: Medical ISO Compliance Card | Echo: Microfibre Fold | Hover: corner fold opens and reveals TGA audit cadence */
import {useState} from 'react';
import {HeartPulse} from 'lucide-react';

export function Card7() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl bg-white border border-[#166F64]/12 p-6 w-64 cursor-default"
    >
      {/* Record type: Medical ISO Compliance Card | Echo: Microfibre Fold | Hover: reveals clinical audit layer */}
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

      <div className="h-24 rounded-xl bg-[#F8FBFA] flex items-center justify-center">
        <HeartPulse className="h-7 w-7 text-[#166F64]" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-[#122623]">Clinical Suite Hygiene</h3>
      <p className="mt-1 text-xs text-[#39524E]">ISO-compliant · Police-checked</p>

      <div
        className="mt-3 border-t border-[#166F64]/10 pt-2.5 text-xs font-medium text-[#166F64]"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0px)' : 'translateY(4px)',
          transition: 'opacity 180ms ease-out, transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        Amber Gold-Zone Cloths · Daily Log
      </div>
    </article>
  );
}
