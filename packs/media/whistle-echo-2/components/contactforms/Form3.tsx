/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth fold lifts cleanly when specialist items are selected. */
'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Form3() {
  const addons = ['End-of-Lease Bond Clean', 'Carpet Steam Extraction', 'Interior & Exterior Glazing'];
  const [selected, setSelected] = useState<string[]>([addons[0]]);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const toggleAddon = (name: string) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10 max-w-2xl">
      {/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 cloth fold lifts cleanly when specialist items are selected. */}
      <h2 className="text-xl font-semibold text-[#132A26]">
        Specialist clean checklist enquiry
      </h2>
      <p className="mt-1.5 text-sm text-[#4B6762]">
        Select one or more single-visit Melbourne services for a combined quote.
      </p>

      <div className="mt-5 space-y-2.5">
        {addons.map((addon) => {
          const checked = selected.includes(addon);
          return (
            <button
              key={addon}
              type="button"
              onClick={() => toggleAddon(addon)}
              aria-pressed={checked}
              className={`group relative overflow-hidden w-full rounded-2xl border border-[#E1ECE9] pl-4 pr-10 py-3.5 flex items-center justify-between text-sm text-[#132A26] cursor-pointer transition-colors duration-[220ms] ${
                checked ? 'bg-[#E9F3F1]' : 'bg-[#F6F9F8]'
              }`}
            >
              <span className="font-medium">{addon}</span>
              <span className="text-xs font-semibold text-[#166F64]">
                {checked ? 'Included' : 'Add'}
              </span>
              <MicrofibreFold active={checked} />
            </button>
          );
        })}
      </div>

      {sent ? (
        <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#166F64]">
          <Check className="w-4 h-4" />
          <span>Checklist quote sent to {email}.</span>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes('@') && selected.length > 0) setSent(true);
          }}
          className="mt-5 flex flex-col sm:flex-row gap-3"
        >
          <label htmlFor="form3-email" className="sr-only">
            Email address
          </label>
          <input
            id="form3-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@melbourne.com.au"
            className="flex-1 rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-3 text-sm text-[#132A26] focus:outline-none focus:border-[#166F64]"
          />
          <button
            type="submit"
            className="group relative overflow-hidden rounded-2xl bg-[#166F64] pl-5 pr-9 py-3 text-sm font-medium text-white cursor-pointer whitespace-nowrap"
          >
            <span>Send Scope ({selected.length})</span>
            <MicrofibreFold tone="dark" />
          </button>
        </form>
      )}
    </section>
  );
}
