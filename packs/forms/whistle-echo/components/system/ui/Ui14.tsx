'use client';
/* Mechanism: 1-Visit-1-Tree Sapling Tap | Interaction: clicking logs a visit and rotates the Tree-Nation arc 60deg | Duration: 220ms */
import {useState} from 'react';

export function Ui14() {
  const [visits, setVisits] = useState(1);

  return (
    <button
      type="button"
      onClick={() => setVisits((v) => v + 1)}
      className="inline-flex items-center gap-3 rounded-xl bg-white border border-[#166F64]/20 px-4 py-2.5 text-left cursor-pointer hover:bg-[#E6F1EE] transition-colors"
    >
      {/* Mechanism: 1-Visit-1-Tree Sapling Tap | Interaction: ring rotates on every click | Duration: 220ms */}
      <span aria-hidden="true" className="relative flex h-6 w-6 shrink-0 items-center justify-center">
        <span
          className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
          style={{
            transform: `rotate(${visits * 60}deg)`,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <span className="h-1.5 w-1.5 rounded-full bg-[#166F64]" />
      </span>
      <span className="text-xs font-semibold text-[#122623] tabular-nums whitespace-nowrap">
        {visits} {visits === 1 ? 'Visit' : 'Visits'} = {visits} {visits === 1 ? 'Tree' : 'Trees'} Planted
      </span>
    </button>
  );
}
