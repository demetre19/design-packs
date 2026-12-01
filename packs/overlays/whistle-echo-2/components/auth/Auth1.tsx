/* Echo: 06 The Breath Mark — twin open #166F64 arcs frame the portal lock glyph and sign-in trigger. */
'use client';

import { useState } from 'react';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Auth1() {
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'signed-in'>('idle');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || passcode.trim().length < 4) {
      setStatus('error');
      return;
    }
    setStatus('signed-in');
  };

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10 max-w-md mx-auto">
      {/* Echo: 06 The Breath Mark — twin open #166F64 arcs frame the portal lock glyph and sign-in trigger. */}
      <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
        <BreathMark active>
          <Lock className="w-3.5 h-3.5 text-[#166F64]" />
        </BreathMark>
        <span>Client Portal</span>
      </div>
      <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        Sign in to view site logs
      </h2>
      <p className="mt-1.5 text-sm text-[#4B6762]">
        Access 90-day inspection notes and Tree-Nation certificates.
      </p>

      {status === 'signed-in' ? (
        <div className="mt-6 rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] p-5 text-sm text-[#166F64] flex items-center gap-2.5 font-medium">
          <Check className="w-4 h-4 shrink-0" />
          <span>Signed in as {email}. Site log ready.</span>
        </div>
      ) : (
        <form onSubmit={handleSignIn} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="auth1-email" className="block text-xs font-semibold text-[#132A26] mb-1.5">
              Work Email
            </label>
            <input
              id="auth1-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="manager@melbourneoffice.com.au"
              className="w-full rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-3 text-sm text-[#132A26] focus:outline-none focus:border-[#166F64]"
            />
          </div>

          <div>
            <label htmlFor="auth1-code" className="block text-xs font-semibold text-[#132A26] mb-1.5">
              Site Access Code
            </label>
            <input
              id="auth1-code"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="••••••"
              className="w-full rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-3 text-sm text-[#132A26] focus:outline-none focus:border-[#166F64]"
            />
          </div>

          {status === 'error' && (
            <p className="text-xs font-medium text-[#A63A2B]">
              Enter a valid email and your 4+ character site access code.
            </p>
          )}

          <button
            type="submit"
            className="group w-full rounded-2xl bg-[#166F64] hover:bg-[#0F524A] transition-colors duration-[240ms] py-3 px-5 text-sm font-medium text-white cursor-pointer flex items-center justify-center gap-3"
          >
            <BreathMark tone="dark">
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </BreathMark>
            <span>Open Client Portal</span>
          </button>
        </form>
      )}
    </section>
  );
}
