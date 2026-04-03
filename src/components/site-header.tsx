'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { navItems, siteName } from '@/data/site'
import { useLanguage } from '@/lib/i18n'

function isActive(pathname: string, href: string) {
  if (href === '/') {
    return pathname === '/'
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-[24px] glass-nav px-5 py-4 shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-[color:var(--line)]">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-full px-2 py-1 transition-all duration-300 hover:scale-105"
          onClick={() => setIsOpen(false)}
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[color:var(--accent)] to-[color:var(--accent-secondary)] shadow-[0_0_20px_rgba(110,231,183,0.4)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10A10 10 0 0 1 2 12 10 10 0 0 1 12 2z" />
              <path d="M12 8v8" />
              <path d="M8 12h8" />
            </svg>
          </span>
          <div className="leading-none">
            <p className="font-display text-[15px] uppercase tracking-[0.2em] text-[color:var(--ink-strong)]">
              {siteName}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex backdrop-blur-md rounded-full bg-black/30 p-1.5 border border-white/5">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-5 py-2 text-[13px] font-bold uppercase tracking-[0.1em] transition-all duration-300 ${
                  active
                    ? 'text-[color:var(--ink-strong)] bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.05)]'
                    : 'text-[color:var(--muted-strong)] hover:text-[color:var(--ink-strong)] hover:bg-white/5'
                }`}
              >
                {t(`nav.${item.label.toLowerCase()}`)}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
            className="rounded-full border border-[color:var(--line)] bg-white/5 px-3 py-2 text-[12px] font-bold uppercase tracking-wider text-[color:var(--ink-strong)] transition-colors hover:bg-white/10"
          >
            {language === 'en' ? 'ID' : 'EN'}
          </button>
          <Link href="/tools" className="button-primary relative !py-2.5 !px-5 !text-[13px] uppercase tracking-widest !rounded-full">
            {t('commandCenter')}
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--line)] bg-white/5 text-[color:var(--ink-strong)] transition-colors hover:bg-white/10 lg:hidden"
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
        className={`mx-auto mt-4 w-full max-w-7xl overflow-hidden rounded-[24px] border border-[color:var(--line)] glass-nav shadow-[0_24px_70px_rgba(0,0,0,0.5)] transition-all duration-300 lg:hidden ${
          isOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="space-y-2 p-4">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-4 py-4 text-[13px] font-bold uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? 'bg-white/10 text-[color:var(--ink-strong)]'
                    : 'bg-white/5 text-[color:var(--muted-strong)] hover:bg-white/10 hover:text-[color:var(--ink-strong)]'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {t(`nav.${item.label.toLowerCase()}`)}
              </Link>
            )
          })}
          <Link href="/tools" className="button-primary mt-4 w-full text-center block" onClick={() => setIsOpen(false)}>
            {t('commandCenter')}
          </Link>
          <button
            type="button"
            onClick={() => {
              setLanguage(language === 'en' ? 'id' : 'en')
              setIsOpen(false)
            }}
            className="mt-2 w-full rounded-xl border border-[color:var(--line)] bg-white/5 px-4 py-4 text-[13px] font-bold uppercase tracking-wider text-[color:var(--ink-strong)] transition-colors hover:bg-white/10"
          >
            {language === 'en' ? 'Switch to Bahasa Indonesia' : 'Ganti ke English'}
          </button>
        </div>
      </div>
    </header>
  )
}
