/* Echo: Eucalyptus Droplet on service-type chips, Whistle Curve on submit action */
'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { EucalyptusDroplet, WhistleCurveMark } from '../echo/EchoPrimitives';

const TYPES = ['Office Cleaning', 'Medical Clinic', 'Childcare Centre', 'End of Lease'] as const;

export function Form2() {
  const [selectedType, setSelectedType] = useState<(typeof TYPES)[number]>('Office Cleaning');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim().length < 6) return;
    setSent(true);
  };

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Eucalyptus Droplet on facility type tabs, Whistle Curve on callback button */}
      <form onSubmit={handleSubmit} className="mx-auto max-w-2xl rounded-2xl border border-[#DCE5E2] bg-white p-6 md:p-8">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          10-Minute Callback Request
        </p>
        <h2 className="mt-2 text-xl font-semibold text-[#14201E]">
          Select your building type and leave a contact number.
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {TYPES.map((type) => {
            const active = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`group flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#166F64]/45 bg-[#F4F8F6] text-[#14201E]'
                    : 'border-[#E6ECEA] bg-white text-[#526460] hover:text-[#14201E]'
                }`}
              >
                <EucalyptusDroplet active={active} />
                <span>{type}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="f2-phone" className="sr-only">Phone number</label>
            <input
              id="f2-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setSent(false);
              }}
              placeholder="Best Melbourne phone number"
              className="w-full rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] px-4 py-3 text-sm text-[#14201E] focus:border-[#166F64] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#166F64] px-5 py-3 text-sm font-medium text-white hover:bg-[#125B52] transition-colors cursor-pointer whitespace-nowrap"
          >
            {sent ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Callback Scheduled</span>
              </>
            ) : (
              <>
                <span>Request Call</span>
                <WhistleCurveMark />
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
