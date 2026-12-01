/* Echo: Eucalyptus Droplet on centred category selector tabs, Whistle Curve on primary quote callout */
'use client';

import React, { useState } from 'react';
import { PhoneCall } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { EucalyptusDroplet, WhistleCurveMark } from '../echo/EchoPrimitives';

const SCOPES = [
  { id: 'office', label: 'Office Studios', note: 'Daily & weekly care with dedicated cleaners' },
  { id: 'medical', label: 'Medical Clinics', note: 'ISO-compliant sanitisation & colour-coded zones' },
  { id: 'childcare', label: 'Childcare', note: '90% eucalyptus oil, child-safe formulations' },
] as const;

export function Hero5() {
  const [activeScope, setActiveScope] = useState<'office' | 'medical' | 'childcare'>('office');
  const current = SCOPES.find((s) => s.id === activeScope) ?? SCOPES[0];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white px-6 py-16 text-center md:px-12 md:py-24">
      {/* Echo: Eucalyptus Droplet on active scope tabs, Whistle Curve on centred phone CTA */}
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          Melbourne CBD · South Melbourne · Inner Suburbs
        </p>

        <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#14201E] text-balance">
          A cleaner workplace starts with a ten-minute conversation.
        </h2>

        <div
          role="tablist"
          aria-label="Choose facility type"
          className="mx-auto mt-7 inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] p-1"
        >
          {SCOPES.map((scope) => {
            const selected = scope.id === activeScope;
            return (
              <button
                key={scope.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveScope(scope.id)}
                className={`group inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selected
                    ? 'bg-white text-[#14201E] shadow-[0_1px_2px_rgba(20,32,30,0.06)]'
                    : 'text-[#526460] hover:text-[#14201E]'
                }`}
              >
                <EucalyptusDroplet active={selected} />
                <span>{scope.label}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-[#526460]">{current.note}</p>

        <div className="mt-8 flex justify-center">
          <a
            href={`tel:${BRAND.phones[0].replace(/[^0-9]/g, '')}`}
            className="group inline-flex items-center gap-3 rounded-xl border border-[#166F64]/25 bg-[#F4F8F6] px-6 py-3.5 text-sm font-medium text-[#14201E] transition-colors duration-[240ms] hover:border-[#166F64] hover:text-[#166F64] focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <PhoneCall className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            <span>Call {BRAND.phones[0]}</span>
            <WhistleCurveMark />
          </a>
        </div>
      </div>
    </section>
  );
}
