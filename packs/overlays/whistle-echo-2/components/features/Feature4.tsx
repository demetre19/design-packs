/* Echo: 04 The 90-Day Calibration — open #166F64 flanking ticks calibrate Whistle Clean benchmark values without enclosed boxes. */
'use client';

import { Check, Minus } from 'lucide-react';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Feature4() {
  const rows = [
    {
      criterion: 'Contract Commitment',
      whistle: 'No lock-in contracts',
      typical: '12–24 month auto-renewal',
    },
    {
      criterion: 'Cleaning Formulas',
      whistle: '90% eucalyptus oil + biodegradable bags',
      typical: 'Harsh synthetic petrochemicals',
    },
    {
      criterion: 'Cleaner Consistency',
      whistle: 'Dedicated police-checked cleaner',
      typical: 'Rotating casual subcontractors',
    },
    {
      criterion: 'Quality Assurance',
      whistle: 'Proactive 60–90 day account check-ins',
      typical: 'Reactive complaints only',
    },
    {
      criterion: 'Environmental Footprint',
      whistle: '1 cleaning visit = 1 tree planted',
      typical: 'No reforestation contribution',
    },
  ];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 04 The 90-Day Calibration — open #166F64 flanking ticks calibrate Whistle Clean benchmark values without enclosed boxes. */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        Why Melbourne workspaces stay without a contract
      </h2>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#D9E6E3] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4B6762]">
              <th className="py-3 pr-4">Standard</th>
              <th className="py-3 px-4 text-[#166F64]">Whistle Clean Australia</th>
              <th className="py-3 pl-4">Typical Contractor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EBF2F0] text-sm">
            {rows.map((row) => (
              <tr key={row.criterion} className="group">
                <td className="py-4 pr-4 font-medium text-[#132A26]">{row.criterion}</td>
                <td className="py-4 px-4 font-medium text-[#132A26]">
                  <CalibrationTicks>
                    <span className="inline-flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#166F64] shrink-0" />
                      <span>{row.whistle}</span>
                    </span>
                  </CalibrationTicks>
                </td>
                <td className="py-4 pl-4 text-[#4B6762]">
                  <span className="inline-flex items-center gap-2">
                    <Minus className="w-4 h-4 text-[#9BB2AC] shrink-0" />
                    <span>{row.typical}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
