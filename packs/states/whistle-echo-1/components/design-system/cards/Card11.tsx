/* Record type: Inverted Pre-Dawn Security & Alarm Verification Card | Echo: Whistle Curve glowing along night-shift footer | Hover: Breeze curve glides forward across dark ink surface */
import React from 'react';
import { Lock } from 'lucide-react';
import { WhistleCurveMark } from '../echo/EchoPrimitives';

export function Card11() {
  return (
    <article
      tabIndex={0}
      className="group max-w-xs rounded-2xl border border-[#243633] bg-[#14201E] p-6 text-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: Inverted Pre-Dawn Security Verification Card | Echo: Whistle Curve | Hover: Harmonic breeze wave glides forward */}
      <div className="flex items-center justify-between text-xs text-[#88D4C8]">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          07:45 AM LOCKUP
        </span>
        <span className="tabular-nums text-[#9EB5AF]">CODE OK</span>
      </div>

      <h3 className="mt-4 text-lg font-semibold">
        Alarm Re-Armed &amp; Key Secured
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-[#B9CAC5]">
        Every Melbourne CBD office and South Melbourne studio is double-checked for deadbolts
        and window latches prior to morning opening.
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-[#88D4C8]">
        <span>$20M Public Liability</span>
        <WhistleCurveMark />
      </div>
    </article>
  );
}
