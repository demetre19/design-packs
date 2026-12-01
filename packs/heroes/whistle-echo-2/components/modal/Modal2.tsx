/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 corner folds lift across the protocol trigger and sheet rows. */
'use client';

import { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Modal2() {
  const [open, setOpen] = useState(false);

  const protocols = [
    { zone: 'Clinical & Treatment Surfaces', method: 'ISO-compliant oxygen peroxide wipe' },
    { zone: 'Childcare Play & Sleep Mats', method: '90% eucalyptus child-safe mist' },
    { zone: 'Sanitary & Restroom Hardware', method: 'Dedicated colour-coded microfibre set' },
  ];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      {/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 corner folds lift across the protocol trigger and sheet rows. */}
      <div>
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          <ShieldCheck className="w-4 h-4" />
          <span>ISO &amp; Childcare Specification</span>
        </div>
        <h3 className="mt-1.5 text-lg font-semibold text-[#132A26]">
          Colour-Coded Hygiene Protocol Sheet
        </h3>
        <p className="mt-1 text-sm text-[#4B6762]">
          Inspect how Whistle Clean prevents cross-contamination across sensitive Melbourne sites.
        </p>
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] pl-5 pr-10 py-3 text-sm font-medium text-[#132A26] cursor-pointer whitespace-nowrap shrink-0"
      >
        <span>Inspect Protocol Sheet</span>
        <MicrofibreFold />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal2-title"
          className="fixed inset-0 z-50 bg-[#132A26]/30 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white border border-[#D9E6E3] p-7 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h4 id="modal2-title" className="text-lg font-semibold text-[#132A26]">
                Colour-Coded Microfibre &amp; Eucalyptus Protocol
              </h4>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close protocol sheet"
                className="p-1.5 rounded-lg text-[#4B6762] hover:bg-[#F6F9F8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              {protocols.map((p) => (
                <div
                  key={p.zone}
                  className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] pl-4 pr-10 py-3"
                >
                  <p className="text-sm font-semibold text-[#132A26]">{p.zone}</p>
                  <p className="text-xs text-[#4B6762] mt-0.5">{p.method}</p>
                  <MicrofibreFold />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
