/* Echo: Breath of Clearance on modal trigger button, Microfibre Fold on inline dialog sheet */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { BreathButton, MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Modal1() {
  const [open, setOpen] = useState(true);
  const [suburb, setSuburb] = useState('South Melbourne');
  const [booked, setBooked] = useState(false);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Breath of Clearance on modal launch trigger, Microfibre Fold on visible modal sheet */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6ECEA] pb-5">
        <div>
          <p className="text-xs font-medium text-[#166F64]">Quick Quote Modal</p>
          <h3 className="mt-1 text-lg font-semibold text-[#14201E]">
            24-Hour Site Walk Scheduling Dialog
          </h3>
        </div>
        <BreathButton onClick={() => setOpen((v) => !v)}>
          <span>{open ? 'Minimize Preview' : 'Open Quote Modal'}</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="Schedule a 10-minute site walk"
          className="group relative mt-6 mx-auto max-w-lg overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 pb-10 shadow-[0_8px_24px_rgba(20,32,30,0.06)]"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#166F64]">No Lock-In Contracts</p>
              <h4 className="mt-1 text-lg font-semibold text-[#14201E]">
                Book Your On-Site Walk-Through
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close modal"
              className="rounded-lg p-1.5 text-[#526460] hover:bg-white hover:text-[#14201E] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {booked ? (
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-white p-4 text-sm font-medium text-[#166F64]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Walk-through request noted for {suburb}.</span>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <label htmlFor="m1-suburb" className="block text-xs font-medium text-[#14201E]">
                Select Melbourne Suburb
              </label>
              <select
                id="m1-suburb"
                value={suburb}
                onChange={(e) => setSuburb(e.target.value)}
                className="w-full rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5 text-sm text-[#14201E]"
              >
                {BRAND.suburbs.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setBooked(true)}
                className="w-full rounded-xl bg-[#166F64] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#125B52] transition-colors cursor-pointer"
              >
                Confirm 10-Min Discovery Slot
              </button>
            </div>
          )}

          <MicrofibreFoldCorner />
        </div>
      )}
    </section>
  );
}
