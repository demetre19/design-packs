'use client';
/* Mechanism: Melbourne Suburb Route Verifier | Interaction: matching suburb pivots Checklist Notch 42deg and confirms dispatch | Duration: 180ms */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Ui15() {
  const [query, setQuery] = useState('Fitzroy');
  const match = WHISTLE_FACTS.suburbs.some((s) => s.toLowerCase() === query.trim().toLowerCase());

  return (
    <div className="w-full max-w-xs rounded-xl bg-white border border-[#166F64]/15 p-4">
      {/* Mechanism: Melbourne Suburb Route Verifier | Interaction: registration tick pivots when suburb matches | Duration: 180ms */}
      <label htmlFor="ui15-check" className="block text-xs font-semibold text-[#122623]">
        Check Suburb Route
      </label>
      <input
        id="ui15-check"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter suburb..."
        className="mt-1.5 w-full rounded-lg bg-[#F8FBFA] px-3 py-2 text-xs text-[#122623]"
      />
      <div className="mt-2.5 flex items-center gap-2 text-xs">
        <span
          aria-hidden="true"
          className="block h-2 w-1.5 border-b-2 border-r-2 border-[#166F64]"
          style={{
            transform: match ? 'rotate(42deg)' : 'rotate(0deg)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <span className={match ? 'font-semibold text-[#166F64]' : 'text-[#546E6A]'}>
          {match ? `${query.trim()} · Active Daily Route` : 'Call (03) 7003 2223 to verify'}
        </span>
      </div>
    </div>
  );
}
