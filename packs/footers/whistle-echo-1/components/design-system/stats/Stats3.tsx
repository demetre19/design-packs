/* Echo: Eucalyptus Droplet inline beside client-survey problem breakdown figures */
import React from 'react';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

const FINDINGS = [
  { pct: '30%', issue: 'Say communication with past cleaners could be better' },
  { pct: '25%', issue: 'Are concerned about reliability and staff trust' },
  { pct: '20%', issue: 'Wish for a more proactive maintenance approach' },
] as const;

export function Stats3() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Eucalyptus Droplet anchoring each workplace diagnostic metric */}
      <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
        What Melbourne Office Managers Told Us
      </p>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        {FINDINGS.map((item) => (
          <div
            key={item.pct}
            tabIndex={0}
            className="group rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-6 transition-colors hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl font-semibold tabular-nums tracking-[-0.03em] text-[#166F64]">
                {item.pct}
              </span>
              <EucalyptusDroplet active />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#526460]">{item.issue}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
