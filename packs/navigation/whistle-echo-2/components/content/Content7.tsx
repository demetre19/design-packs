/* Artifact: The ISO Clinical Swab Checklist | Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth folds tag clinical checkpoints along the checklist spine | Interactions: Hovering any checkpoint lifts its microfibre corner fold. */
'use client';

import { ShieldCheck } from 'lucide-react';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Content7() {
  const checkpoints = [
    { step: 'Triage & Reception Counters', method: 'Two-pass botanical detergent + food-grade peroxide mist' },
    { step: 'Consultation Chairs & Armrests', method: 'Non-alcohol polymer-safe sanitisation between patient hours' },
    { step: 'Sterilisation Bench Perimeter', method: 'Dedicated colour-coded clinical cloth with zero fragrance residue' },
    { step: 'Clinical Bathroom & Tapware', method: 'Thermal steam descaling & biodegradable liner replacement' },
  ];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The ISO Clinical Swab Checklist | Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth folds tag clinical checkpoints along the checklist spine | Interactions: Hovering any checkpoint lifts its microfibre corner fold. */}
      <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
        <ShieldCheck className="w-4 h-4" />
        <span>Medical &amp; Dental Care · ISO Compliant</span>
      </div>
      <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        The ISO Clinical Swab Checklist
      </h2>

      <div className="mt-8 pl-6 border-l-2 border-[#166F64] space-y-4">
        {checkpoints.map((cp, idx) => (
          <div
            key={cp.step}
            className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] pl-5 pr-12 py-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#132A26]">
                0{idx + 1}. {cp.step}
              </h3>
              <span className="text-xs text-[#4B6762]">{cp.method}</span>
            </div>
            <MicrofibreFold />
          </div>
        ))}
      </div>
    </section>
  );
}
