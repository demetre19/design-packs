'use client';
/* Echo: Checklist Notch — leading registration tick pivots into an inspector check mark when an input receives focus */
import {useState} from 'react';
import {CheckCircle2} from 'lucide-react';

export function Form1() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.includes('@')) return;
    setSubmitted(true);
  };

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Echo: Checklist Notch — registration ticks rotate to confirm active focus on each field */}
      <h2 className="text-xl font-semibold text-[#122623]">Request a 24-Hour Site Quote</h2>
      <p className="mt-1 text-sm text-[#39524E]">Zero lock-in agreements across Melbourne CBD & inner suburbs.</p>

      {submitted ? (
        <div className="mt-6 rounded-xl bg-[#E6F1EE] p-5 flex items-center gap-3 text-sm font-medium text-[#122623]">
          <CheckCircle2 className="h-5 w-5 text-[#166F64] shrink-0" />
          <span>Walkthrough request logged for {company}. Ivan or Katrina will respond within 24 hours.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="f1-company" className="flex items-center gap-2 text-xs font-semibold text-[#122623]">
              <span
                aria-hidden="true"
                className="block h-2 w-1.5 border-b-2 border-r-2 border-[#166F64]"
                style={{
                  transform: focusedField === 'company' ? 'rotate(42deg) scale(1.1)' : 'rotate(0deg)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span>Company or Clinic Name</span>
            </label>
            <input
              id="f1-company"
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              onFocus={() => setFocusedField('company')}
              onBlur={() => setFocusedField(null)}
              placeholder="e.g. Mercer School of Design"
              className="mt-2 w-full rounded-xl bg-[#F8FBFA] border border-[#166F64]/18 px-4 py-2.5 text-sm text-[#122623] focus:outline-none focus:border-[#166F64]"
            />
          </div>

          <div>
            <label htmlFor="f1-email" className="flex items-center gap-2 text-xs font-semibold text-[#122623]">
              <span
                aria-hidden="true"
                className="block h-2 w-1.5 border-b-2 border-r-2 border-[#166F64]"
                style={{
                  transform: focusedField === 'email' ? 'rotate(42deg) scale(1.1)' : 'rotate(0deg)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span>Work Email</span>
            </label>
            <input
              id="f1-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              placeholder="facilities@company.com.au"
              className="mt-2 w-full rounded-xl bg-[#F8FBFA] border border-[#166F64]/18 px-4 py-2.5 text-sm text-[#122623] focus:outline-none focus:border-[#166F64]"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-[#166F64] px-6 py-3 text-sm font-semibold text-white hover:bg-[#125A51] transition-colors cursor-pointer"
            >
              Send Quote Request
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
