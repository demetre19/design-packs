/* Record type: Client Wellbeing Ambassador Memo Card | Echo: Microfibre Fold on bottom-right corner | Hover: Hidden 90-day walkthrough confirmation flap slides into view */
import React from 'react';
import { MessageSquareHeart } from 'lucide-react';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Card14() {
  return (
    <article
      tabIndex={0}
      className="group relative max-w-md overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 pb-9 focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: Client Wellbeing Ambassador Memo Card | Echo: Microfibre Fold | Hover: Corner fold turns solid teal as Ambassador Ivan direct check-in details reveal */}
      <div className="flex items-center gap-2 text-xs font-semibold text-[#166F64]">
        <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
        <span>CLIENT WELLBEING CHECK-IN</span>
      </div>

      <blockquote className="mt-3 text-sm leading-relaxed text-[#14201E]">
        &ldquo;Ivan is diligent and a great point of contact. After two years together,
        standards remain consistently high.&rdquo;
      </blockquote>

      <p className="mt-3 text-xs font-medium text-[#526460]">
        Catherine J. · Cambridge University Press
      </p>

      {/* Hover-revealed secondary layer */}
      <div className="mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-16 group-hover:opacity-100 group-focus-visible:max-h-16 group-focus-visible:opacity-100">
        <p className="border-t border-[#E6ECEA] pt-2.5 text-[11px] font-medium text-[#166F64]">
          Next scheduled proactive walk-through: Quarterly Day 90 · Direct line (03) 8007 3133
        </p>
      </div>

      <MicrofibreFoldCorner />
    </article>
  );
}
