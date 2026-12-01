/* Echo: Canopy Arch crowning the booking intake card, Microfibre Fold on submit footer */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CanopyArchCrown, MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Form3() {
  const [notes, setNotes] = useState('');
  const [frequency, setFrequency] = useState('Twice weekly');
  const [done, setDone] = useState(false);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Canopy Arch on intake frame, Microfibre Fold on confirmation action tile */}
      <div
        tabIndex={0}
        className="group relative mx-auto max-w-xl overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-8 focus-visible:outline-2 focus-visible:outline-[#166F64]"
      >
        <CanopyArchCrown />
        <p className="text-xs font-medium text-[#166F64]">Site Walk-Through Brief</p>
        <h2 className="mt-1.5 text-xl font-semibold text-[#14201E]">
          Book an on-site appointment in Melbourne.
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="mt-5 space-y-4"
        >
          <div>
            <label htmlFor="f3-freq" className="block text-xs font-medium text-[#14201E]">
              Preferred Frequency
            </label>
            <select
              id="f3-freq"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5 text-sm text-[#14201E] focus:border-[#166F64] focus:outline-none"
            >
              <option>Daily (Mon–Fri)</option>
              <option>Twice weekly</option>
              <option>Weekly</option>
              <option>Once-off specialist clean</option>
            </select>
          </div>

          <div>
            <label htmlFor="f3-notes" className="block text-xs font-medium text-[#14201E]">
              Workspace Notes (sqm, rooms, glass)
            </label>
            <textarea
              id="f3-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. 220 sqm Fitzroy architecture studio, 2 kitchens, boardroom glass..."
              className="mt-1.5 w-full rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5 text-sm text-[#14201E] focus:border-[#166F64] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="group relative flex w-full items-center justify-between overflow-hidden rounded-xl border border-[#DCE5E2] bg-white px-4 py-3.5 pr-12 text-left text-sm font-medium text-[#14201E] hover:border-[#166F64]/45 transition-colors cursor-pointer"
          >
            <span>
              {done
                ? `Site walk requested (${frequency})`
                : 'Send Walk-Through Request'}
            </span>
            <MicrofibreFoldCorner icon={<ArrowUpRight className="h-3.5 w-3.5" />} />
          </button>
        </form>
      </div>
    </section>
  );
}
