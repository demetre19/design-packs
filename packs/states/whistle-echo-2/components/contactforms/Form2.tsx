/* Echo: 04 The 90-Day Calibration — open #166F64 flanking bracket ticks lock around the active call slot. */
'use client';

import { useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Form2() {
  const slots = ['Morning (8:30 – 11:00)', 'Midday (11:30 – 14:00)', 'Afternoon (14:30 – 17:00)'];
  const [slot, setSlot] = useState(slots[0]);
  const [phone, setPhone] = useState('');
  const [booked, setBooked] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim().length < 8) return;
    setBooked(true);
  };

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10 max-w-2xl">
      {/* Echo: 04 The 90-Day Calibration — open #166F64 flanking bracket ticks lock around the active call slot. */}
      <h2 className="text-xl font-semibold text-[#132A26]">
        Book a 10-minute discovery call
      </h2>
      <p className="mt-1.5 text-sm text-[#4B6762]">
        Pick a window for Katrina or Ivan to call and discuss your site routine.
      </p>

      {booked ? (
        <div className="mt-6 rounded-xl bg-white border border-[#D9E6E3] p-6 flex items-center gap-3 text-sm text-[#132A26]">
          <CalendarCheck className="w-5 h-5 text-[#166F64] shrink-0" />
          <span>
            Call window reserved for <strong className="font-semibold">{slot}</strong> on {phone}.
          </span>
        </div>
      ) : (
        <form onSubmit={handleBook} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {slots.map((s) => {
              const active = s === slot;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  className={`group rounded-xl border border-[#D9E6E3] px-3.5 py-3 text-xs font-medium text-[#132A26] cursor-pointer flex items-center justify-center transition-colors duration-[220ms] ${
                    active ? 'bg-white' : 'bg-[#F6F9F8]'
                  }`}
                >
                  {active ? <CalibrationTicks active>{s}</CalibrationTicks> : <span>{s}</span>}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="form2-phone" className="sr-only">
              Melbourne phone number
            </label>
            <input
              id="form2-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="04XX XXX XXX or (03) XXXX XXXX"
              className="flex-1 rounded-xl bg-white border border-[#D9E6E3] px-4 py-3 text-sm text-[#132A26] focus:outline-none focus:border-[#166F64]"
            />
            <button
              type="submit"
              className="group rounded-xl bg-white border border-[#D9E6E3] px-5 py-3 text-sm font-semibold text-[#132A26] cursor-pointer whitespace-nowrap"
            >
              <CalibrationTicks>Reserve Call</CalibrationTicks>
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
