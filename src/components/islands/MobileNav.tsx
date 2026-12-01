import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type Item = { label: string; href: string; description?: string; children?: Item[] };

type Props = { items: Item[]; currentPath: string };

/** Mobile/tablet navigation drawer (< lg). Hydrated with client:media. */
export default function MobileNav({ items, currentPath }: Props) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) => currentPath === href || (href !== '/' && currentPath.startsWith(href));

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-900 hover:bg-ink-50"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && createPortal(
      <div
        id="mobile-menu"
        className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto border-t border-ink-100 bg-canvas"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={expanded === item.href}
                      onClick={() => setExpanded((v) => (v === item.href ? null : item.href))}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-lg font-semibold text-ink-900 hover:bg-ink-50"
                    >
                      {item.label}
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                        className={`transition-transform ${expanded === item.href ? 'rotate-180' : ''}`}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                    {expanded === item.href && (
                      <ul className="mt-1 mb-2 space-y-1 pl-4">
                        <li>
                          <a href={item.href} className="block rounded-lg px-4 py-2 font-medium text-brand-700 hover:bg-brand-50">
                            All {item.label.toLowerCase()}
                          </a>
                        </li>
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <a
                              href={c.href}
                              aria-current={isActive(c.href) ? 'page' : undefined}
                              className="block rounded-lg px-4 py-2 hover:bg-ink-50"
                            >
                              <span className="block font-medium text-ink-900">{c.label}</span>
                              {c.description && <span className="block text-sm text-ink-500">{c.description}</span>}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <a
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`block rounded-xl px-4 py-3 text-lg font-semibold hover:bg-ink-50 ${
                      isActive(item.href) ? 'text-brand-700' : 'text-ink-900'
                    }`}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a
              href="/contact/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-ink-900 font-semibold text-canvas hover:bg-brand-500"
            >
              Book a demo
            </a>
            <a
              href="/platform/"
              className="inline-flex h-12 items-center justify-center rounded-full border border-ink-200 font-semibold text-ink-900"
            >
              See the platform
            </a>
          </div>
        </nav>
      </div>,
      document.body,
      )}
    </>
  );
}
