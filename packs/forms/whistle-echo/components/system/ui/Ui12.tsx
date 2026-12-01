'use client';
/* Mechanism: Squeegee Clarity Pass | Interaction: lateral sweep translates cleanly across progress rail to signify quote readiness | Duration: 220ms */
import {useState} from 'react';

export function Ui12() {
  const [stage, setStage] = useState(2);

  return (
    <div className="w-full max-w-sm rounded-xl bg-white border border-[#166F64]/15 p-4">
      {/* Mechanism: Squeegee Clarity Pass | Interaction: lateral wipe indicates inspection completion | Duration: 220ms */}
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-[#122623]">Quote Readiness</span>
        <button
          type="button"
          onClick={() => setStage((s) => (s >= 4 ? 1 : s + 1))}
          className="text-[#166F64] cursor-pointer tabular-nums"
        >
          Step {stage} / 4 (Advance)
        </button>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E6F1EE]">
        <div
          className="h-full w-full origin-left bg-[#166F64]"
          style={{
            transform: `scaleX(${stage / 4})`,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>
    </div>
  );
}
