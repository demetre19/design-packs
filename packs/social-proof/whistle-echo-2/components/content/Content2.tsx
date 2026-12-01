/* Artifact: The Colour-Coded Microfibre Rack | Echo: 03 The Microfibre Fold — staggered cloth bands tuck curved #166F64 corner folds bottom-right | Interactions: Hovering any cloth band lifts its tucked fold diagonally. */
'use client';

import { Layers } from 'lucide-react';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Content2() {
  const cloths = [
    { zone: 'Eucalyptus Green Cloth', area: 'Desks, Reception & Timber', rule: '90% eucalyptus mist only; zero silicone polish', indent: 'lg:ml-0' },
    { zone: 'Mineral Blue Cloth', area: 'Interior Glass & Mirrors', rule: 'Distilled water + vinegar; lint-free weave', indent: 'lg:ml-8' },
    { zone: 'Warm Neutral Cloth', area: 'Kitchenette & Tea Points', rule: 'Food-safe castile soap; isolated laundry cycle', indent: 'lg:ml-16' },
    { zone: 'Clinical Slate Cloth', area: 'Sanitary & Medical Suites', rule: 'Hydrogen peroxide oxygen wipe; single-room use', indent: 'lg:ml-24' },
  ];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The Colour-Coded Microfibre Rack | Echo: 03 The Microfibre Fold — staggered cloth bands tuck curved #166F64 corner folds bottom-right | Interactions: Hovering any cloth band lifts its tucked fold diagonally. */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Cross-Contamination Control
          </span>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            The Colour-Coded Cloth Rack
          </h2>
        </div>
        <Layers className="w-5 h-5 text-[#166F64]" />
      </div>

      <div className="space-y-3">
        {cloths.map((cloth) => (
          <div
            key={cloth.zone}
            className={`group relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] pl-6 pr-12 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 ${cloth.indent}`}
          >
            <div>
              <p className="text-sm font-semibold text-[#132A26]">{cloth.zone}</p>
              <p className="text-xs text-[#166F64] font-medium">{cloth.area}</p>
            </div>
            <p className="text-xs text-[#4B6762]">{cloth.rule}</p>
            <MicrofibreFold />
          </div>
        ))}
      </div>
    </section>
  );
}
