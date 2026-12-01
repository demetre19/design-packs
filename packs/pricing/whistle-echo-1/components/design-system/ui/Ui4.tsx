/* Mechanism: Eucalyptus Meniscus Focus Field | Interaction: Focus expands a smooth eucalyptus surface line across the bottom border and reveals suburb readiness status | Duration: 240ms */
'use client';

import React, { useState } from 'react';
import { BRAND } from '@/lib/whistle-brand';

export function Ui4() {
  const [suburb, setSuburb] = useState('');
  const covered = BRAND.suburbs.some(
    (s) => suburb.trim().length > 2 && s.toLowerCase().includes(suburb.trim().toLowerCase())
  );

  return (
    <div className="max-w-md rounded-2xl border border-[#DCE5E2] bg-white p-5">
      {/* Mechanism: Eucalyptus Meniscus Focus Field | Interaction: Focus stretches bottom eucalyptus meniscus from centre | Duration: 240ms */}
      <label htmlFor="ui4-suburb" className="block text-xs font-semibold text-[#14201E]">
        Melbourne Suburb Coverage Check
      </label>
      <div className="group relative mt-2">
        <input
          id="ui4-suburb"
          type="text"
          value={suburb}
          onChange={(e) => setSuburb(e.target.value)}
          placeholder="Type e.g. Fitzroy, Richmond, Hawthorn..."
          className="w-full rounded-t-xl border-b border-[#DCE5E2] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#14201E] transition-colors duration-[240ms] focus:bg-white focus:outline-none"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-center scale-x-0 bg-[#166F64] transition-transform duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-focus-within:scale-x-100"
        />
      </div>
      <p className="mt-2 text-xs text-[#526460]">
        {suburb.trim().length === 0
          ? 'Covers Melbourne CBD and 12+ inner-metro suburbs.'
          : covered
          ? 'Covered by morning route dispatch · 24h site walk available.'
          : 'Outer Melbourne scope — call (03) 7003 2223 for team routing.'}
      </p>
    </div>
  );
}
