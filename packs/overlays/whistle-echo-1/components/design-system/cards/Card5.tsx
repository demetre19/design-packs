/* Record type: Horizontal Suburb Dispatch Ticket | Echo: Breath of Clearance framing destination route | Hover: Corner clearance brackets part 4px outward */
import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { BreathButton } from '../echo/EchoPrimitives';

export function Card5() {
  return (
    <article className="flex w-full flex-col justify-between gap-5 rounded-2xl border border-[#DCE5E2] bg-white p-5 md:flex-row md:items-center md:px-7">
      {/* Record type: Horizontal Suburb Dispatch Ticket | Echo: Breath of Clearance | Hover: Action clearance brackets expand 4px */}
      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F0EC] text-[#166F64]">
          <MapPin className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[11px] font-medium tracking-[0.04em] text-[#166F64]">
            DISPATCH CORRIDOR · 06:15 AM
          </p>
          <h3 className="text-base font-semibold text-[#14201E]">
            South Melbourne → Melbourne CBD → Fitzroy
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <div className="text-xs text-[#526460]">
          <p>Assigned Lead</p>
          <p className="font-semibold text-[#14201E]">Ivan R. · Walk-Through Ready</p>
        </div>

        <BreathButton href="#dispatch">
          <span>Book Suburb Walk</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </div>
    </article>
  );
}
