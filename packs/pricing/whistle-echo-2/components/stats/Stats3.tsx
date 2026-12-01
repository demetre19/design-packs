/* Echo: 05 The Sunlit Threshold — 18-degree morning light shaft crosses bright #EEF5F3 resolution rows. */
'use client';

import { CLIENT_SURVEY_STATS } from '@/lib/brand';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Stats3() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 05 The Sunlit Threshold — 18-degree morning light shaft crosses bright #EEF5F3 resolution rows. */}
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Why Clients Switch
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          What Melbourne facility managers flagged before joining us
        </h2>
      </div>

      <div className="mt-6 space-y-3">
        {CLIENT_SURVEY_STATS.map((item) => (
          <div
            key={item.metric}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#EEF5F3] to-[#F8FBFA] border border-[#D9E6E3] p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
          >
            <SunlitShaft />
            <span className="relative z-10 md:col-span-2 text-2xl font-semibold text-[#166F64] tabular-nums">
              {item.metric}
            </span>
            <p className="relative z-10 md:col-span-5 text-sm text-[#4B6762]">{item.issue}</p>
            <p className="relative z-10 md:col-span-5 text-sm font-semibold text-[#132A26]">
              {item.resolution}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
