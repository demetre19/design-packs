'use client';
/* Mechanism: Weekly Cadence Gauge | Interaction: sliding range adjusts weekly site visits and updates annual saplings planted | Duration: 180ms */
import {useState} from 'react';

export function Ui11() {
  const [visits, setVisits] = useState(3);

  return (
    <div className="w-full max-w-xs rounded-xl bg-white border border-[#166F64]/15 p-4">
      {/* Mechanism: Weekly Cadence Gauge | Interaction: range slider updates visits and saplings | Duration: 180ms */}
      <div className="flex items-center justify-between text-xs">
        <label htmlFor="ui11-range" className="font-semibold text-[#122623]">Weekly Visits</label>
        <span className="font-semibold text-[#166F64] tabular-nums">{visits}x / wk · {visits * 52} trees/yr</span>
      </div>
      <input
        id="ui11-range"
        type="range"
        min={1}
        max={7}
        value={visits}
        onChange={(e) => setVisits(Number(e.target.value))}
        className="mt-3 w-full accent-[#166F64] cursor-pointer"
      />
    </div>
  );
}
