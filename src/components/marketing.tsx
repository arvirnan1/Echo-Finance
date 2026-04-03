'use client'

import Link from 'next/link'
import { useLanguage } from '@/lib/i18n'

import type {
  CalculatorPreview,
  Guide,
  LearningTrack,
  MethodologyPrinciple,
  Playbook,
} from '@/data/site'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  actionHref?: string
  actionLabel?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent)]" />
          {eyebrow}
        </p>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] text-[color:var(--ink-strong)] tracking-tight">
          {title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[color:var(--muted-strong)] sm:text-lg">
          {description}
        </p>
      </div>

      {actionHref && actionLabel ? (
        <Link href={actionHref} className="button-secondary shrink-0 mt-4 md:mt-0">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  )
}

export function MetricCard({
  value,
  label,
  detail,
}: {
  value: string
  label: string
  detail: string
}) {
  return (
    <article className="surface-card card-hover flex h-full flex-col justify-between gap-6 p-8 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
        <svg className="w-12 h-12 text-[color:var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      </div>
      <div>
        <p className="font-display text-4xl text-[color:var(--ink-strong)] sm:text-5xl group-hover:text-gradient-accent transition-all duration-300">{value}</p>
        <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--accent-secondary)]">
          {label}
        </p>
      </div>
      <p className="text-sm leading-relaxed text-[color:var(--muted)]">{detail}</p>
    </article>
  )
}

export function ToolPreviewCard({ tool }: { tool: CalculatorPreview }) {
  const { t } = useLanguage()

  return (
    <Link href={`/tools/${tool.id}`} className="group surface-card card-hover flex h-full flex-col gap-6 p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center mb-4 text-[color:var(--ink-strong)] group-hover:text-[color:var(--accent)] transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-display text-2xl text-[color:var(--ink-strong)]">{t(`calc.${tool.id}.title`)}</h3>
        </div>
        <span className="glass-panel px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--accent)] shrink-0 rounded-full border border-[color:var(--accent)]/20 shadow-[0_0_10px_rgba(110,231,183,0.1)]">
          {t(`calc.${tool.id}.stat`)}
        </span>
      </div>

      <p className="text-[15px] leading-relaxed text-[color:var(--muted-strong)]">{t(`calc.${tool.id}.description`)}</p>

      <div className="mt-auto pt-4 border-t border-[color:var(--line)]">
        <p className="text-[13px] leading-relaxed text-[color:var(--ink)] opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-2">
          <span className="text-[color:var(--accent)]">→</span> {t(`calc.${tool.id}.detail`)}
        </p>
      </div>
    </Link>
  )
}

export function LearningTrackCard({ track }: { track: LearningTrack }) {
  const { t } = useLanguage()
  const firstGuideSlug = track.relatedGuideSlugs[0]

  return (
    <Link href={`/learn/${firstGuideSlug}`} className="group surface-card card-hover h-full p-8 flex flex-col">
      <div className="mb-6 flex justify-between items-center bg-transparent">
        <span className="inline-flex py-1 px-3 glass-panel rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--accent-secondary)]">
          {t('card.module')}
        </span>
        <svg className="w-5 h-5 text-[color:var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>
      <h3 className="font-display text-2xl text-[color:var(--ink-strong)] mb-3 group-hover:text-gradient-accent transition-all duration-300">{t(`track.${track.slug}.title`)}</h3>
      <p className="text-[15px] leading-relaxed text-[color:var(--muted-strong)] flex-1">{t(`track.${track.slug}.description`)}</p>
      <div className="mt-6 pt-5 border-t border-[color:var(--line)]">
        <p className="text-[13px] leading-relaxed text-[color:var(--ink)] bg-[color:var(--accent)]/5 rounded-lg p-3 border border-[color:var(--accent)]/10">
          <span className="font-bold text-[color:var(--accent)] block mb-1">{t('card.signal')}</span>
          {t(`track.${track.slug}.signal`)}
        </p>
      </div>
    </Link>
  )
}

export function GuideCard({ guide }: { guide: Guide }) {
  const { t } = useLanguage()

  return (
    <Link href={`/learn/${guide.slug}`} className="group surface-card card-hover flex h-full flex-col p-8">
      <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--muted)] mb-5">
        <span className="text-[color:var(--accent-secondary)] px-2 py-1 rounded-md glass-panel border border-[color:var(--accent-secondary)]/20 shadow-[0_0_8px_rgba(14,165,233,0.15)]">{t(`guide.${guide.slug}.category`)}</span>
        <span className="h-1 w-1 rounded-full bg-[color:var(--line-strong)]" />
        <span>T-{t(`guide.${guide.slug}.readTime`)}</span>
      </div>
      <h3 className="font-display text-xl leading-snug text-[color:var(--ink-strong)] mb-3 group-hover:text-gradient-accent">{t(`guide.${guide.slug}.title`)}</h3>
      <p className="text-[15px] leading-relaxed text-[color:var(--muted-strong)] line-clamp-3 mb-6">{t(`guide.${guide.slug}.excerpt`)}</p>
      <div className="mt-auto flex items-center justify-between text-sm font-semibold border-t border-[color:var(--line)] pt-4">
        <span className="text-[color:var(--ink-strong)] group-hover:text-[color:var(--accent)] transition-colors">{t('card.initiateDownload')}</span>
        <svg className="w-5 h-5 text-[color:var(--muted)] group-hover:text-[color:var(--accent)] transition-all duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </div>
    </Link>
  )
}

