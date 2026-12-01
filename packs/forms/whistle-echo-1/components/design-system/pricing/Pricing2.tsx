/* Echo: Eucalyptus Droplet on visit cadence toggle, Microfibre Sweep on scope breakdown rows */
'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  EucalyptusDroplet,
  SweepSheenOverlay,
  SweepTab,
} from '../echo/EchoPrimitives';

const CADENCES = [
  { id: 'weekly', label: 'Weekly Visit', rate: '$175', trees: '52 trees / yr' },
  { id: 'twice', label: 'Twice Weekly', rate: '$160', trees: '104 trees / yr' },
  { id: 'daily', label: '5 Days / Week', rate: '$145', trees: '260 trees / yr' },
] as const;

export function Pricing2() {
  const [cadenceId, setCadenceId] = useState<'weekly' | 'twice' | 'daily'>('twice');
  const active = CADENCES.find((c) => c.id === cadenceId) ?? CADENCES[1];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Eucalyptus Droplet on cadence selector tabs, Microfibre Sweep on included scope items */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E6ECEA] pb-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Melbourne Office Estimator
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Choose a cadence that fits your studio rhythm.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Cleaning cadence"
          className="inline-flex flex-wrap gap-1 rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] p-1"
        >
          {CADENCES.map((item) => {
            const selected = item.id === cadenceId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setCadenceId(item.id)}
                className={`group inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selected ? 'bg-white text-[#14201E] shadow-xs' : 'text-[#526460] hover:text-[#14201E]'
                }`}
              >
                <EucalyptusDroplet active={selected} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-6 lg:col-span-5">
          <p className="text-xs font-medium text-[#166F64]">{active.label}</p>
          <p className="mt-2 text-4xl font-semibold tabular-nums tracking-[-0.03em] text-[#14201E]">
            {active.rate}
            <span className="ml-2 text-sm font-normal text-[#526460]">/ visit guide</span>
          </p>
          <p className="mt-3 text-sm text-[#526460]">
            Includes {active.trees} planted through Tree Nation and zero lock-in commitment.
          </p>
          <a
            href="#walkthrough"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[#166F64] px-5 py-3 text-sm font-medium text-white hover:bg-[#125B52] transition-colors"
          >
            Confirm Exact Quote in 24h
          </a>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {[
            'Dedicated police-checked cleaner assigned to your building',
            '90% eucalyptus oil disinfectants & biodegradable bin liners',
            'Proactive 90-day check-in with Client Wellbeing Ambassador Ivan',
          ].map((line) => (
            <div
              key={line}
              tabIndex={0}
              className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-[#E6ECEA] bg-white px-4 py-3.5 focus-visible:outline-2 focus-visible:outline-[#166F64]"
            >
              <SweepSheenOverlay />
              <SweepTab />
              <Check className="relative z-10 h-4 w-4 shrink-0 text-[#166F64]" aria-hidden="true" />
              <span className="relative z-10 text-sm text-[#14201E]">{line}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
