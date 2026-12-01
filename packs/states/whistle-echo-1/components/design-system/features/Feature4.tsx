/* Echo: Microfibre Sweep across comparison table rows, Canopy Arch crowning the Whistle Clean column */
import React from 'react';
import { Check, Minus } from 'lucide-react';
import { CanopyArchCrown, SweepSheenOverlay } from '../echo/EchoPrimitives';

const ROWS = [
  { feature: 'Contract terms', standard: '12–36 month lock-in', whistle: 'No lock-in contracts' },
  { feature: 'Primary formulations', standard: 'Synthetic harsh quats', whistle: '90% eucalyptus oil biodegradable' },
  { feature: 'Cross-contamination control', standard: 'Single-cloth wipe', whistle: 'Colour-coded microfibre zones' },
  { feature: 'Quality accountability', standard: 'Reactive complaints only', whistle: 'Proactive 90-day check-ins' },
  { feature: 'Reforestation impact', standard: 'None', whistle: '1 cleaning visit = 1 tree planted' },
] as const;

export function Feature4() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Canopy Arch crowning the Whistle Clean header, Microfibre Sweep on each comparison row */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          The Whistle Clean Standard
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
          How our practice compares to conventional contractors.
        </h2>
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#DCE5E2]">
              <th className="py-4 pr-4 font-medium text-[#526460]">Practice</th>
              <th className="px-4 py-4 font-medium text-[#526460]">Typical Contractor</th>
              <th className="group relative px-4 py-4 font-semibold text-[#166F64]">
                <CanopyArchCrown />
                <span>Whistle Clean Australia</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6ECEA]">
            {ROWS.map((row) => (
              <tr
                key={row.feature}
                tabIndex={0}
                className="group relative overflow-hidden transition-colors duration-[260ms] hover:bg-[#F7F9F8] focus-visible:outline-2 focus-visible:outline-[#166F64]"
              >
                <td className="relative py-4 pr-4 font-medium text-[#14201E]">
                  <SweepSheenOverlay />
                  <span className="relative z-10">{row.feature}</span>
                </td>
                <td className="px-4 py-4 text-[#526460]">
                  <span className="inline-flex items-center gap-2">
                    <Minus className="h-3.5 w-3.5 text-[#8A9B97]" aria-hidden="true" />
                    <span>{row.standard}</span>
                  </span>
                </td>
                <td className="px-4 py-4 font-medium text-[#14201E]">
                  <span className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
                    <span>{row.whistle}</span>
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
