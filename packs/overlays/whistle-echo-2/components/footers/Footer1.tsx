/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 folds tuck into footer service and contact surfaces. */
'use client';

import { WHISTLE_BRAND, SERVICES } from '@/lib/brand';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Footer1() {
  return (
    <footer className="rounded-2xl bg-white border border-[#D9E6E3] px-8 py-12 md:px-12">
      {/* Echo: 03 The Microfibre Fold — bottom-right curved #166F64 folds tuck into footer service and contact surfaces. */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          <div className="text-lg font-semibold tracking-tight text-[#132A26]">
            {WHISTLE_BRAND.name}
          </div>
          <p className="mt-3 text-sm leading-[1.6] text-[#4B6762]">
            {WHISTLE_BRAND.tagline}. Commercial, medical, childcare, and specialist eco-cleaning
            across Melbourne since {WHISTLE_BRAND.founded}.
          </p>
          <p className="mt-4 text-xs text-[#4B6762]">
            HQ: {WHISTLE_BRAND.hq} · {WHISTLE_BRAND.officeAddress}
          </p>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Services
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <a
                  href={`#${service.slug}`}
                  className="group relative overflow-hidden flex items-center justify-between px-3 pr-9 py-1.5 rounded-xl bg-[#F6F9F8] text-[#4B6762] hover:text-[#132A26]"
                >
                  <span>{service.title}</span>
                  <MicrofibreFold />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Direct Contact
          </h3>
          <div className="group relative overflow-hidden mt-3 rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-5 pr-10 space-y-2 text-sm text-[#4B6762]">
            <p className="font-medium text-[#132A26] tabular-nums">
              {WHISTLE_BRAND.phones[0]} / {WHISTLE_BRAND.phones[1]}
            </p>
            <p>{WHISTLE_BRAND.email}</p>
            <p className="pt-2 text-xs">
              Serving {WHISTLE_BRAND.suburbs.slice(0, 6).join(', ')} &amp; surrounds.
            </p>
            <MicrofibreFold />
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-[#EBF2F0] flex flex-wrap items-center justify-between gap-4 text-xs text-[#4B6762]">
        <span>© 2026 {WHISTLE_BRAND.name}. All rights reserved.</span>
        <span>90% Eucalyptus Formulas · Zero Lock-In Contracts</span>
      </div>
    </footer>
  );
}
