/* Artifact: The Carpet Thermal Extraction Log | Echo: 05 The Sunlit Threshold — 18-degree morning light beams wash across connected drying stage ribbons | Interactions: Hovering any thermal phase passes clear daylight across its mineral tile. */
'use client';

import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Content13() {
  const stages = [
    { code: '01', name: 'HEPA Dry Lift', temp: 'Ambient', detail: 'Removes embedded grit before moisture touches fibres' },
    { code: '02', name: 'Botanical Pre-Spray', temp: '40°C', detail: 'Eucalyptus enzyme loosens coffee and traffic oils' },
    { code: '03', name: 'Thermal Steam Pass', temp: '95°C', detail: 'High-recovery extraction leaves minimal residual dampness' },
    { code: '04', name: 'Air-Flow Dry', temp: '2–3 hrs', detail: 'Ready for morning team arrival with fresh air clarity' },
  ];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The Carpet Thermal Extraction Log | Echo: 05 The Sunlit Threshold — 18-degree morning light beams wash across connected drying stage ribbons | Interactions: Hovering any thermal phase passes clear daylight across its mineral tile. */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#E1ECE9]">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Carpet Thermal Extraction Sequence
        </h2>
        <span className="text-xs font-medium text-[#166F64]">Certified Steam Technicians</span>
      </div>

      <div className="mt-6 flex flex-col lg:flex-row gap-3">
        {stages.map((s) => (
          <div
            key={s.code}
            className="group relative overflow-hidden flex-1 rounded-2xl bg-[#EEF5F3] border border-[#D9E6E3] p-5"
          >
            <SunlitShaft />
            <div className="relative z-10 flex items-center justify-between text-xs font-semibold text-[#166F64] tabular-nums">
              <span>{s.code}</span>
              <span>{s.temp}</span>
            </div>
            <h3 className="relative z-10 mt-3 text-base font-semibold text-[#132A26]">{s.name}</h3>
            <p className="relative z-10 mt-1.5 text-xs leading-relaxed text-[#4B6762]">
              {s.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
