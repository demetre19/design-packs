/* Echo: Microfibre Fold on visual studio card, Whistle Curve on discovery call link */
import React from 'react';
import { ArrowUpRight, PhoneCall, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import { MicrofibreFoldCorner, WhistleCurveMark } from '../echo/EchoPrimitives';

export function Hero2() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-12">
      {/* Echo: Whistle Curve on discovery call action, Microfibre Fold on architectural card */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
              Commercial & Medical Cleaning · Melbourne
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#14201E] text-balance">
              Spotless workplaces without lock-in contracts or harsh fumes.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.65] text-[#526460]">
              From South Melbourne design studios to ISO-compliant clinics in Fitzroy, our
              dedicated teams leave light, oxygen, and calm behind before your morning begins.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`tel:${BRAND.phones[1].replace(/[^0-9]/g, '')}`}
              className="group inline-flex items-center gap-3 rounded-xl bg-[#166F64] px-5 py-3 text-sm font-medium text-white transition-colors duration-[240ms] hover:bg-[#125B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">10-Min Call · {BRAND.phones[1]}</span>
              <WhistleCurveMark />
            </a>

            <span className="text-xs text-[#526460]">
              10-min call · Site walk · Quote in 24h
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <a
            href="#standards"
            className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-6 focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <div className="flex items-center justify-between text-xs text-[#526460]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#166F64]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Sunlit Studio Standard</span>
              </span>
              <span className="tabular-nums">Since {BRAND.founded}</span>
            </div>

            {/* Clean architectural daylight SVG plate */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 150"
              className="my-5 w-full rounded-xl border border-[#DCE5E2] bg-white"
            >
              <rect width="320" height="150" fill="#FFFFFF" />
              <path d="M0 118H320" stroke="#DCE5E2" strokeWidth="1" />
              <rect x="28" y="24" width="76" height="94" rx="6" fill="#EEF4F1" />
              <rect x="116" y="24" width="76" height="94" rx="6" fill="#F6F9F8" />
              <rect x="204" y="24" width="88" height="94" rx="6" fill="#E6F0EC" />
              <path d="M52 24L20 118H84L116 24H52Z" fill="#166F64" fillOpacity="0.06" />
              <circle cx="248" cy="52" r="14" fill="#166F64" fillOpacity="0.14" />
            </svg>

            <div className="pr-8">
              <p className="text-sm font-medium text-[#14201E]">
                Dedicated Wellbeing Ambassador
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#526460]">
                Direct contact with Ivan and scheduled 90-day quality reviews.
              </p>
            </div>

            <MicrofibreFoldCorner icon={<ArrowUpRight className="h-3.5 w-3.5" />} />
          </a>
        </div>
      </div>
    </section>
  );
}
