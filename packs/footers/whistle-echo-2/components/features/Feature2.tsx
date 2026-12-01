/* Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom softly from the top-right corner of eco formulation rows. */
'use client';

import { Droplets, Layers } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Feature2() {
  const cloths = [
    { zone: 'General Desks & Timber', code: 'Eucalyptus Teal', ratio: '90% Botanical Oil' },
    { zone: 'Glass & Interior Partitions', code: 'Mineral Clear', ratio: 'Distilled + Vinegar' },
    { zone: 'Kitchenette & Tea Points', code: 'Food-Safe Neutral', ratio: 'Castile Surfactant' },
    { zone: 'Sanitary & Clinical Suites', code: 'ISO High-Touch', ratio: 'Oxygen Peroxide' },
  ];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom softly from the top-right corner of eco formulation rows. */}
      <div className="lg:col-span-5">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          <Droplets className="w-4 h-4" />
          <span>Eco Formulation Standard</span>
        </div>
        <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#132A26] text-balance">
          90% eucalyptus-based formulas with colour-coded discipline.
        </h2>
        <p className="mt-4 text-sm leading-[1.65] text-[#4B6762]">
          Every cleaner carries strictly separated microfibre cloths and biodegradable bin liners so
          washroom textiles never cross into kitchenettes or childcare play surfaces.
        </p>
      </div>

      <div className="lg:col-span-7 space-y-3">
        {cloths.map((item) => (
          <div
            key={item.zone}
            className="group relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] px-5 py-4 flex flex-wrap items-center justify-between gap-4"
          >
            <EucalyptusPlume />
            <div className="relative z-10 flex items-center gap-3">
              <Layers className="w-4 h-4 text-[#166F64] shrink-0" />
              <span className="text-sm font-semibold text-[#132A26]">{item.zone}</span>
            </div>
            <div className="relative z-10 flex items-center gap-4 text-xs text-[#4B6762]">
              <span className="font-medium text-[#166F64]">{item.code}</span>
              <span>·</span>
              <span>{item.ratio}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
