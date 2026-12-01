/* Artifact: Technical SDS & Dilution Monograph with Interactive Footnotes | Echo: Eucalyptus Droplet marking inline citation pins | Interactions: Clicking any numbered footnote highlights its technical SDS note in the left margin rail */
'use client';

import React, { useState } from 'react';
import { LONGFORM_PARAGRAPHS } from '@/lib/editorial-data';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

const FOOTNOTES = [
  {
    num: '1',
    ref: 'ISO 14001 Bio-Degradability',
    text: 'Cold-diluted Tasmanian eucalyptus blends break down cleanly within 14 days without persistent quaternary surfactants.',
  },
  {
    num: '2',
    ref: '75°C Thermal Cloth Quarantine',
    text: 'Truganina laundry hubs separate Amber clinical cloths from Cobalt desk cloths across isolated drum cycles.',
  },
  {
    num: '3',
    ref: '120-Second Botanical Dwell',
    text: 'High-touch switches, clinical cabinetry pulls, and reception counters retain calm wet contact for two full minutes.',
  },
] as const;

export function Post2() {
  const [activeNote, setActiveNote] = useState('1');
  const noteObj = FOOTNOTES.find((f) => f.num === activeNote) ?? FOOTNOTES[0];

  return (
    <article className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: Technical SDS & Dilution Monograph | Echo: Eucalyptus Droplet footnote pins | Interactions: Selecting footnote numbers previews technical tolerance in margin rail */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* Left technical marginalia column */}
        <aside className="shrink-0 space-y-4 border-b border-[#DCE5E2] pb-6 lg:w-72 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[#166F64]">
            SPEC REF · WCA-ED-042
          </p>
          <p className="text-xs text-[#526460]">
            Maya T. · Medical &amp; Childcare Quality Lead · 14 Nov 2026
          </p>

          <div className="rounded-2xl border border-[#166F64]/35 bg-white p-4">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#166F64]">
              <EucalyptusDroplet active />
              <span>Footnote [{noteObj.num}] · {noteObj.ref}</span>
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#526460]">{noteObj.text}</p>
          </div>

          <div className="flex gap-2">
            {FOOTNOTES.map((f) => (
              <button
                key={f.num}
                type="button"
                onClick={() => setActiveNote(f.num)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums cursor-pointer ${
                  f.num === activeNote
                    ? 'border-[#166F64] bg-[#166F64] text-white'
                    : 'border-[#DCE5E2] bg-white text-[#526460]'
                }`}
              >
                Note {f.num}
              </button>
            ))}
          </div>
        </aside>

        {/* Right technical monograph prose */}
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl">
            Why Colour-Coded Microfibre Prevents Cross-Contamination in Fitzroy Clinics
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-[1.75] text-[#526460]">
            <p>
              {LONGFORM_PARAGRAPHS.medicalProtocol[0]}{' '}
              <button
                type="button"
                onClick={() => setActiveNote('1')}
                className="font-semibold text-[#166F64] underline cursor-pointer"
              >
                [1]
              </button>
            </p>
            <p>
              {LONGFORM_PARAGRAPHS.medicalProtocol[1]}{' '}
              <button
                type="button"
                onClick={() => setActiveNote('2')}
                className="font-semibold text-[#166F64] underline cursor-pointer"
              >
                [2]
              </button>
            </p>
            <p>
              {LONGFORM_PARAGRAPHS.medicalProtocol[2]}{' '}
              <button
                type="button"
                onClick={() => setActiveNote('3')}
                className="font-semibold text-[#166F64] underline cursor-pointer"
              >
                [3]
              </button>
            </p>
            <p>{LONGFORM_PARAGRAPHS.medicalProtocol[3]}</p>
            <p>{LONGFORM_PARAGRAPHS.medicalProtocol[4]}</p>
          </div>

          <footer className="mt-8 flex flex-wrap justify-between gap-3 border-t border-[#DCE5E2] pt-5 text-xs text-[#526460]">
            <span>Related: Childcare Mat &amp; Toy Protocol · Early Learning Series</span>
            <a href="#sds-pdf" className="font-semibold text-[#166F64] hover:underline">
              Inspect 4-Cloth Laundering Chart →
            </a>
          </footer>
        </div>
      </div>
    </article>
  );
}
