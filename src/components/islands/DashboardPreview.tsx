import { useEffect, useState } from 'react';

/**
 * Interactive product preview for the hero. Pure HTML/CSS (no images), so it
 * is crisp on every screen and costs almost nothing to load.
 * TODO(client): replace with real product screenshots/video when available.
 */

const TABS = ['Reporting', 'Reconciliation', 'Audit trail'] as const;
type Tab = (typeof TABS)[number];

const bars = [42, 55, 48, 62, 58, 71, 66, 78, 74, 86, 82, 94];

function Reporting() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {[
        { k: 'Revenue', v: '$4.82M', d: '+12.4%', up: true },
        { k: 'Gross margin', v: '68.1%', d: '+1.8 pts', up: true },
        { k: 'Opex', v: '$1.91M', d: '-3.2%', up: false },
      ].map((m) => (
        <div key={m.k} className="rounded-xl border border-ink-100 bg-surface p-3 sm:p-4">
          <p className="text-xs text-ink-500">{m.k}</p>
          <p className="mt-1 text-lg font-bold text-ink-900 sm:text-xl">{m.v}</p>
          <p className={`text-xs font-semibold ${m.up ? 'text-brand-500' : 'text-brand-600'}`}>{m.d} vs budget</p>
        </div>
      ))}
      <div className="rounded-xl border border-ink-100 bg-surface p-4 sm:col-span-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-ink-900">Revenue vs budget</p>
          <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">FY26</span>
        </div>
        <div className="mt-4 flex h-28 items-end gap-1.5" aria-hidden="true">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-brand-400" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-4">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-brand-700">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-600" /> AI commentary
        </p>
        <p className="mt-2 text-xs leading-relaxed text-ink-700">
          Revenue exceeded budget by 12.4%, driven by enterprise renewals in EMEA. Opex was 3.2% under plan due to delayed hiring.
        </p>
        <p className="mt-2 text-[10px] text-ink-500">3 sources linked · awaiting review</p>
      </div>
    </div>
  );
}

function Reconciliation() {
  const rows = [
    { a: 'Operating account · USD', s: 'Matched', n: '1,284 / 1,284' },
    { a: 'Payroll clearing', s: 'Matched', n: '212 / 212' },
    { a: 'Intercompany UK ↔ US', s: '2 exceptions', n: '96 / 98' },
    { a: 'Stripe settlements', s: 'Matched', n: '3,410 / 3,410' },
  ];
  return (
    <div className="rounded-xl border border-ink-100 bg-surface">
      <div className="flex items-center justify-between border-b border-ink-100 p-4">
        <p className="text-sm font-semibold text-ink-900">November close · reconciliations</p>
        <span className="text-xs font-semibold text-brand-500">97% auto-matched</span>
      </div>
      <ul className="divide-y divide-ink-100">
        {rows.map((r) => (
          <li key={r.a} className="flex items-center justify-between gap-3 px-4 py-3 text-xs sm:text-sm">
            <span className="truncate text-ink-800">{r.a}</span>
            <span className="hidden text-ink-500 sm:inline">{r.n}</span>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                r.s === 'Matched' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-amber-400/10 text-amber-300'
              }`}
            >
              {r.s}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AuditTrail() {
  const events = [
    { t: '09:42', w: 'AI', e: 'Flagged duplicate journal JE-20431 (£12,400)' },
    { t: '10:05', w: 'Priya (Controller)', e: 'Reversed JE-20431 · evidence attached' },
    { t: '11:18', w: 'Sam (FP&A)', e: 'Approved variance commentary for board pack' },
    { t: '14:30', w: 'External auditor', e: 'Viewed revenue cut-off evidence (read-only)' },
  ];
  return (
    <div className="rounded-xl border border-ink-100 bg-surface p-4">
      <p className="text-sm font-semibold text-ink-900">Activity log · Revenue line 4000</p>
      <ol className="mt-4 space-y-4 border-l border-ink-100 pl-4">
        {events.map((ev) => (
          <li key={ev.t} className="relative text-xs sm:text-sm">
            <span className="absolute top-1.5 -left-[1.3rem] h-2 w-2 rounded-full bg-brand-600 ring-4 ring-surface" />
            <p className="text-ink-500">
              {ev.t} · <span className="font-semibold text-ink-800">{ev.w}</span>
            </p>
            <p className="text-ink-700">{ev.e}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function DashboardPreview() {
  const [tab, setTab] = useState<Tab>('Reporting');
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setTab((t) => TABS[(TABS.indexOf(t) + 1) % TABS.length]), 5000);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <div className="min-w-0 rounded-3xl border border-ink-100 bg-surface/70 p-2 shadow-float backdrop-blur sm:p-3">
      <div className="overflow-hidden rounded-2xl border border-ink-100 bg-ink-50">
        <div className="flex items-center gap-2 border-b border-ink-100 bg-surface px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
          <div role="tablist" aria-label="Product preview" className="ml-3 flex gap-1 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t}
                role="tab"
                type="button"
                aria-selected={tab === t}
                onClick={() => {
                  setTab(t);
                  setAuto(false);
                }}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  tab === t ? 'bg-brand-500 text-canvas' : 'text-ink-600 hover:bg-ink-100'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div role="tabpanel" aria-label={tab} className="min-h-[18rem] p-3 sm:p-5">
          {tab === 'Reporting' && <Reporting />}
          {tab === 'Reconciliation' && <Reconciliation />}
          {tab === 'Audit trail' && <AuditTrail />}
        </div>
      </div>
    </div>
  );
}
