/* Mechanism: Key-Hold Breath Mark Seal | Interaction: 06 The Breath Mark — toggling rotates the open twin #166F64 arcs 45deg around the custody key glyph | Duration: 280ms */
'use client';

import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Ui15() {
  const [armed, setArmed] = useState(true);

  return (
    <button
      type="button"
      onClick={() => setArmed((v) => !v)}
      aria-pressed={armed}
      className={`group inline-flex items-center gap-3 rounded-2xl border border-[#D9E6E3] px-4 py-2.5 text-xs font-semibold text-[#132A26] cursor-pointer transition-colors duration-[220ms] ${
        armed ? 'bg-[#E9F3F1]' : 'bg-[#F6F9F8]'
      }`}
    >
      {/* Mechanism: Key-Hold Breath Mark Seal | Interaction: 06 The Breath Mark — toggling rotates the open twin #166F64 arcs 45deg around the custody key glyph | Duration: 280ms */}
      <BreathMark active={armed}>
        <KeyRound className="w-3.5 h-3.5 text-[#166F64]" />
      </BreathMark>
      <span>{armed ? 'Alarm Armed · Key Tag Secured' : 'Key Checked Out for Clean'}</span>
    </button>
  );
}
