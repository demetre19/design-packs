'use client';
/* Echo: Checklist Notch — leading registration tick pivots 42deg when an authentication field is active */
import {useState} from 'react';

export function Auth1() {
  const [focused, setFocused] = useState<'email' | 'code' | null>(null);
  const [email, setEmail] = useState('');
  const [signedIn, setSignedIn] = useState(false);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 max-w-md">
      {/* Echo: Checklist Notch — registration ticks rotate on input focus */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">Client Wellbeing Portal</p>
      <h3 className="mt-1.5 text-xl font-semibold text-[#122623]">Access 90-Day Audit Reports</h3>

      {signedIn ? (
        <p className="mt-4 rounded-xl bg-[#E6F1EE] p-4 text-sm text-[#122623]">
          Magic link dispatched to {email}. Check your inbox to view check-in logs.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes('@')) setSignedIn(true);
          }}
          className="mt-5 space-y-4"
        >
          <div>
            <label htmlFor="auth1-email" className="flex items-center gap-2 text-xs font-semibold text-[#122623]">
              <span
                aria-hidden="true"
                className="block h-2 w-1.5 border-b-2 border-r-2 border-[#166F64]"
                style={{
                  transform: focused === 'email' ? 'rotate(42deg)' : 'rotate(0deg)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span>Facility Manager Email</span>
            </label>
            <input
              id="auth1-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused(null)}
              placeholder="manager@melbournefirm.com.au"
              className="mt-1.5 w-full rounded-xl bg-[#F8FBFA] border border-[#166F64]/18 px-3.5 py-2.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#166F64] py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            Send Portal Link
          </button>
        </form>
      )}
    </section>
  );
}
