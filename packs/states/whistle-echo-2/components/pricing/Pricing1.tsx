/* Echo: 04 The 90-Day Calibration — open #166F64 margin ticks frame active cadence selectors and tier actions cleanly. */
'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Pricing1() {
  const [cadence, setCadence] = useState<'weekly' | 'triweekly' | 'daily'>('triweekly');

  const tiers = [
    {
      name: 'Studio & Boutique',
      area: 'Up to 200 m²',
      estimate: cadence === 'weekly' ? '$165' : cadence === 'triweekly' ? '$440' : '$690',
      unit: '/ week guide',
      points: [
        'Dedicated police-checked cleaner',
        '90% eucalyptus formulas & bio bags',
        '1 tree planted per visit',
      ],
    },
    {
      name: 'Multi-Floor Office',
      area: '200 – 650 m²',
      estimate: cadence === 'weekly' ? '$290' : cadence === 'triweekly' ? '$790' : '$1,240',
      unit: '/ week guide',
      points: [
        'Colour-coded microfibre zones',
        '60–90 day Wellbeing Ambassador check-ins',
        'Zero lock-in contracts',
      ],
    },
    {
      name: 'Medical & Childcare',
      area: 'ISO & Early Learning',
      estimate: 'Custom',
      unit: '24-hour site quote',
      points: [
        'ISO-compliant clinical checklist',
        'Non-toxic child-safe sanitisation',
        'After-hours key-hold protocol',
      ],
    },
  ];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 04 The 90-Day Calibration — open #166F64 margin ticks frame active cadence selectors and tier actions cleanly. */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Transparent Scope Guides
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            Flexible workplace routines with zero lock-in
          </h2>
        </div>

        <div className="inline-flex rounded-xl bg-[#F6F9F8] p-1 border border-[#D9E6E3] gap-1">
          {(
            [
              ['weekly', 'Weekly'],
              ['triweekly', '3x Weekly'],
              ['daily', 'Daily'],
            ] as const
          ).map(([key, label]) => {
            const active = cadence === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCadence(key)}
                className={`group rounded-lg px-3.5 py-2 text-xs font-medium text-[#132A26] cursor-pointer whitespace-nowrap transition-colors duration-[220ms] ${
                  active ? 'bg-white' : ''
                }`}
              >
                {active ? <CalibrationTicks active>{label}</CalibrationTicks> : <span>{label}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className="rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-6 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-semibold text-[#166F64]">{tier.area}</span>
              <h3 className="mt-1.5 text-lg font-semibold text-[#132A26]">{tier.name}</h3>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-[#132A26] tabular-nums">
                  {tier.estimate}
                </span>
                <span className="text-xs text-[#4B6762]">{tier.unit}</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-[#4B6762]">
                {tier.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#166F64] mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className="group mt-8 w-full rounded-xl bg-white border border-[#D9E6E3] py-3 text-sm font-medium text-[#132A26] cursor-pointer flex items-center justify-center"
            >
              <CalibrationTicks>Request Exact Quote</CalibrationTicks>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
