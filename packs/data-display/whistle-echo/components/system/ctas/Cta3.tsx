'use client';
/* Echo: Parting Horizon — twin lower threshold hairlines part cleanly beneath the conversion invitation */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Cta3() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#F8FBFA] px-8 py-12 text-center"
    >
      {/* Echo: Parting Horizon — center-parted horizontal rule widens on hover */}
      <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
        Ready for a calmer, healthier workplace?
      </h2>
      <p className="mt-2 text-sm text-[#39524E] tabular-nums">
        Call South Melbourne directly on {WHISTLE_FACTS.phonePrimary} or request a walkthrough online.
      </p>

      <div aria-hidden="true" className="mx-auto mt-7 max-w-md flex items-center gap-4 overflow-hidden">
        <span
          className="h-[1.5px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.25,
            transform: hovered ? 'translateX(-12px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
        <span className="text-xs font-semibold text-[#166F64] whitespace-nowrap">No Lock-In</span>
        <span
          className="h-[1.5px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.25,
            transform: hovered ? 'translateX(12px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
      </div>
    </section>
  );
}
