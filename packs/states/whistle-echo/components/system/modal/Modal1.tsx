'use client';
/* Echo: Microfibre Fold — upper-right folded eucalyptus corner marks the active walkthrough booking sheet */
import {useState} from 'react';
import {X, Calendar} from 'lucide-react';

export function Modal1() {
  const [open, setOpen] = useState(false);
  const [booked, setBooked] = useState(false);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Echo: Microfibre Fold — folded top-right sheet corner marks the walkthrough dialog */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-[#122623]">Site Walkthrough Scheduler</h3>
          <p className="text-xs text-[#546E6A]">Inline preview & modal trigger</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setBooked(false);
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#166F64] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
        >
          <Calendar className="h-4 w-4" />
          <span>Open Walkthrough Modal</span>
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Schedule a Site Walkthrough"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#122623]/35 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-7 shadow-xl">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-8 w-8 bg-[#E6F1EE]"
              style={{clipPath: 'polygon(0 0, 100% 0, 100% 100%)'}}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-8 w-8 bg-[#166F64]/20"
              style={{clipPath: 'polygon(0 0, 0 100%, 100% 100%)'}}
            />

            <div className="flex items-center justify-between pr-6">
              <h4 className="text-lg font-semibold text-[#122623]">On-Site Walkthrough</h4>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-[#546E6A] hover:bg-[#F8FBFA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-sm text-[#39524E]">
              {booked
                ? 'Appointment slot held. We will confirm your Melbourne walkthrough time within 2 hours.'
                : 'Following a 10-minute discovery call, Ivan or Katrina walks your site and delivers a quote within 24 hours.'}
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-[#546E6A] cursor-pointer"
              >
                Close
              </button>
              {!booked && (
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  className="rounded-lg bg-[#166F64] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Confirm Slot
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
