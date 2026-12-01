/* Artifact: Police-Check & Induction Passport | Echo: Canopy Arch on passport header + Microfibre Fold on credential tiles | Interactions: Hovering or clicking clearance tiles reveals induction verification date */
'use client';

import React, { useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { CanopyArchCrown, MicrofibreFoldCorner } from '../echo/EchoPrimitives';

const CREDENTIALS = [
  {
    code: 'NPC-VIC',
    title: 'National Police Check Cleared',
    issuer: 'Victoria Police Accredited Screening',
    detail: 'Mandatory prior to any building key, fob, or alarm code handover across Melbourne CBD and inner suburbs.',
  },
  {
    code: 'WWCC-E',
    title: 'Working With Children Check',
    issuer: 'Early Learning & School Clearances',
    detail: 'Active employee cards verified before any cleaner steps onto a kindergarten or childcare campus.',
  },
  {
    code: 'ISO-4Z',
    title: 'Colour-Coded & Clinical Induction',
    issuer: 'Led by Quality Lead Maya T.',
    detail: 'Hands-on testing of four-cloth isolation, high-touch dwell times, and medical surgery sterilisation boundaries.',
  },
  {
    code: 'EUC-SDS',
    title: '90% Eucalyptus Dilution Sign-Off',
    issuer: 'Truganina Operations Hub',
    detail: 'Every dedicated cleaner signs off on plant-based dosage and zero harsh synthetic mixing rules.',
  },
] as const;

export function Content8() {
  const [selected, setSelected] = useState<string>(CREDENTIALS[0].code);
  const current = CREDENTIALS.find((c) => c.code === selected) ?? CREDENTIALS[0];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Police-Check & Induction Passport | Echo: Canopy Arch crowning the vetted passport + Microfibre Fold on clearance tiles | Interactions: Clicking any clearance slip updates the inspector passport sleeve */}
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Left uneven ratio: Credential Passport Header + Active Verification */}
        <div className="group relative flex-[0.95] overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-6 md:p-8">
          <CanopyArchCrown />
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-[#166F64]">
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            <span>ARTIFACT 08 · VETTING RECORD</span>
          </div>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The Police-Check &amp; Induction Passport
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#526460]">
            Melbourne managers rate trust and consistent faces among their top three concerns.
            We pair one dedicated local cleaner to your site—never unvetted subcontractors.
          </p>

          <div className="mt-6 rounded-xl border border-[#DCE5E2] bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#166F64]">
              <span className="font-semibold tabular-nums">{current.code}</span>
              <span>Active Site Requirement</span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-[#14201E]">{current.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#526460]">{current.detail}</p>
            <p className="mt-3 text-[11px] font-medium text-[#14201E]">{current.issuer}</p>
          </div>
        </div>

        {/* Right uneven ratio: Stacked passport index rail */}
        <div className="flex flex-[1.25] flex-col justify-between gap-3">
          {CREDENTIALS.map((cred) => {
            const active = cred.code === selected;
            return (
              <button
                key={cred.code}
                type="button"
                onClick={() => setSelected(cred.code)}
                className={`group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border p-4 pr-12 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#166F64] bg-[#F4F8F6]'
                    : 'border-[#E6ECEA] bg-white hover:border-[#166F64]/45'
                }`}
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold tabular-nums text-[#166F64]">
                    {cred.code}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-[#14201E]">{cred.title}</p>
                  <p className="mt-0.5 truncate text-xs text-[#526460]">{cred.issuer}</p>
                </div>
                <MicrofibreFoldCorner />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
