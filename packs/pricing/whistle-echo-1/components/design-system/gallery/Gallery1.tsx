/* Echo: Microfibre Fold tucked cleanly into architectural space gallery cards */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

const SPACES = [
  { title: 'South Melbourne Design Studio', scope: 'Daily office & atrium glass', metric: '420 sqm' },
  { title: 'Fitzroy Medical Practice', scope: 'ISO-compliant clinical rooms', metric: '8 suites' },
  { title: 'Richmond Early Learning', scope: 'Eucalyptus & child-safe floors', metric: '6 rooms' },
] as const;

export function Gallery1() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Microfibre Fold tucked into bottom-right of each workplace gallery plate */}
      <div>
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          Cleaned Before 8:00 AM
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
          Melbourne workspaces cared for every morning.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {SPACES.map((space, idx) => (
          <a
            key={space.title}
            href="#space"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-4 pb-10 transition-colors hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <div>
              <svg
                aria-hidden="true"
                viewBox="0 0 280 150"
                className="w-full rounded-xl border border-[#DCE5E2] bg-white"
              >
                <rect width="280" height="150" fill="#FFFFFF" />
                <rect x="18" y="20" width="110" height="110" rx="6" fill="#EEF4F1" />
                <rect x="140" y="20" width="122" height="52" rx="6" fill="#F4F8F6" />
                <rect x="140" y="82" width="122" height="48" rx="6" fill="#E6F0EC" />
                <circle
                  cx={65 + idx * 40}
                  cy="75"
                  r="18"
                  fill="#166F64"
                  fillOpacity="0.18"
                />
              </svg>

              <div className="mt-4 flex items-baseline justify-between gap-2 px-1">
                <h3 className="text-sm font-semibold text-[#14201E]">{space.title}</h3>
                <span className="text-xs font-medium tabular-nums text-[#166F64]">
                  {space.metric}
                </span>
              </div>
              <p className="mt-1 px-1 text-xs text-[#526460]">{space.scope}</p>
            </div>

            <MicrofibreFoldCorner icon={<ArrowUpRight className="h-3.5 w-3.5" />} />
          </a>
        ))}
      </div>
    </section>
  );
}
