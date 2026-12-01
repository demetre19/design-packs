/* Mechanism: Colour-Coded Microfibre Cloth Selector | Interaction: 03 The Microfibre Fold — selecting a cloth lifts its curved #166F64 bottom-right fold diagonally | Duration: 240ms */
'use client';

import { useState } from 'react';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Ui13() {
  const cloths = ['Desks', 'Glass', 'Kitchen', 'Clinical'];
  const [zone, setZone] = useState('Desks');

  return (
    <div className="inline-flex flex-wrap items-center gap-2.5">
      {/* Mechanism: Colour-Coded Microfibre Cloth Selector | Interaction: 03 The Microfibre Fold — selecting a cloth lifts its curved #166F64 bottom-right fold diagonally | Duration: 240ms */}
      {cloths.map((c) => {
        const active = c === zone;
        return (
          <button
            key={c}
            type="button"
            onClick={() => setZone(c)}
            className={`group relative overflow-hidden rounded-2xl border border-[#D9E6E3] pl-4 pr-9 py-2.5 text-xs font-semibold text-[#132A26] cursor-pointer transition-colors duration-[220ms] ${
              active ? 'bg-[#E9F3F1]' : 'bg-white'
            }`}
          >
            <span>{c} Cloth</span>
            <MicrofibreFold active={active} />
          </button>
        );
      })}
    </div>
  );
}
