/* Artifact: The Morning Handover Note | Echo: 05 The Sunlit Threshold — 18-degree daylight shafts sweep verified morning handover lines | Interactions: Clicking or hovering a handover line marks and lights the row. */
'use client';

import { useState } from 'react';
import { Check, Sun } from 'lucide-react';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Content1() {
  const initialTasks = [
    { id: 'desk', label: 'Fitzroy studio oak tables wiped with pH-neutral castile mist', time: '06:15 AM' },
    { id: 'glass', label: 'North-facing entry glazing cleared streak-free', time: '06:40 AM' },
    { id: 'kitchen', label: 'Tea point chrome descaled & biodegradable liner fitted', time: '07:05 AM' },
    { id: 'air', label: '90% eucalyptus mist diffused through reception', time: '07:20 AM' },
  ];
  const [verified, setVerified] = useState<string[]>(['desk', 'glass']);

  const toggle = (id: string) =>
    setVerified((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10 flex flex-col lg:flex-row gap-10 items-stretch">
      {/* Artifact: The Morning Handover Note | Echo: 05 The Sunlit Threshold — 18-degree daylight shafts sweep verified morning handover lines | Interactions: Clicking or hovering a handover line marks and lights the row. */}
      <div className="lg:flex-[1.15] flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            <Sun className="w-4 h-4" />
            <span>Morning Handover Slip · 07:30 AM</span>
          </div>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            Every room signed off before your first coffee arrives
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-[#4B6762]">
            Dedicated cleaners follow a written room-by-room handover note tailored during your
            on-site walkthrough—never guesswork, never shortcuts.
          </p>
        </div>

        <div className="mt-8 pt-5 border-t border-[#EBF2F0] flex items-center justify-between text-xs text-[#4B6762]">
          <span>Site Ref: FTZ-084 · Fitzroy</span>
          <span className="font-semibold text-[#166F64] tabular-nums">
            {verified.length}/{initialTasks.length} verified
          </span>
        </div>
      </div>

      <div className="lg:flex-[1.35] space-y-2.5">
        {initialTasks.map((task) => {
          const done = verified.includes(task.id);
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => toggle(task.id)}
              className={`group relative overflow-hidden w-full text-left rounded-2xl border border-[#D9E6E3] px-5 py-4 flex items-center justify-between gap-4 cursor-pointer transition-colors duration-[260ms] ${
                done ? 'bg-[#E1EEEC]' : 'bg-[#F6F9F8]'
              }`}
            >
              <SunlitShaft active={done} />
              <span className="relative z-10 flex items-center gap-3 text-sm font-medium text-[#132A26]">
                <Check className={`w-4 h-4 shrink-0 ${done ? 'text-[#166F64]' : 'text-[#9BB2AC]'}`} />
                <span>{task.label}</span>
              </span>
              <span className="relative z-10 text-xs text-[#4B6762] tabular-nums shrink-0">
                {task.time}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
