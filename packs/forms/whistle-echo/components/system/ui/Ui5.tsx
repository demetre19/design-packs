'use client';
/* Mechanism: Inspector Registration Tick | Interaction: label tick pivots 42deg on focus while baseline underline shifts right | Duration: 180ms */
import {useState} from 'react';

export function Ui5() {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');

  return (
    <div className="w-full max-w-xs">
      {/* Mechanism: Inspector Registration Tick | Interaction: registration mark pivots on input focus | Duration: 180ms */}
      <label htmlFor="ui5-suburb" className="flex items-center gap-2 text-xs font-semibold text-[#122623]">
        <span
          aria-hidden="true"
          className="block h-2 w-1.5 border-b-2 border-r-2 border-[#166F64]"
          style={{
            transform: focused || value.length > 0 ? 'rotate(42deg)' : 'rotate(0deg)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <span>Melbourne Suburb</span>
      </label>
      <input
        id="ui5-suburb"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="e.g. Southbank VIC"
        className="mt-1.5 w-full rounded-xl bg-white border border-[#166F64]/20 px-3.5 py-2.5 text-sm text-[#122623] focus:outline-none focus:border-[#166F64]"
      />
    </div>
  );
}
