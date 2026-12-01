/* Echo: 06 The Breath Mark — twin open #166F64 arcs frame the environment filter and plate indicator cleanly. */
'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Gallery2() {
  const filters = ['All', 'Offices', 'Medical', 'Childcare'] as const;
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');

  const items = [
    { name: 'Collingwood Creative Loft', cat: 'Offices', suburb: 'Collingwood' },
    { name: 'Richmond Specialist Clinic', cat: 'Medical', suburb: 'Richmond' },
    { name: 'Carlton Early Learning', cat: 'Childcare', suburb: 'Carlton' },
    { name: 'Docklands Executive Floor', cat: 'Offices', suburb: 'Docklands' },
  ];

  const visible = filter === 'All' ? items : items.filter((item) => item.cat === filter);

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 06 The Breath Mark — twin open #166F64 arcs frame the environment filter and plate indicator cleanly. */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Environments we care for
        </h2>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`group rounded-2xl border border-[#D9E6E3] px-3.5 py-1.5 text-xs font-semibold text-[#132A26] cursor-pointer inline-flex items-center gap-2 transition-colors duration-[220ms] ${
                  active ? 'bg-[#E9F3F1]' : 'bg-white'
                }`}
              >
                {active && (
                  <BreathMark active>
                    <Sparkles className="w-3 h-3 text-[#166F64]" />
                  </BreathMark>
                )}
                <span>{f}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visible.map((item) => (
          <div
            key={item.name}
            className="group rounded-2xl bg-white border border-[#D9E6E3] p-5 min-h-[150px] flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#166F64]">
                {item.cat}
              </span>
              <BreathMark>
                <span className="w-1.5 h-1.5 rounded-full bg-[#166F64]" />
              </BreathMark>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#132A26]">{item.name}</p>
              <p className="text-xs text-[#4B6762] mt-0.5">{item.suburb}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
