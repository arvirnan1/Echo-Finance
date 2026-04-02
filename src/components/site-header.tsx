'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { navItems, siteName } from '@/data/site'

function isActive(pathname: string, href: string) {
  if (href === '/') {
    return pathname === '/'
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="pointer-events-auto mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-white/12 bg-[color:var(--nav-bg)] px-4 py-3 shadow-[0_20px_60px_rgba(5,12,24,0.18)] backdrop-blur-xl sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-full px-2 py-1 transition-transform duration-300 hover:-translate-y-0.5"
          onClick={() => setIsOpen(false)}
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-secondary))] shadow-[0_12px_30px_rgba(37,211,174,0.35)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10A10 10 0 0 1 2 12 10 10 0 0 1 12 2z" />
              <path d="M12 8v8" />
              <path d="M8 12h8" />
            </svg>
          </span>
          <div className="leading-none">
            <p className="font-display text-sm uppercase tracking-[0.26em] text-white">
              {siteName}
            </p>
            <p className="mt-1 text-xs text-white/50">
              Modern money tools and practical guides
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  active
                    ? 'bg-white text-[color:var(--ink-strong)] shadow-[0_10px_25px_rgba(5,12,24,0.12)]'
                    : 'text-[color:var(--muted-strong)] hover:bg-white/10 hover:text-[color:var(--ink)]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <span className="rounded-full border border-[color:var(--line)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--muted)]">
            No login
          </span>
          <Link href="/tools" className="button-primary">
            Open Tools
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white transition-colors hover:bg-white/12 lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                isOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-current transition-opacity duration-300 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                isOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`pointer-events-auto mx-auto mt-3 w-full max-w-7xl overflow-hidden rounded-[1.75rem] border border-white/12 bg-[color:var(--nav-bg)] shadow-[0_24px_70px_rgba(5,12,24,0.22)] backdrop-blur-xl transition-all duration-300 lg:hidden ${
          isOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-2 p-4">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-white text-[color:var(--ink-strong)]'
                    : 'bg-white/6 text-[color:var(--muted-strong)] hover:bg-white/10 hover:text-[color:var(--ink)]'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
                <span className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">
                  Open
                </span>
              </Link>
            )
          })}

          <Link href="/tools" className="button-primary mt-2 w-full text-center" onClick={() => setIsOpen(false)}>
            Open Tools
          </Link>
        </div>
      </div>
    </header>
  )
}
