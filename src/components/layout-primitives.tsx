import { tokens } from '../lib/tokens'

type ContainerProps = {
  children: React.ReactNode
  className?: string
  size?: 'default' | 'narrow' | 'wide'
}

export function Container({ children, className = '', size = 'default' }: ContainerProps) {
  const maxWidths = {
    default: '1200px',
    narrow: '800px',
    wide: '1400px',
  }

  return (
    <div
      className={className}
      style={{
        width: '100%',
        maxWidth: maxWidths[size],
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingLeft: tokens.spacing[5],
        paddingRight: tokens.spacing[5],
      }}
    >
      {children}
    </div>
  )
}

type PageShellProps = {
  children: React.ReactNode
  className?: string
}

export function PageShell({ children, className = '' }: PageShellProps) {
  return (
    <main
      className={className}
      style={{
        minHeight: '100vh',
      }}
    >
      {children}
    </main>
  )
}

type PageHeroProps = {
  eyebrow?: string
  title: string
  description?: string
  children?: React.ReactNode
  className?: string
  align?: 'left' | 'center'
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  className = '',
  align = 'left',
}: PageHeroProps) {
  const textAlign = align === 'center' ? 'center' : 'left'
  const marginAuto = align === 'center' ? { marginLeft: 'auto', marginRight: 'auto' } : {}

  return (
    <section
      className={className}
      style={{
        paddingTop: tokens.spacing[16],
        paddingBottom: tokens.spacing[16],
        textAlign,
      }}
    >
      {eyebrow && (
        <p
          className="eyebrow"
          style={{
            marginBottom: tokens.spacing[3],
          }}
        >
          {eyebrow}
        </p>
      )}
      <h1
        className="font-display"
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          marginBottom: description ? tokens.spacing[4] : 0,
          textAlign,
        }}
      >
        {title}
      </h1>
      {description && (
        <p
          style={{
            fontSize: '1.125rem',
            lineHeight: 1.6,
            color: tokens.color.muted,
            maxWidth: '640px',
            ...marginAuto,
          }}
        >
          {description}
        </p>
      )}
      {children}
    </section>
  )
}

type CardGridProps = {
  children: React.ReactNode
  columns?: 2 | 3 | 4
  className?: string
  gap?: keyof typeof tokens.spacing
}

export function CardGrid({ children, columns = 3, className = '', gap = 6 }: CardGridProps) {
  return (
    <div
      className={`card-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${columns} ${className}`}
      style={{
        display: 'grid',
        gap: tokens.spacing[gap],
      }}
    >
      {children}
    </div>
  )
}

type SectionProps = {
  children: React.ReactNode
  className?: string
  background?: 'default' | 'raised' | 'soft'
  paddingY?: keyof typeof tokens.spacing
}

export function Section({
  children,
  className = '',
  background = 'default',
  paddingY = 16,
}: SectionProps) {
  const bgColors = {
    default: tokens.color.surface,
    raised: tokens.color.surfaceRaised,
    soft: tokens.color.panelSoft,
  }

  return (
    <section
      className={className}
      style={{
        background: bgColors[background],
        paddingTop: tokens.spacing[paddingY],
        paddingBottom: tokens.spacing[paddingY],
      }}
    >
      {children}
    </section>
  )
}