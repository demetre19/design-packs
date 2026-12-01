/* Artifact: 6:00 AM Keyholding & Alarm Log | Echo: Eucalyptus Droplet on timeline spine + Breath of Clearance on highlighted entry | Interactions: Clicking any pre-dawn timestamp reveals site check verification */
'use client';

import React, { useState } from 'react';
import { KeyRound, Sun } from 'lucide-react';
import { BreathButton, EucalyptusDroplet } from '../echo/EchoPrimitives';

const DAWN_ENTRIES = [
  {
    time: '05:45 AM',
    event: 'Keyholder Disarm & Lighting Check',
    detail: 'Police-checked dedicated cleaner arrives at 80 Market St with colour-coded caddy; alarm code verified.',
    alignment: 'left',
  },
  {
    time: '06:10 AM',
    event: 'Restrooms & Sanitary Quarantine',
    detail: 'Terracotta microfibre kit only; eucalyptus descaler applied, biodegradable liners replaced.',
    alignment: 'right',
  },
  {
    time: '06:45 AM',
    event: 'Kitchenettes & Timber Workstation Wipe',
    detail: 'Green pantry cloths and cobalt desk mist applied with low-moisture finish before computers wake.',
    alignment: 'left',
  },
  {
    time: '07:20 AM',
    event: 'Atrium Glass & Low-VOC Floor Buff',
    detail: 'Fingerprint check on main entry doors, boardroom glass, and reception welcome stone.',
    alignment: 'right',
  },
  {
    time: '07:45 AM',
    event: 'Tree Nation Log & Sunlit Lockup',
    detail: 'Alarm re-armed, 1 tree logged automatically to client ledger, workspace calm for 8:00 AM arrival.',
    alignment: 'left',
  },
] as const;

export function Content3() {
  const [selectedTime, setSelectedTime] = useState<string>(DAWN_ENTRIES[2].time);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: 6:00 AM Keyholding & Alarm Log | Echo: Eucalyptus Droplet along dawn timeline spine + Breath of Clearance on inspection trigger | Interactions: Selecting any timestamp focuses its pre-dawn protocol */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6ECEA] pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARTIFACT 03 · PRE-DAWN KEYHOLDER DISPATCH
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The 6:00 AM Keyholding &amp; Alarm Log
          </h2>
        </div>

        <BreathButton href="#walkthrough">
          <KeyRound className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
          <span>Review Keyholder Insurance</span>
        </BreathButton>
      </div>

      {/* Drawn vertical dawn spine with alternating left/right timestamp offsets */}
      <div className="relative mx-auto mt-10 max-w-4xl">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-3 w-px bg-[#DCE5E2] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-6">
          {DAWN_ENTRIES.map((entry) => {
            const active = entry.time === selectedTime;
            const isRight = entry.alignment === 'right';
            return (
              <div
                key={entry.time}
                className={`relative flex flex-col md:flex-row ${
                  isRight ? 'md:justify-end' : 'md:justify-start'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedTime(entry.time)}
                  className={`group relative ml-9 w-[calc(100%-2.25rem)] rounded-2xl border p-4 text-left transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#166F64] md:ml-0 md:w-[46%] ${
                    active
                      ? 'border-[#166F64] bg-[#F4F8F6]'
                      : 'border-[#E6ECEA] bg-white hover:border-[#166F64]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tabular-nums text-[#166F64]">
                      <EucalyptusDroplet active={active} />
                      <span>{entry.time}</span>
                    </span>
                    {entry.time === '07:45 AM' && (
                      <Sun className="h-3.5 w-3.5 text-[#166F64]" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-[#14201E]">
                    {entry.event}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#526460]">
                    {entry.detail}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
