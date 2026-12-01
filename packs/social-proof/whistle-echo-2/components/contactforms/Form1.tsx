/* Echo: Submit trigger sweeps a 2px pale-eucalyptus blade across the #166F64 surface while contact details hold a 2px left boundary. */
'use client';

import { useState } from 'react';
import { Check, MapPin, Phone } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';

export function Form1() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [suburb, setSuburb] = useState<string>(WHISTLE_BRAND.suburbs[0]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter your name and a valid work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Echo: Submit trigger sweeps a 2px pale-eucalyptus blade across the #166F64 surface while contact details hold a 2px left boundary. */}
      <div className="lg:col-span-5 pl-5 border-l-2 border-[#166F64] flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            24-Hour Site Quote
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            Tell us about your Melbourne workspace
          </h2>
          <p className="mt-3 text-sm leading-[1.6] text-[#4B6762]">
            We respond with a 10-minute discovery call time, arrange a brief on-site inspection,
            and deliver your quote within 24 hours.
          </p>
        </div>

        <div className="mt-8 space-y-3 text-sm text-[#4B6762]">
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#166F64]" />
            <span className="tabular-nums">
              {WHISTLE_BRAND.phones[0]} / {WHISTLE_BRAND.phones[1]}
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#166F64] mt-0.5 shrink-0" />
            <span>{WHISTLE_BRAND.officeAddress}</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        {submitted ? (
          <div className="rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] p-8">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#166F64]">
              <Check className="w-4 h-4" />
              <span>Walkthrough request received</span>
            </div>
            <p className="mt-2 text-sm text-[#4B6762]">
              Thank you, {name}. Our Melbourne coordinator will contact {email} regarding {suburb}{' '}
              within one business day.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-5 text-xs font-semibold text-[#166F64] cursor-pointer"
            >
              Submit another site
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="form1-name" className="block text-xs font-semibold text-[#132A26] mb-1.5">
                  Full Name
                </label>
                <input
                  id="form1-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-3 text-sm text-[#132A26] focus:outline-none focus:border-[#166F64]"
                />
              </div>
              <div>
                <label htmlFor="form1-email" className="block text-xs font-semibold text-[#132A26] mb-1.5">
                  Work Email
                </label>
                <input
                  id="form1-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@studio.com.au"
                  className="w-full rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-3 text-sm text-[#132A26] focus:outline-none focus:border-[#166F64]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="form1-suburb" className="block text-xs font-semibold text-[#132A26] mb-1.5">
                Melbourne Suburb
              </label>
              <select
                id="form1-suburb"
                value={suburb}
                onChange={(e) => setSuburb(e.target.value)}
                className="w-full rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-3 text-sm text-[#132A26] focus:outline-none focus:border-[#166F64]"
              >
                {WHISTLE_BRAND.suburbs.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {error && <p className="text-xs font-medium text-[#A63A2B]">{error}</p>}

            <button
              type="submit"
              className="group relative overflow-hidden rounded-xl bg-[#166F64] px-6 py-3.5 text-sm font-medium text-white cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#0F524A] border-r-2 border-[#A7D8D1] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <span className="relative z-10">Request 24-Hour Quote</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
