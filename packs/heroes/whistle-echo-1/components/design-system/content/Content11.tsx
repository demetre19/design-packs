/* Artifact: Carpet & Fibre Restoration Log | Echo: Canopy Arch crowning telemetry plate + Microfibre Sweep on drying stage bars | Interactions: Selecting extraction stages updates residual moisture and indoor VOC readings */
'use client';

import React, { useState } from 'react';
import { Wind } from 'lucide-react';
import {
  CanopyArchCrown,
  SweepSheenOverlay,
  SweepTab,
} from '../echo/EchoPrimitives';

const STAGES = [
  {
    hour: '05:30 PM',
    stage: 'Dry Particulate Pre-Vac',
    moisture: '4%',
    voc: 'Low · 0.08 ppm',
    note: 'HEPA-sealed beater bar extracts compacted Collins St foot-traffic grit prior to any misting.',
  },
  {
    hour: '06:00 PM',
    stage: 'Eucalyptus Encapsulation Mist',
    moisture: '18%',
    voc: 'Fresh · 90% Eucalyptus',
    note: 'Plant-derived surfactant releases coffee and toner residue without alkaline bleach residues.',
  },
  {
    hour: '06:45 PM',
    stage: 'Dual-Pass Hot-Water Extraction',
    moisture: '11%',
    voc: 'Fresh · Clear Steam',
    note: '72°C rinse recovers 94% of moisture immediately through high-airflow wand passes.',
  },
  {
    hour: '09:30 PM',
    stage: 'Walk-Dry Air Recovery',
    moisture: '5%',
    voc: 'Morning Ready · < 0.03 ppm',
    note: 'Corridors and boardrooms return completely dry hours before staff arrive at 8:00 AM.',
  },
] as const;

export function Content11() {
  const [idx, setIdx] = useState(2);
  const current = STAGES[idx] ?? STAGES[2];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: Carpet & Fibre Restoration Log | Echo: Canopy Arch on peak extraction readout + Microfibre Sweep across restoration phases | Interactions: Selecting any time step updates moisture and VOC field notes */}
      <div className="group relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 md:p-8">
        <CanopyArchCrown />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#166F64]">
              <Wind className="h-3.5 w-3.5" aria-hidden="true" />
              ARTIFACT 11 · FIBRE RESTORATION TELEMETRY
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
              The Carpet &amp; Fibre Restoration Log
            </h2>
          </div>
          <div className="flex items-baseline gap-6 tabular-nums">
            <div>
              <p className="text-[11px] text-[#526460]">Residual Moisture</p>
              <p className="text-xl font-semibold text-[#166F64]">{current.moisture}</p>
            </div>
            <div>
              <p className="text-[11px] text-[#526460]">Indoor Air Reading</p>
              <p className="text-xl font-semibold text-[#14201E]">{current.voc}</p>
            </div>
          </div>
        </div>

        {/* 4-stage interactive phase rail */}
        <div className="mt-6 flex flex-col gap-2.5 md:flex-row">
          {STAGES.map((item, i) => {
            const active = i === idx;
            return (
              <button
                key={item.hour}
                type="button"
                onClick={() => setIdx(i)}
                className={`group/row relative flex min-w-0 flex-1 items-center gap-3 overflow-hidden rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#166F64] bg-[#F4F8F6]'
                    : 'border-[#E6ECEA] bg-white hover:border-[#166F64]/45'
                }`}
              >
                <SweepSheenOverlay />
                <SweepTab />
                <div className="relative z-10 min-w-0">
                  <p className="text-[11px] font-semibold tabular-nums text-[#166F64]">
                    {item.hour}
                  </p>
                  <p className="truncate text-xs font-semibold text-[#14201E]">
                    {item.stage}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Negatively offset field-note drawer */}
      <div className="relative z-10 -mt-3 rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-5 md:ml-14 md:max-w-2xl">
        <p className="text-xs font-semibold text-[#166F64]">
          Stage Note · {current.hour} ({current.stage})
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#14201E]">{current.note}</p>
      </div>
    </section>
  );
}
