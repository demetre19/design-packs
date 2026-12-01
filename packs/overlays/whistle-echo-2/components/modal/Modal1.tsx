/* Echo: Walkthrough modal trigger and confirm action carry the 2px #166F64 lateral squeegee blade pass. */
'use client';

import { useState } from 'react';
import { Calendar, Check, X } from 'lucide-react';

export function Modal1() {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      {/* Echo: Walkthrough modal trigger and confirm action carry the 2px #166F64 lateral squeegee blade pass. */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Walkthrough Scheduler
        </p>
        <h3 className="mt-1.5 text-lg font-semibold text-[#132A26]">
          24-Hour Melbourne Quote Modal
        </h3>
        <p className="mt-1 text-sm text-[#4B6762]">
          Opens an accessible scheduling sheet for a 10-minute discovery call and site visit.
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          setConfirmed(false);
          setOpen(true);
        }}
        className="group relative overflow-hidden rounded-xl bg-[#166F64] px-5 py-3 text-sm font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#0F524A] border-r-2 border-[#A7D8D1] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        <span className="relative z-10 inline-flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>Open Walkthrough Dialog</span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal1-title"
          className="fixed inset-0 z-50 bg-[#132A26]/30 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-[#D9E6E3] p-7 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
                  Step 02 · Discovery Call
                </p>
                <h4 id="modal1-title" className="mt-1 text-xl font-semibold text-[#132A26]">
                  Schedule your 10-minute site call
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
                className="p-1.5 rounded-lg text-[#4B6762] hover:bg-[#F6F9F8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmed ? (
              <div className="mt-6 rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] p-4 flex items-center gap-2.5 text-sm font-medium text-[#166F64]">
                <Check className="w-4 h-4" />
                <span>Request confirmed. Our Melbourne team will call within 2 hours.</span>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <p className="text-sm text-[#4B6762] leading-relaxed">
                  Confirm your preferred weekday window and receive an itemised, no-lock-in quote
                  within 24 hours of walkthrough.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="group relative overflow-hidden w-full rounded-xl bg-[#166F64] py-3 text-sm font-medium text-white cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#0F524A] border-r-2 border-[#A7D8D1] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <span className="relative z-10">Confirm Discovery Window</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
