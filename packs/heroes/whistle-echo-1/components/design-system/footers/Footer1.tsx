/* Echo: Eucalyptus Droplet beside footer service & suburb links */
import React from 'react';
import { BRAND, SERVICES } from '@/lib/whistle-brand';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

export function Footer1() {
  return (
    <footer className="rounded-3xl border border-[#DCE5E2] bg-white p-8 md:p-12">
      {/* Echo: Eucalyptus Droplet inline beside every footer navigation link */}
      <div className="grid grid-cols-1 gap-10 border-b border-[#E6ECEA] pb-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-lg font-semibold tracking-[-0.02em] text-[#14201E]">
            {BRAND.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#526460]">
            Melbourne commercial, medical, and childcare cleaning founded in {BRAND.founded}.
            No lock-in contracts, 90% eucalyptus oil products, and one tree planted per visit.
          </p>
          <p className="mt-4 text-xs text-[#526460]">{BRAND.officeAddress}</p>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#166F64]">
            Services
          </p>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.slice(0, 5).map((service) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="group inline-flex items-center gap-2 text-sm text-[#526460] hover:text-[#166F64] transition-colors"
                >
                  <EucalyptusDroplet />
                  <span>{service.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#166F64]">
            Contact
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#526460]">
            <li>
              <a href={`tel:${BRAND.phones[0].replace(/[^0-9]/g, '')}`} className="hover:text-[#166F64] transition-colors">
                {BRAND.phones[0]}
              </a>
            </li>
            <li>
              <a href={`tel:${BRAND.phones[1].replace(/[^0-9]/g, '')}`} className="hover:text-[#166F64] transition-colors">
                {BRAND.phones[1]}
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.email}`} className="hover:text-[#166F64] transition-colors break-all">
                {BRAND.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#526460] sm:flex-row">
        <p>© 2026 {BRAND.name} · HQ {BRAND.hq}</p>
        <div className="flex gap-5">
          <a href="#privacy" className="hover:text-[#166F64] transition-colors">Privacy Policy</a>
          <a href="#tree-nation" className="hover:text-[#166F64] transition-colors">Tree Nation Impact</a>
        </div>
      </div>
    </footer>
  );
}
