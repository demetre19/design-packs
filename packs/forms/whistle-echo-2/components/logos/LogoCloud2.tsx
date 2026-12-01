/* Echo: 04 The 90-Day Calibration — flanking #166F64 open brackets frame client names cleanly across directory cells. */
'use client';

import { CLIENT_LOGOS } from '@/lib/brand';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function LogoCloud2() {
  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 04 The 90-Day Calibration — flanking #166F64 open brackets frame client names cleanly across directory cells. */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Selected client organisations
        </h2>
        <span className="text-xs text-[#4B6762]">Corporate · Medical · Early Learning</span>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {CLIENT_LOGOS.map((client) => (
          <div
            key={client.name}
            className="group rounded-2xl bg-white border border-[#D9E6E3] px-4 py-3.5"
          >
            <div className="text-sm font-semibold text-[#132A26]">
              <CalibrationTicks>{client.name}</CalibrationTicks>
            </div>
            <p className="text-[11px] text-[#4B6762] mt-1">{client.sector}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
