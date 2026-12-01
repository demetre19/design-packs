/* Mechanism: Quick Desk Request Stamp (Wildcard 4) | Interaction: Tapping toggles site request priority to Ambassador Ivan with Microfibre Fold corner confirmation | Duration: 220ms */
'use client';

import React, { useState } from 'react';
import { CheckCircle2, StickyNote } from 'lucide-react';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Ui15() {
  const [flagged, setFlagged] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlagged((v) => !v)}
      className="group relative flex w-full max-w-sm items-center gap-3 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white px-5 py-4 pr-12 text-left transition-colors duration-[220ms] hover:border-[#166F64] cursor-pointer"
    >
      {/* Mechanism: Quick Desk Request Stamp | Interaction: Flags extra boardroom or glass note directly to Ivan | Duration: 220ms */}
      {flagged ? (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#166F64]" aria-hidden="true" />
      ) : (
        <StickyNote className="h-4 w-4 shrink-0 text-[#166F64]" aria-hidden="true" />
      )}
      <div>
        <p className="text-xs font-semibold text-[#14201E]">
          {flagged ? 'Sent to Ivan & Morning Cleaner' : 'Leave Morning Desk Request'}
        </p>
        <p className="text-[11px] text-[#526460]">
          {flagged ? 'Added to tomorrow’s 06:00 AM pass' : 'Extra glass wipe, supplies, or meeting reset'}
        </p>
      </div>
      <MicrofibreFoldCorner />
    </button>
  );
}
