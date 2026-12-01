'use client';
/* Echo: Microfibre Fold — upper-right 14px folded corner peels open on the studio dossier plate on hover */
import {useState} from 'react';
import {ArrowRight, Phone} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Hero2() {
  const [plateHover, setPlateHover] = useState(false);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
      {/* Echo: Microfibre Fold — upper-right folded eucalyptus corner on the right studio brief card */}
      <div className="lg:col-span-7 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            South Melbourne & Inner Suburbs
          </p>
          <h1 className="mt-3 text-3xl md:text-4xl font-semibold tracking-[-0.02em] leading-[1.12] text-[#122623] text-balance">
            Cleaning led by dedicated people, not anonymous rosters.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#39524E] max-w-xl">
            Every Whistle Clean client is paired with a permanent cleaner and a Client Wellbeing Ambassador who runs {WHISTLE_FACTS.checkInCadence} check-ins so standards never drift.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded-xl bg-[#166F64] px-5 py-3 text-sm font-semibold text-white hover:bg-[#125A51] transition-colors duration-200 whitespace-nowrap"
          >
            <span>Book 10-Min Discovery Call</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-[#122623] tabular-nums whitespace-nowrap">
            <Phone className="h-4 w-4 text-[#166F64]" />
            <span>{WHISTLE_FACTS.phonePrimary}</span>
          </span>
        </div>
      </div>

      <div
        onMouseEnter={() => setPlateHover(true)}
        onMouseLeave={() => setPlateHover(false)}
        className="lg:col-span-5 relative overflow-hidden rounded-xl bg-[#E6F1EE] p-7 flex flex-col justify-between cursor-default"
        style={{
          transform: plateHover ? 'translateY(-2px)' : 'translateY(0px)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-8 w-8 origin-top-right bg-[#F8FBFA]"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
            transform: plateHover ? 'scale(1.3)' : 'scale(1)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-8 w-8 origin-top-right bg-[#166F64]/25"
          style={{
            clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
            transform: plateHover ? 'scale(1.3)' : 'scale(1)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />

        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            Site Readiness Standard
          </p>
          <p className="mt-3 text-lg font-semibold text-[#122623] leading-snug">
            Four-zone colour-coded microfibre separation across every shift.
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#166F64]/15 pt-4 text-xs">
          <div>
            <dt className="text-[#546E6A]">Contract Terms</dt>
            <dd className="mt-1 font-semibold text-[#122623]">Zero Lock-In</dd>
          </div>
          <div>
            <dt className="text-[#546E6A]">Quote Window</dt>
            <dd className="mt-1 font-semibold text-[#122623] tabular-nums">{WHISTLE_FACTS.quoteTurnaround}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
