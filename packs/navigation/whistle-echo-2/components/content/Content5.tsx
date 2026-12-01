/* Artifact: The Key-Hold & Alarm Protocol | Echo: 06 The Breath Mark — twin open #166F64 arcs frame custody icon glyphs across two columns | Interactions: Hovering any custody clause rotates the open Breath Mark arcs. */
'use client';

import { KeyRound } from 'lucide-react';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Content5() {
  const clauses = [
    { code: 'KH-01', title: 'National Police Clearance', detail: 'Every cleaner holds current Victorian police verification filed prior to first key issue.' },
    { code: 'KH-02', title: 'Unlabelled Tagging', detail: 'Keys carry anonymous building codes only—never street addresses or suite numbers.' },
    { code: 'KH-03', title: 'Dual-Zone Alarm Log', detail: 'Sign-in and arming timestamps recorded on arrival and departure for security teams.' },
    { code: 'KH-04', title: '$20M Public Liability', detail: 'Full commercial insurance certificate provided automatically with every onboarding pack.' },
  ];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The Key-Hold & Alarm Protocol | Echo: 06 The Breath Mark — twin open #166F64 arcs frame custody icon glyphs across two columns | Interactions: Hovering any custody clause rotates the open Breath Mark arcs. */}
      <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
        <KeyRound className="w-4 h-4" />
        <span>After-Hours Custody &amp; Insurance</span>
      </div>
      <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        The Key-Hold &amp; Alarm Protocol
      </h2>

      <div className="mt-6 columns-1 md:columns-2 gap-5 space-y-5">
        {clauses.map((clause) => (
          <div
            key={clause.code}
            className="group break-inside-avoid rounded-2xl bg-white border border-[#D9E6E3] p-5"
          >
            <div className="flex items-center gap-3">
              <BreathMark>
                <KeyRound className="w-3.5 h-3.5 text-[#166F64]" />
              </BreathMark>
              <span className="text-xs font-semibold text-[#166F64] tabular-nums">
                {clause.code}
              </span>
            </div>
            <h3 className="mt-3 text-base font-semibold text-[#132A26]">{clause.title}</h3>
            <p className="mt-1.5 text-sm leading-[1.6] text-[#4B6762]">{clause.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
