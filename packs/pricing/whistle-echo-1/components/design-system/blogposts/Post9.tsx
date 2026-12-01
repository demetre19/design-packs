/* Artifact: Commercial End-of-Lease Inspection Field Report | Echo: Breath of Clearance on handover CTA + Eucalyptus Droplet on inspection zones | Interactions: Clicking any inspection finding marks it cleared on the handover ledger */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LONGFORM_PARAGRAPHS } from '@/lib/editorial-data';
import { BreathButton, EucalyptusDroplet } from '../echo/EchoPrimitives';

const INSPECTION_ZONES = [
  'Window Tracks & Atrium Channels',
  'Kitchenette Rangehood & Seals',
  'Steam-Extracted Carpet Corridors',
  'Skirting & Partition Glass Buff',
] as const;

export function Post9() {
  const [verified, setVerified] = useState<string[]>([INSPECTION_ZONES[0], INSPECTION_ZONES[2]]);

  const toggle = (z: string) =>
    setVerified((prev) => (prev.includes(z) ? prev.filter((i) => i !== z) : [...prev, z]));

  return (
    <article className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Commercial End-of-Lease Inspection Report | Echo: Breath of Clearance + Eucalyptus Droplet | Interactions: Clicking handover items updates verified sign-off tally */}
      <header className="flex flex-col justify-between gap-5 border-b border-[#E6ECEA] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            FIELD REPORT · WCA-ED-033 · COLLINGWOOD &amp; CBD
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl">
            End-of-Lease Commercial Handover: What Property Managers Inspect First
          </h2>
          <p className="mt-2 text-xs text-[#526460]">
            By Ivan R. · 18 Aug 2024 · {verified.length}/{INSPECTION_ZONES.length} key points signed
          </p>
        </div>

        <BreathButton href="#end-of-lease">
          <span>Book Exit Inspection</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        {INSPECTION_ZONES.map((zone) => {
          const active = verified.includes(zone);
          return (
            <button
              key={zone}
              type="button"
              onClick={() => toggle(zone)}
              className={`group inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors ${
                active
                  ? 'border-[#166F64] bg-[#F4F8F6] text-[#14201E]'
                  : 'border-[#DCE5E2] bg-white text-[#526460]'
              }`}
            >
              <EucalyptusDroplet active={active} />
              <span>{zone}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-7 space-y-4 text-sm leading-[1.78] text-[#526460]">
        {LONGFORM_PARAGRAPHS.clientCare.map((para, i) => (
          <p key={i}>
            <span className="mr-2 font-semibold tabular-nums text-[#166F64]">
              0{i + 1}.
            </span>
            {para}
          </p>
        ))}
      </div>

      <footer className="mt-8 flex flex-wrap justify-between gap-3 border-t border-[#E6ECEA] pt-5 text-xs text-[#526460]">
        <span>Back to Archive: Client Care Technical Bulletins</span>
        <span className="font-semibold text-[#166F64]">Zero call-out surprises · 24h quote</span>
      </footer>
    </article>
  );
}
