/* Mechanism: Squeegee-Drawn Input Field | Interaction: Focus sweeps a 2px #166F64 bottom blade across the field width | Duration: 240ms */
'use client';

import { useState } from 'react';

export function Ui5() {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <div className="max-w-xs">
      {/* Mechanism: Squeegee-Drawn Input Field | Interaction: Focus sweeps a 2px #166F64 bottom blade across the field width | Duration: 240ms */}
      <label htmlFor="ui5-suburb" className="block text-xs font-semibold text-[#132A26] mb-1.5">
        Melbourne Suburb
      </label>
      <div className="relative overflow-hidden rounded-xl bg-white border border-[#D9E6E3]">
        <input
          id="ui5-suburb"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="e.g. Fitzroy North"
          className="w-full bg-transparent px-4 py-3 text-sm text-[#132A26] placeholder:text-[#8AA39D] focus:outline-none"
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-[#166F64] transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            focused ? 'translate-x-0' : '-translate-x-full'
          }`}
        />
      </div>
    </div>
  );
}
