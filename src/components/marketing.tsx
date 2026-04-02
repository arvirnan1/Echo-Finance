import Link from 'next/link'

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
    <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display text-3xl text-[color:var(--ink-strong)] sm:text-4xl">
          {title}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[color:var(--muted-strong)] sm:text-lg">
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
    <article className="surface-card card-hover flex h-full flex-col justify-between gap-5 p-6">
      <div>
        <p className="font-display text-4xl text-[color:var(--ink-strong)] sm:text-5xl">{value}</p>
        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
          {label}
        </p>
      </div>
      <p className="text-sm leading-relaxed text-[color:var(--muted-strong)]">{detail}</p>
    </article>
  )
}

export function ToolPreviewCard({ tool }: { tool: CalculatorPreview }) {
  return (
    <Link href={`/tools/${tool.id}`} className="group surface-card card-hover flex h-full flex-col gap-5 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow !mb-2">Tool</p>
          <h3 className="font-display text-xl text-[color:var(--ink-strong)]">{tool.title}</h3>
        </div>
        <span className="rounded-full border border-[color:var(--line-strong)] bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)] shrink-0">
          {tool.stat}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-[color:var(--muted-strong)]">{tool.description}</p>

      <div className="mt-auto rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel-soft)] p-4">
        <p className="text-sm leading-relaxed text-[color:var(--ink)]">{tool.detail}</p>
      </div>
    </Link>
  )
}

export function LearningTrackCard({ track }: { track: LearningTrack }) {
  return (
    <article className="surface-card card-hover h-full p-6">
      <div className="mb-4">
        <span className="inline-block rounded-full bg-[color:var(--accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--accent)]">
          Track
        </span>
      </div>
      <h3 className="font-display text-xl text-[color:var(--ink-strong)]">{track.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted-strong)]">{track.description}</p>
      <div className="mt-5 rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-soft)] p-4">
        <p className="text-sm leading-relaxed text-[color:var(--ink)]">{track.signal}</p>
      </div>
    </article>
  )
}

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link href={`/learn/${guide.slug}`} className="group surface-card card-hover flex h-full flex-col gap-4 p-6">
      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
        <span className="text-[color:var(--accent)]">{guide.category}</span>
        <span className="h-1 w-1 rounded-full bg-[color:var(--line-strong)]" />
        <span>{guide.readTime}</span>
      </div>
      <h3 className="font-display text-xl leading-snug text-[color:var(--ink-strong)]">{guide.title}</h3>
      <p className="text-sm leading-relaxed text-[color:var(--muted-strong)]">{guide.excerpt}</p>
      <div className="mt-auto flex items-center justify-between text-sm font-semibold">
        <span className="text-[color:var(--ink)]">Read guide</span>
        <span className="text-[color:var(--accent)] transition-transform duration-300 group-hover:translate-x-1">→</span>
      </div>
    </Link>
  )
}

export function PlaybookPanel({ playbook }: { playbook: Playbook }) {
  return (
    <article className="surface-card card-hover p-8">
      <div className="max-w-3xl">
        <div className="mb-4">
          <span className="inline-block rounded-full bg-[color:var(--accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--accent)]">
            Playbook
          </span>
        </div>
        <h3 className="font-display text-2xl leading-tight text-[color:var(--ink-strong)]">
          {playbook.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-[color:var(--muted-strong)]">{playbook.question}</p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[color:var(--line-strong)] bg-white/80 p-6 shadow-sm">
          <span className="inline-block rounded-full bg-[color:var(--muted)]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[color:var(--muted)] mb-3">
            Option A
          </span>
          <h4 className="font-display text-xl text-[color:var(--ink-strong)]">{playbook.optionA.title}</h4>
          <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted-strong)]">{playbook.optionA.winsWhen}</p>
        </div>

        <div className="rounded-2xl border border-[color:var(--ink)] bg-[linear-gradient(160deg,#0c1425,#142030)] p-6 text-white shadow-lg">
          <span className="inline-block rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/70 mb-3">
            Option B
          </span>
          <h4 className="font-display text-xl text-white">{playbook.optionB.title}</h4>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{playbook.optionB.winsWhen}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-soft)] p-5">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-[color:var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
              Watchouts
            </p>
          </div>
          <div className="space-y-2">
            {playbook.watchouts.map((item) => (
              <p key={item} className="text-sm leading-relaxed text-[color:var(--muted-strong)]">
                {item}
              </p>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[color:var(--line)] bg-[color:var(--panel-soft)] p-5">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-[color:var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
              Next moves
            </p>
          </div>
          <div className="space-y-2">
            {playbook.nextMoves.map((item) => (
              <p key={item} className="text-sm leading-relaxed text-[color:var(--muted-strong)]">
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export function PrincipleCard({ principle }: { principle: MethodologyPrinciple }) {
  return (
    <article className="surface-card card-hover h-full p-6">
      <div className="mb-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[linear-gradient(135deg,var(--accent),var(--accent-secondary))] text-white text-sm font-bold">
          {principle.title.charAt(0)}
        </span>
      </div>
      <h3 className="font-display text-lg text-[color:var(--ink-strong)]">{principle.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted-strong)]">{principle.body}</p>
    </article>
  )
}
