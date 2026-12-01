/* Echo: Canopy Arch crowning the eco-audit summary modal, Whistle Curve on confirmation call CTA */
'use client';

import React, { useState } from 'react';
import { PhoneCall, Sprout, X } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { CanopyArchCrown, WhistleCurveMark } from '../echo/EchoPrimitives';

export function Modal2() {
  const [visible, setVisible] = useState(true);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Canopy Arch on Tree Nation modal sheet, Whistle Curve on direct phone button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-semibold text-[#14201E]">
          Eco-Impact & Product Safety Sheet
        </p>
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="rounded-xl border border-[#DCE5E2] bg-white px-4 py-2 text-xs font-medium text-[#166F64] hover:border-[#166F64]/45 cursor-pointer"
        >
          {visible ? 'Hide Eco Sheet' : 'View Eco Sheet'}
        </button>
      </div>

      {visible && (
        <div
          role="dialog"
          aria-label="Eucalyptus and Tree Nation impact sheet"
          tabIndex={0}
          className="group relative mt-6 mx-auto max-w-lg overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 shadow-[0_8px_24px_rgba(20,32,30,0.06)] focus-visible:outline-2 focus-visible:outline-[#166F64]"
        >
          <CanopyArchCrown />
          <div className="flex items-start justify-between gap-4 pt-1">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#166F64]">
              <Sprout className="h-4 w-4" aria-hidden="true" />
              <span>90% Eucalyptus + Biodegradable Bags</span>
            </div>
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Close eco impact sheet"
              className="rounded-lg p-1 text-[#526460] hover:text-[#14201E] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h4 className="mt-3 text-lg font-semibold text-[#14201E]">
            18,200+ Trees Planted Across 11 Countries
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#526460]">
            Every cleaning visit contributes to 12.95 hectares of reforested land with
            zero synthetic residue left on desks or childcare play mats.
          </p>

          <div className="mt-5">
            <a
              href={`tel:${BRAND.phones[1].replace(/[^0-9]/g, '')}`}
              className="group/btn inline-flex items-center gap-2.5 rounded-xl bg-[#166F64] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#125B52] transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Discuss Eco Scope · {BRAND.phones[1]}</span>
              <WhistleCurveMark />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
