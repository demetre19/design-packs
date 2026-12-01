/* Echo: 05 The Sunlit Threshold — 18-degree morning daylight shafts sweep softly across inner Melbourne space plates. */
'use client';

import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Gallery1() {
  const spaces = [
    {
      title: 'Fitzroy Architecture Studio',
      detail: 'Pale Victorian ash & floor-to-ceiling glazing',
      plate: 'bg-gradient-to-br from-[#FFFFFF] via-[#F2F7F6] to-[#DCEBE7]',
    },
    {
      title: 'South Melbourne Dental Suite',
      detail: 'ISO-compliant treatment rooms & reception terrazzo',
      plate: 'bg-gradient-to-br from-[#F7FAF9] via-[#E9F2F0] to-[#D2E4DF]',
    },
    {
      title: 'Hawthorn Early Learning Centre',
      detail: '90% eucalyptus child-safe play & sleep rooms',
      plate: 'bg-gradient-to-br from-[#FFFFFF] via-[#EBF3F1] to-[#D8EAE5]',
    },
  ];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 05 The Sunlit Threshold — 18-degree morning daylight shafts sweep softly across inner Melbourne space plates. */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        Morning spaces across inner Melbourne
      </h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        {spaces.map((space) => (
          <figure
            key={space.title}
            className="group relative overflow-hidden rounded-2xl border border-[#D9E6E3]"
          >
            <div className={`relative h-44 ${space.plate} border-b border-[#E1ECE9]`}>
              <SunlitShaft />
            </div>
            <figcaption className="relative z-10 p-5 bg-white">
              <h3 className="text-sm font-semibold text-[#132A26]">{space.title}</h3>
              <p className="mt-1 text-xs text-[#4B6762]">{space.detail}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
