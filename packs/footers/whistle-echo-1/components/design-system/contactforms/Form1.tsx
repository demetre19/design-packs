/* Echo: Breath of Clearance on submit action, Microfibre Sweep on facility focus inputs */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { BreathButton } from '../echo/EchoPrimitives';

export function Form1() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [suburb, setSuburb] = useState('Melbourne CBD');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid work email.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Breath of Clearance framing the primary quote request button */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Request a Quote
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Tell us about your Melbourne workspace.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#526460]">
            We follow up within 24 hours after a quick 10-minute call and site walk.
          </p>
          <p className="mt-6 text-xs text-[#526460]">
            Direct line: {BRAND.phones[0]} · {BRAND.email}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7" noValidate>
          {submitted ? (
            <div className="rounded-2xl border border-[#166F64]/35 bg-[#F4F8F6] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#166F64]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Enquiry received for {suburb}</span>
              </div>
              <p className="mt-2 text-sm text-[#14201E]">
                Thank you, {name}. Ivan will reach out to schedule your 10-minute discovery call.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                }}
                className="mt-4 text-xs font-medium text-[#166F64] underline cursor-pointer"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="f1-name" className="block text-xs font-medium text-[#14201E]">
                    Your Name
                  </label>
                  <input
                    id="f1-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Leanne H."
                    className="mt-1.5 w-full rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#14201E] focus:border-[#166F64] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="f1-email" className="block text-xs font-medium text-[#14201E]">
                    Work Email
                  </label>
                  <input
                    id="f1-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="team@melbourneoffice.com.au"
                    className="mt-1.5 w-full rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#14201E] focus:border-[#166F64] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="f1-suburb" className="block text-xs font-medium text-[#14201E]">
                  Melbourne Suburb
                </label>
                <select
                  id="f1-suburb"
                  value={suburb}
                  onChange={(e) => setSuburb(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#14201E] focus:border-[#166F64] focus:bg-white focus:outline-none"
                >
                  {BRAND.suburbs.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {error && <p className="text-xs font-medium text-[#991B1B]">{error}</p>}

              <div className="pt-2">
                <BreathButton type="submit">
                  <span>Book 10-Min Discovery Call</span>
                  <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
                </BreathButton>
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
