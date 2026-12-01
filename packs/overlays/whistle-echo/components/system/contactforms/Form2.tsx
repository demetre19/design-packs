'use client';
/* Echo: Squeegee Pass — callback submission CTA sweeps a 14-degree daylight sheen across its face on hover */
import {useState} from 'react';
import {PhoneCall} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Form2() {
  const [suburb, setSuburb] = useState('South Melbourne');
  const [phone, setPhone] = useState('');
  const [btnHover, setBtnHover] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8">
      {/* Echo: Squeegee Pass — primary callback action sweeps refraction light on hover */}
      <h2 className="text-xl font-semibold text-[#122623]">10-Minute Discovery Callback</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (phone.trim().length >= 8) setSent(true);
        }}
        className="mt-5 flex flex-col md:flex-row gap-3 items-stretch md:items-end"
      >
        <div className="flex-1">
          <label htmlFor="f2-suburb" className="block text-xs font-semibold text-[#122623]">Suburb</label>
          <select
            id="f2-suburb"
            value={suburb}
            onChange={(e) => setSuburb(e.target.value)}
            className="mt-1.5 w-full rounded-xl bg-white px-4 py-2.5 text-sm text-[#122623]"
          >
            {WHISTLE_FACTS.suburbs.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label htmlFor="f2-phone" className="block text-xs font-semibold text-[#122623]">Direct Phone</label>
          <input
            id="f2-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="04XX XXX XXX"
            className="mt-1.5 w-full rounded-xl bg-white px-4 py-2.5 text-sm text-[#122623] tabular-nums"
          />
        </div>

        <button
          type="submit"
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
          className="relative overflow-hidden rounded-xl bg-[#166F64] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            style={{
              transform: btnHover ? 'translateX(200%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
              opacity: btnHover ? 0.95 : 0.35,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
            }}
          />
          <span className="relative z-10 inline-flex items-center gap-2">
            <PhoneCall className="h-4 w-4" />
            <span>{sent ? `Callback Booked (${suburb})` : 'Call Me Back'}</span>
          </span>
        </button>
      </form>
    </section>
  );
}
