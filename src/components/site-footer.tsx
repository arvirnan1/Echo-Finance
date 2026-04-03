'use client'

import Link from 'next/link'

import { navItems, siteName } from '@/data/site'
import { useLanguage } from '@/lib/i18n'

export function SiteFooter() {
  const { t } = useLanguage()

  return (
    <footer className="relative border-t border-[color:var(--line)] bg-[color:var(--surface-raised)] px-6 py-20 text-[color:var(--footer-ink)] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.05),transparent_50%)] pointer-events-none" />
      
      <div className="mx-auto grid w-full max-w-7xl gap-16 lg:grid-cols-[1.5fr_1fr_1fr] relative z-10">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[color:var(--accent)] to-[color:var(--accent-secondary)] shadow-[0_0_20px_rgba(110,231,183,0.3)]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10A10 10 0 0 1 2 12 10 10 0 0 1 12 2z" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
            </span>
            <div>
              <p className="font-display text-lg uppercase tracking-[0.2em] text-[color:var(--ink-strong)]">
                {siteName}
              </p>
              <p className="text-sm text-[color:var(--muted-strong)] mt-1">
                {t('footer.tagline')}
              </p>
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[color:var(--muted-strong)]">
            {t('footer.disclaimer')}
          </p>

          <div className="flex flex-wrap gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--muted)]">
            <span className="glass-panel px-3 py-1.5 rounded-full">{t('footer.clientSecurity')}</span>
            <span className="glass-panel px-3 py-1.5 rounded-full">{t('footer.zeroLatency')}</span>
            <span className="glass-panel px-3 py-1.5 rounded-full">{t('footer.openVariables')}</span>
          </div>
        </div>

        <div>
          <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.3em] text-[color:var(--accent-secondary)]">
            {t('footer.coordinates')}
          </p>
          <div className="space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-[15px] font-medium text-[color:var(--muted-strong)] transition-colors hover:text-[color:var(--ink-strong)] hover:translate-x-1 duration-300 transform"
              >
                {t(`nav.${item.label.toLowerCase()}`)}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.3em] text-[color:var(--accent-secondary)]">
            {t('footer.systemSpecs')}
          </p>
          <div className="space-y-4 text-[14px] leading-relaxed text-[color:var(--muted-strong)]">
            <p className="flex items-start gap-2">
              <span className="text-[color:var(--line-strong)] mt-0.5">•</span>
              {t('footer.spec1')}
            </p>
            <p className="flex items-start gap-2">
              <span className="text-[color:var(--line-strong)] mt-0.5">•</span>
              {t('footer.spec2')}
            </p>
            <p className="flex items-start gap-2">
              <span className="text-[color:var(--line-strong)] mt-0.5">•</span>
              {t('footer.spec3')}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex w-full max-w-7xl flex-col gap-4 border-t border-[color:var(--line)] pt-8 text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--muted)] sm:flex-row sm:items-center sm:justify-between relative z-10">
        <span>© {new Date().getFullYear()} {siteName} {t('footer.systems')}</span>
        <span>{t('footer.operational')}</span>
      </div>
    </footer>
  )
}
