'use client';
/* Echo: Sapling Ring — concentric reforestation growth ring rotates 60deg inside the certificate dialog */
import {useState} from 'react';
import {X, Trees} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Modal2() {
  const [open, setOpen] = useState(false);
  const [ringHover, setRingHover] = useState(false);

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8 flex flex-wrap items-center justify-between gap-4">
      {/* Echo: Sapling Ring — Tree-Nation impact certificate modal */}
      <div>
        <h3 className="text-base font-semibold text-[#122623]">Tree-Nation Impact Certificate</h3>
        <p className="text-xs text-[#39524E]">{WHISTLE_FACTS.treesPlanted} trees across {WHISTLE_FACTS.countriesImpacted} countries</p>
      </div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#166F64] cursor-pointer"
      >
        <Trees className="h-4 w-4" />
        <span>Inspect Certificate</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tree-Nation Impact Certificate"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#122623]/35 p-4 backdrop-blur-xs"
        >
          <div
            onMouseEnter={() => setRingHover(true)}
            onMouseLeave={() => setRingHover(false)}
            className="w-full max-w-md rounded-2xl bg-[#F8FBFA] p-7 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="relative flex h-8 w-8 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
                    style={{
                      transform: ringHover ? 'rotate(60deg)' : 'rotate(-15deg)',
                      transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="h-2 w-2 rounded-full bg-[#166F64]" />
                </span>
                <span className="text-sm font-semibold text-[#122623]">Tree-Nation Ledger</span>
              </div>
              <button
                type="button"
                aria-label="Close certificate"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-[#546E6A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-2xl font-semibold text-[#166F64] tabular-nums">
              {WHISTLE_FACTS.treesPlanted} Trees · {WHISTLE_FACTS.hectaresReforested}
            </p>
            <p className="mt-2 text-sm text-[#39524E]">
              Every commercial, medical, and childcare clean automatically funds one verified sapling.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
