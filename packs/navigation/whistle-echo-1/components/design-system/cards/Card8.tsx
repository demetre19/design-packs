/* Record type: Dense ISO Clinical Hygiene Data Slip (No Image) | Echo: Eucalyptus Droplet alongside clinical metrics | Hover: Droplet expands to horizontal meniscus on metric focus */
import React from 'react';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

export function Card8() {
  return (
    <article
      tabIndex={0}
      className="group max-w-md rounded-2xl border border-[#DCE5E2] bg-white p-5 transition-colors duration-[240ms] hover:border-[#166F64] focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: Dense ISO Clinical Hygiene Data Slip | Echo: Eucalyptus Droplet | Hover: Droplet settles to meniscus beside compliance reading */}
      <div className="flex items-center justify-between border-b border-[#E6ECEA] pb-3 text-[11px] font-semibold tracking-[0.04em] text-[#166F64]">
        <span>ISO MEDICAL ROOM SLIP</span>
        <span className="inline-flex items-center gap-1.5 text-[#14201E]">
          <EucalyptusDroplet active />
          VERIFIED
        </span>
      </div>

      <dl className="mt-3 divide-y divide-[#E6ECEA] text-xs">
        {[
          ['High-Touch Dwell', '120 sec botanical contact'],
          ['Cloth Zone', 'Amber ISO-4Z · Single-room pass'],
          ['Autoclave Surround', 'Streak-free steel wipe'],
          ['Bin Liners', '100% biodegradable clinical'],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-[#526460]">{k}</dt>
            <dd className="font-semibold tabular-nums text-[#14201E]">{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
