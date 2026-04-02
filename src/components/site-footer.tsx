import Link from 'next/link'

import { navItems, siteName } from '@/data/site'

export function SiteFooter() {
  return (
    <footer className="relative border-t border-[color:var(--line)] bg-[color:var(--footer-bg)] px-4 py-16 text-[color:var(--footer-ink)] sm:px-6">
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.35fr_0.85fr_0.85fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-secondary))] shadow-[0_14px_30px_rgba(37,211,174,0.3)]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10A10 10 0 0 1 2 12 10 10 0 0 1 12 2z" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
            </span>
            <div>
              <p className="font-display text-base uppercase tracking-[0.28em] text-white">
                {siteName}
              </p>
              <p className="text-sm text-white/65">
                Personal finance knowledge with browser-first tools.
              </p>
            </div>
          </div>

          <p className="max-w-xl text-sm leading-7 text-white/68">
            Echo Finance is built for educational use. Calculators are scenario tools that surface assumptions and help users think clearly about trade-offs. They do not replace licensed financial, tax, or legal advice.
          </p>

          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.22em] text-white/55">
            <span className="rounded-full border border-white/12 px-3 py-1.5">Local-only inputs</span>
            <span className="rounded-full border border-white/12 px-3 py-1.5">Transparent formulas</span>
            <span className="rounded-full border border-white/12 px-3 py-1.5">Fast static pages</span>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/45">
            Explore
          </p>
          <div className="space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-sm text-white/72 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/45">
            Operating notes
          </p>
          <div className="space-y-3 text-sm leading-7 text-white/68">
            <p>Financial inputs are processed in the browser and are not tied to an account in this version.</p>
            <p>Each calculator includes visible assumptions so visitors can understand what the number means.</p>
            <p>Structured guides connect every tool to a practical next step, not just a result.</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.22em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <span>Echo Finance - built for clearer money decisions</span>
        <span>Education only - not financial advice</span>
      </div>
    </footer>
  )
}
