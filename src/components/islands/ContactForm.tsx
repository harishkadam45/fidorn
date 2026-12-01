import { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const ENDPOINT = import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined;

/**
 * Demo request form. Posts JSON to PUBLIC_FORM_ENDPOINT (Formspree, HubSpot,
 * your own API…). Without an endpoint it falls back to opening a mailto link.
 */
export default function ContactForm({ salesEmail }: { salesEmail: string }) {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: { preventDefault(): void; currentTarget: HTMLFormElement }) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    if ((data.company_website as string)?.length) return; // honeypot

    if (!ENDPOINT) {
      const body = `Name: ${data.name}\nCompany: ${data.company}\nRole: ${data.role}\nTeam size: ${data.size}\n\n${data.message}`;
      window.location.href = `mailto:${salesEmail}?subject=${encodeURIComponent('Fidorn demo request')}&body=${encodeURIComponent(body)}`;
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? 'sent' : 'error');
      if (res.ok) form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="card p-8 text-center sm:p-10">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/10 text-brand-500">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="m5 12 5 5L20 7" />
          </svg>
        </div>
        <h2 className="mt-5 text-2xl">Thanks — we’ll be in touch</h2>
        <p className="mt-2">A member of our team will reply within one business day to schedule your demo.</p>
      </div>
    );
  }

  const field =
    'mt-1.5 block w-full rounded-xl border border-ink-200 bg-canvas px-4 py-3 text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none';
  const label = 'block text-sm font-semibold text-ink-900';

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8" aria-label="Book a demo">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Full name</label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Work email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="company" className={label}>Company</label>
          <input id="company" name="company" required autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="role" className={label}>Role</label>
          <select id="role" name="role" className={field} defaultValue="">
            <option value="" disabled>Select your role</option>
            <option>CFO / Finance Director</option>
            <option>Controller</option>
            <option>FP&amp;A</option>
            <option>Accountant</option>
            <option>Auditor</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="size" className={label}>Finance team size</label>
        <select id="size" name="size" className={field} defaultValue="">
          <option value="" disabled>Select team size</option>
          <option>1–5</option>
          <option>6–20</option>
          <option>21–50</option>
          <option>50+</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className={label}>What would you like to solve?</label>
        <textarea id="message" name="message" rows={4} className={field} placeholder="e.g. Our board pack takes a week to build…" />
      </div>
      {/* honeypot */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="company_website">Website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex h-13 w-full items-center justify-center rounded-full bg-ink-900 px-7 font-semibold text-canvas shadow-float transition-colors hover:bg-brand-500 disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Book my demo'}
      </button>
      {status === 'error' && (
        <p role="alert" className="text-sm text-rose-300">
          Something went wrong. Please email us at <a className="underline" href={`mailto:${salesEmail}`}>{salesEmail}</a>.
        </p>
      )}
      <p className="text-xs text-ink-500">
        By submitting, you agree to our <a href="/legal/privacy/" className="underline">privacy policy</a>. We never share your details.
      </p>
    </form>
  );
}
