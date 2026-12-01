/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 folds tuck into portal onboarding items and CTA. */
'use client';

import { useState } from 'react';
import { Check, Leaf } from 'lucide-react';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Auth2() {
  const [siteCode, setSiteCode] = useState('');
  const [email, setEmail] = useState('');
  const [activated, setActivated] = useState(false);

  const features = [
    '60–90 day Wellbeing Ambassador inspection notes',
    'Live Tree-Nation planted tree tally for your building',
    'Instant extra-clean or window-wash scheduling',
  ];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 folds tuck into portal onboarding items and CTA. */}
      <div className="lg:col-span-6 space-y-4">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          <Leaf className="w-4 h-4" />
          <span>Client Onboarding Access</span>
        </div>
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Activate your Melbourne workplace portal
        </h2>
        <div className="space-y-2.5 pt-2">
          {features.map((feat) => (
            <div
              key={feat}
              className="group relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] pl-4 pr-10 py-3.5 text-sm text-[#132A26]"
            >
              <span>{feat}</span>
              <MicrofibreFold />
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-6 rounded-2xl bg-white border border-[#D9E6E3] p-7">
        {activated ? (
          <div className="flex items-center gap-2.5 text-sm font-semibold text-[#166F64]">
            <Check className="w-4 h-4" />
            <span>Activation link sent to {email} for site {siteCode}.</span>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (siteCode.trim() && email.includes('@')) setActivated(true);
            }}
            className="space-y-4"
          >
            <div>
              <label htmlFor="auth2-site" className="block text-xs font-semibold text-[#132A26] mb-1.5">
                Building Reference
              </label>
              <input
                id="auth2-site"
                type="text"
                required
                value={siteCode}
                onChange={(e) => setSiteCode(e.target.value)}
                placeholder="e.g. FITZROY-240"
                className="w-full rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-3 text-sm text-[#132A26] focus:outline-none focus:border-[#166F64]"
              />
            </div>

            <div>
              <label htmlFor="auth2-email" className="block text-xs font-semibold text-[#132A26] mb-1.5">
                Coordinator Email
              </label>
              <input
                id="auth2-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ops@company.com.au"
                className="w-full rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-3 text-sm text-[#132A26] focus:outline-none focus:border-[#166F64]"
              />
            </div>

            <button
              type="submit"
              className="group relative overflow-hidden w-full rounded-2xl bg-[#166F64] pl-5 pr-10 py-3 text-sm font-medium text-white cursor-pointer"
            >
              <span>Send Activation Link</span>
              <MicrofibreFold tone="dark" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
