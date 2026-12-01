/* Record type: Inverted Cleaner Key-Tag Record | Echo: 06 The Breath Mark — twin open #A7D8D1 arcs rotate around key custody glyph on dark #132A26 ground | Hover: Rotates open arcs 45deg and reveals custodian note. */
'use client';

import { KeyRound } from 'lucide-react';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Card9() {
  return (
    <article className="group rounded-2xl bg-[#132A26] text-white p-6 max-w-sm">
      {/* Record type: Inverted Cleaner Key-Tag Record | Echo: 06 The Breath Mark — twin open #A7D8D1 arcs rotate around key custody glyph on dark #132A26 ground | Hover: Rotates open arcs 45deg and reveals custodian note. */}
      <div className="flex items-center justify-between">
        <BreathMark tone="dark">
          <KeyRound className="w-3.5 h-3.5 text-[#A7D8D1]" />
        </BreathMark>
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A7D8D1] tabular-nums">
          Tag #WCA-305
        </span>
      </div>
      <h3 className="mt-4 text-base font-semibold">Southbank Suite Key Custody</h3>
      <div className="mt-2 overflow-hidden">
        <p className="text-xs text-[#C8E4DF] -translate-x-full group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
          Anonymous brass tag · Alarm armed 07:45 AM
        </p>
      </div>
    </article>
  );
}
