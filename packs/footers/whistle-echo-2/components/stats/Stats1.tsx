/* Echo: 04 The 90-Day Calibration — open #166F64 flanking margin ticks bracket each KPI reading in calm space. */
'use client';

import { STATS_DATA } from '@/lib/brand';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Stats1() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-6 md:p-8">
      {/* Echo: 04 The 90-Day Calibration — open #166F64 flanking margin ticks bracket each KPI reading in calm space. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS_DATA.map((stat) => (
          <div
            key={stat.label}
            className="group rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-5"
          >
            <div className="text-3xl font-semibold tracking-tight text-[#166F64] tabular-nums">
              <CalibrationTicks>{stat.value}</CalibrationTicks>
            </div>
            <p className="mt-3 text-sm font-semibold text-[#132A26]">{stat.label}</p>
            <p className="mt-1 text-xs text-[#4B6762]">{stat.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
