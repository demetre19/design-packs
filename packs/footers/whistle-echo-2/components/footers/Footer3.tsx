/* Echo: 02 The Eucalyptus Plume — translucent botanical plume diffuses across the eco-guide subscription button. */
'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Footer3() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 02 The Eucalyptus Plume — translucent botanical plume diffuses across the eco-guide subscription button. */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#EBF2F0]">
        <div className="max-w-md">
          <h3 className="text-base font-semibold text-[#132A26]">
            Receive seasonal Natural Cleaning Guides
          </h3>
          <p className="mt-1 text-sm text-[#4B6762]">
            Quarterly notes on non-toxic surface care and Melbourne Tree-Nation updates.
          </p>
        </div>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#166F64]">
            <Check className="w-4 h-4" />
            <span>Subscribed to quarterly eco notes.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="footer3-email" className="sr-only">
              Work email
            </label>
            <input
              id="footer3-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com.au"
              className="rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-2.5 text-sm text-[#132A26] placeholder:text-[#7B948F] focus:outline-none focus:border-[#166F64] min-w-[230px]"
            />
            <button
              type="submit"
              className="group relative overflow-hidden rounded-2xl bg-[#166F64] px-5 py-2.5 text-sm font-medium text-white cursor-pointer whitespace-nowrap"
            >
              <EucalyptusPlume tone="dark" />
              <span className="relative z-10">Subscribe</span>
            </button>
          </form>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4B6762]">
        <span>{WHISTLE_BRAND.officeAddress}</span>
        <span>{WHISTLE_BRAND.email}</span>
      </div>
    </footer>
  );
}