export function PlaybookPanel({ playbook }: { playbook: Playbook }) {
  const { t } = useLanguage()

  return (
    <article className="surface-card card-hover p-10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/20 to-purple-500/0 rounded-full blur-[80px] -z-10" />
      <div className="max-w-3xl">
        <div className="mb-6">
          <span className="inline-flex py-1 px-3 glass-panel rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-[#818cf8] border border-[#818cf8]/20 shadow-[0_0_12px_rgba(129,140,248,0.2)]">
            {t('playbook.badge')}
          </span>
        </div>
        <h3 className="font-display text-3xl leading-tight text-[color:var(--ink-strong)] mb-4">
          {t(`playbook.${playbook.slug}.title`)}
        </h3>
        <p className="text-lg leading-relaxed text-[color:var(--ink)]">{t(`playbook.${playbook.slug}.question`)}</p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[color:var(--line)] glass-panel hover:bg-white/5 transition-colors p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-gray-400 to-gray-600" />
          <span className="inline-block rounded border border-[color:var(--line-strong)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--muted)] mb-4 bg-black/20">
            {t('playbook.trajectoryA')}
          </span>
          <h4 className="font-display text-2xl text-[color:var(--ink-strong)]">{t(`playbook.${playbook.slug}.optionA.title`)}</h4>
          <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--muted-strong)]">{t(`playbook.${playbook.slug}.optionA.winsWhen`)}</p>
        </div>

        <div className="rounded-2xl border border-[color:var(--accent)]/50 bg-[#061019] shadow-[0_0_30px_rgba(14,165,233,0.15)] p-8 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[color:var(--accent)] to-[color:var(--accent-secondary)]" />
          <span className="inline-block rounded border border-[color:var(--accent)]/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--accent)] mb-4 bg-[color:var(--accent)]/10 shadow-[0_0_10px_rgba(110,231,183,0.2)]">
            {t('playbook.trajectoryB')}
          </span>
          <h4 className="font-display text-2xl text-[color:var(--ink-strong)]">{t(`playbook.${playbook.slug}.optionB.title`)}</h4>
          <p className="mt-3 text-[15px] leading-relaxed text-blue-100/70">{t(`playbook.${playbook.slug}.optionB.winsWhen`)}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] p-6 shadow-inner">
          <div className="flex items-center gap-3 mb-4 border-b border-[color:var(--line)] pb-3">
            <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
              <svg className="w-4 h-4 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--muted)]">
              {t('playbook.anomalies')}
            </p>
          </div>
          <ul className="space-y-3">
            {playbook.watchouts.map((_, i) => (
              <li key={i} className="text-[14px] leading-relaxed text-[color:var(--muted-strong)] flex items-start gap-2">
                <span className="text-[color:var(--line-strong)] mt-0.5">•</span>
                {t(`playbook.${playbook.slug}.watchout.${i}`)}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[color:var(--accent-secondary)]/30 bg-gradient-to-b from-[color:var(--accent-secondary)]/5 to-transparent p-6 shadow-inner">
          <div className="flex items-center gap-3 mb-4 border-b border-[color:var(--accent-secondary)]/20 pb-3">
            <div className="w-8 h-8 rounded-full bg-[color:var(--accent-secondary)]/10 flex items-center justify-center border border-[color:var(--accent-secondary)]/20">
              <svg className="w-4 h-4 text-[color:var(--accent-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--accent-secondary)]">
              {t('playbook.execution')}
            </p>
          </div>
          <ul className="space-y-3">
            {playbook.nextMoves.map((_, i) => (
              <li key={i} className="text-[14px] leading-relaxed text-[color:var(--muted-strong)] flex items-start gap-2">
                <span className="text-[color:var(--accent-secondary)] mt-0.5 font-mono text-xs">{i+1}.</span>
                {t(`playbook.${playbook.slug}.nextMove.${i}`)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export function PrincipleCard({ principle, index }: { principle: MethodologyPrinciple; index: number }) {
  const { t } = useLanguage()

  return (
    <article className="surface-card card-hover h-full p-8 group overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--accent)]/0 via-transparent to-[color:var(--accent-secondary)]/5 group-hover:to-[color:var(--accent-secondary)]/10 transition-colors" />
      <div className="mb-6 relative z-10">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[color:var(--accent)] to-[color:var(--accent-secondary)] text-white text-xl font-display shadow-[0_0_20px_rgba(110,231,183,0.4)]">
          {t(`principle.${index}.title`).charAt(0)}
        </span>
      </div>
      <h3 className="font-display text-2xl text-[color:var(--ink-strong)] relative z-10">{t(`principle.${index}.title`)}</h3>
      <p className="mt-4 text-[15px] leading-relaxed text-[color:var(--muted-strong)] relative z-10">{t(`principle.${index}.body`)}</p>
    </article>
  )
}
