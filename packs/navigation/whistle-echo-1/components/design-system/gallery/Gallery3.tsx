/* Echo: Microfibre Sweep across the before-and-after studio checklist strip */
import React from 'react';
import { SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

const CHECKLIST = [
  { room: 'Reception & Timber Desks', finish: 'Eucalyptus mist + streak-free dry polish' },
  { room: 'Atrium & Partition Glass', finish: 'Pure-water squeegee finish, zero smudge' },
  { room: 'Kitchenettes & Amenities', finish: 'Biodegradable liners & sanitised fixtures' },
] as const;

export function Gallery3() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Microfibre Sweep on each surface-finish proof row */}
      <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#14201E]">
        Surface-by-surface daylight standard
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
        {CHECKLIST.map((item) => (
          <div
            key={item.room}
            tabIndex={0}
            className="group relative flex items-start gap-3 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-5 focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <SweepSheenOverlay />
            <SweepTab />
            <div className="relative z-10">
              <h3 className="text-sm font-semibold text-[#14201E]">{item.room}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#526460]">{item.finish}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
