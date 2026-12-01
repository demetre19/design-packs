/* Artifact: The Inner-Melbourne Route Schedule | Echo: 04 The 90-Day Calibration — open #166F64 flanking margin ticks bracket each corridor dispatch time | Interactions: Hovering any corridor widens calibrated spacing around the dispatch timestamp. */
'use client';

import { MapPin } from 'lucide-react';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Content10() {
  const corridors = [
    { time: '05:15 AM', corridor: 'West & Docklands', suburbs: 'Truganina HQ → Footscray → Yarraville → Docklands', offset: 'lg:w-[88%]' },
    { time: '06:00 AM', corridor: 'Inner North', suburbs: 'Carlton → Fitzroy → Collingwood → Abbotsford', offset: 'lg:w-[92%] lg:ml-auto' },
    { time: '06:30 AM', corridor: 'Inner South & East', suburbs: 'South Melbourne → Southbank → Richmond → Hawthorn', offset: 'lg:w-[86%]' },
  ];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The Inner-Melbourne Route Schedule | Echo: 04 The 90-Day Calibration — open #166F64 flanking margin ticks bracket each corridor dispatch time | Interactions: Hovering any corridor widens calibrated spacing around the dispatch timestamp. */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Melbourne Dispatch
          </span>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            The Inner-Melbourne Route Schedule
          </h2>
        </div>
        <MapPin className="w-5 h-5 text-[#166F64]" />
      </div>

      <div className="space-y-3">
        {corridors.map((c) => (
          <div
            key={c.corridor}
            className={`group rounded-2xl bg-white border border-[#D9E6E3] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${c.offset}`}
          >
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-[#166F64] tabular-nums">
                <CalibrationTicks>{c.time}</CalibrationTicks>
              </span>
              <span className="text-sm font-semibold text-[#132A26]">{c.corridor}</span>
            </div>
            <span className="text-xs text-[#4B6762]">{c.suburbs}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
