'use client';
/* Echo: Sapling Ring — open growth-ring badge rotates 60deg beside the 10-min discovery call action */
import {useState} from 'react';

export function Cta2() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      {/* Echo: Sapling Ring — discovery call control activates growth-ring rotation */}
      <div>
        <h2 className="text-xl md:text-2xl font-semibold text-[#122623]">
          Start with a 10-minute discovery call
        </h2>
        <p className="mt-1 text-sm text-[#39524E]">
          Tell us about your Melbourne premises and receive a full scope within 24 hours.
        </p>
      </div>

      <button
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="inline-flex items-center gap-3 rounded-xl bg-[#F8FBFA] px-5 py-3 text-sm font-semibold text-[#122623] hover:bg-[#E6F1EE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <span aria-hidden="true" className="relative flex h-6 w-6 items-center justify-center">
          <span
            className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
            style={{
              transform: hovered ? 'rotate(60deg)' : 'rotate(-15deg)',
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <span className="h-1.5 w-1.5 rounded-full bg-[#166F64]" />
        </span>
        <span>Schedule Discovery Call</span>
      </button>
    </section>
  );
}
