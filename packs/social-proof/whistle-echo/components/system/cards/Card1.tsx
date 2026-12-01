'use client';
/* Record type: Keyholder Site Pass | Echo: Microfibre Fold | Hover: corner fold peels open and reveals after-hours alarm protocol */
import {useState} from 'react';
import {KeyRound} from 'lucide-react';

export function Card1() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl bg-white border border-[#166F64]/12 p-6 max-w-xs cursor-default"
      style={{
        transform: hovered ? 'translateY(-2px)' : 'translateY(0px)',
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Record type: Keyholder Site Pass | Echo: Microfibre Fold | Hover: corner fold peels open and reveals alarm protocol */}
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
        className="pointer-events-none absolute top-0 right-0 h-7 w-7 origin-top-right bg-[#166F64]/25"
        style={{
          clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
          transform: hovered ? 'scale(1.35)' : 'scale(1)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      <div className="flex items-center gap-2 text-xs font-semibold text-[#166F64]">
        <KeyRound className="h-4 w-4" />
        <span className="tabular-nums">Key #SB-14</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-[#122623]">80 Market St · Suite 65</h3>
      <p className="mt-1 text-xs text-[#546E6A]">South Melbourne VIC 3205</p>

      <div
        className="mt-4 rounded-lg bg-[#F8FBFA] px-3 py-2 text-xs text-[#39524E]"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0px)' : 'translateY(4px)',
          transition: 'opacity 180ms ease-out, transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        Police-checked custodian · Alarm arm 07:45 AM
      </div>
    </article>
  );
}
