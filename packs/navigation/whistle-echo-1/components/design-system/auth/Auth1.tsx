/* Echo: Breath of Clearance on client portal sign-in button */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { BreathButton } from '../echo/EchoPrimitives';

export function Auth1() {
  const [email, setEmail] = useState('');
  const [signedIn, setSignedIn] = useState(false);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Breath of Clearance framing the client portal login action */}
      <div className="mx-auto max-w-md rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-8">
        <p className="text-xs font-medium text-[#166F64]">{BRAND.shortName} Client Portal</p>
        <h2 className="mt-1.5 text-xl font-semibold text-[#14201E]">
          Sign in to review check-ins & Tree Nation logs.
        </h2>

        {signedIn ? (
          <div className="mt-5 rounded-xl border border-[#166F64]/35 bg-white p-4 text-sm text-[#14201E]">
            <div className="flex items-center gap-2 font-semibold text-[#166F64]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Magic link sent</span>
            </div>
            <p className="mt-1 text-xs text-[#526460]">
              Check {email || 'your work inbox'} for your 90-day inspection portal link.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.includes('@')) return;
              setSignedIn(true);
            }}
            className="mt-5 space-y-4"
          >
            <div>
              <label htmlFor="a1-email" className="block text-xs font-medium text-[#14201E]">
                Workplace Email
              </label>
              <input
                id="a1-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="facilities@company.com.au"
                className="mt-1.5 w-full rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5 text-sm text-[#14201E] focus:border-[#166F64] focus:outline-none"
              />
            </div>

            <BreathButton type="submit" className="w-full">
              <span>Send Portal Sign-In Link</span>
              <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            </BreathButton>
          </form>
        )}
      </div>
    </section>
  );
}
