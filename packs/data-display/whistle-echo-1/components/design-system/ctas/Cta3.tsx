/* Echo: Whistle Curve beside direct discovery call action */
import React from 'react';
import { PhoneCall } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { WhistleCurveMark } from '../echo/EchoPrimitives';

export function Cta3() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#166F64] px-6 py-12 text-white md:px-12">
      {/* Echo: Whistle Curve echoing cleanly on the sunlit eucalyptus primary band */}
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-white/80">
            Speak With Our Melbourne Team
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">
            Ten minutes on the phone. A tailored quote in 24 hours.
          </h2>
        </div>

        <a
          href={`tel:${BRAND.phones[0].replace(/[^0-9]/g, '')}`}
          className="group inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#166F64] transition-colors hover:bg-[#F4F8F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{BRAND.phones[0]}</span>
          <WhistleCurveMark />
        </a>
      </div>
    </section>
  );
}
