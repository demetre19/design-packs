'use client';
/* Echo: Parting Horizon — lower threshold hairlines part outward beneath the featured formulation essay */
import {useState} from 'react';

export function Blog3() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8 md:p-10 cursor-pointer"
    >
      {/* Echo: Parting Horizon — twin lower rules widen the center clearing on essay hover */}
      <p className="text-xs font-medium text-[#546E6A]">Formulation Essay · 7 min read</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#122623]">
        Why 90% eucalyptus oil outperforms synthetic quaternary ammonia in open-plan offices
      </h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#39524E]">
        Conventional disinfectants leave lingering VOC residue on shared timber desks. Plant-derived cineole clears biofilm cleanly while preserving indoor air clarity.
      </p>
      <div aria-hidden="true" className="mt-6 flex items-center gap-4 overflow-hidden">
        <span
          className="h-[1.5px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.25,
            transform: hovered ? 'translateX(-12px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
        <span
          className="h-[1.5px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.25,
            transform: hovered ? 'translateX(12px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
      </div>
    </article>
  );
}
