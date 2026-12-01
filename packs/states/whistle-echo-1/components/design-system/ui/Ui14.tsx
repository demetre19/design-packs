/* Mechanism: Visit-to-Tree Nation Verification Stamp (Wildcard 3) | Interaction: Logging a completed visit increments live Tree Nation sapling count under expanding Canopy Arch | Duration: 230ms */
'use client';

import React, { useState } from 'react';
import { Trees } from 'lucide-react';
import { CanopyArchCrown } from '../echo/EchoPrimitives';

export function Ui14() {
  const [trees, setTrees] = useState(18200);

  return (
    <button
      type="button"
      onClick={() => setTrees((t) => t + 1)}
      className="group relative flex w-full max-w-sm items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] px-5 py-4 text-left transition-colors duration-[230ms] hover:border-[#166F64] cursor-pointer"
    >
      {/* Mechanism: Visit-to-Tree Nation Stamp | Interaction: Click logs one completed clean and increments sapling ledger under Canopy Arch | Duration: 230ms */}
      <CanopyArchCrown />
      <div className="flex items-center gap-3">
        <Trees className="h-5 w-5 text-[#166F64]" aria-hidden="true" />
        <div>
          <p className="text-xs font-semibold text-[#14201E]">
            Log Morning Clean Visit
          </p>
          <p className="text-[11px] text-[#526460]">1 visit = 1 tree planted</p>
        </div>
      </div>
      <span className="text-lg font-semibold tabular-nums text-[#166F64]">
        {trees.toLocaleString('en-AU')}
      </span>
    </button>
  );
}
