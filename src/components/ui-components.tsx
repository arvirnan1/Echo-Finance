import Link from "next/link";

type SidebarCardProps = {
  title?: string;
  children: React.ReactNode;
  variant?: "raised" | "default";
};

export function SidebarCard({ title, children, variant = "raised" }: SidebarCardProps) {
  return (
    <div
      className="rounded-2xl border border-[color:var(--line)] p-5"
      style={{
        background: variant === "raised" ? "var(--surface-raised)" : "var(--surface)",
      }}
    >
      {title && (
        <p
          className="mb-4 text-[11px] font-semibold uppercase tracking-[0.1em]"
          style={{ color: "var(--muted)" }}
        >
          {title}
        </p>
      )}
      {children}
    </div>
  );
}

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="mb-5 flex items-center gap-2 text-[13px]" style={{ color: "var(--muted)" }}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span>/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="font-medium transition-colors hover:text-[color:var(--ink)]"
              style={{ color: "var(--muted)" }}
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold" style={{ color: "var(--ink)" }}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

type HeroSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  background?: "raised" | "default" | "gradient";
};

export function HeroSection({ eyebrow, title, description, children, background = "raised" }: HeroSectionProps) {
  const backgrounds = {
    raised: "var(--surface-raised)",
    default: "var(--surface)",
    gradient: "linear-gradient(160deg, #0c1425 0%, #142030 100%)",
  };

  return (
    <section
      style={{
        background: backgrounds[background],
        padding: "80px 24px 72px",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {eyebrow && (
          <span
            className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]"
            style={{
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.15)",
              color: "var(--accent)",
            }}
          >
            {eyebrow}
          </span>
        )}
        <h1
          className="font-display mb-4"
          style={{
            fontSize: "clamp(36px, 5vw, 56px)",
            color: background === "gradient" ? "white" : "var(--ink-strong)",
          }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="text-lg"
            style={{
              color: background === "gradient" ? "#94a3b8" : "var(--muted)",
              maxWidth: 580,
              lineHeight: 1.7,
            }}
          >
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

type InfoBadgeProps = {
  children: React.ReactNode;
  href?: string;
  showArrow?: boolean;
};

export function InfoBadge({ children, href, showArrow = true }: InfoBadgeProps) {
  const content = (
    <span className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "var(--accent)" }}>
      {children}
      {showArrow && <span>→</span>}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="hover:opacity-80 transition-opacity">
        {content}
      </Link>
    );
  }

  return content;
}

type CategoryPillProps = {
  children: React.ReactNode;
  variant?: "default" | "outline";
};

export function CategoryPill({ children, variant = "default" }: CategoryPillProps) {
  if (variant === "outline") {
    return (
      <span
        className="text-[11px] font-semibold uppercase tracking-[0.1em]"
        style={{ color: "var(--accent)" }}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className="inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]"
      style={{
        background: "rgba(16, 185, 129, 0.1)",
        color: "var(--accent)",
      }}
    >
      {children}
    </span>
  );
}

type MetricItemProps = {
  label: string;
  detail: string;
};

export function MetricItem({ label, detail }: MetricItemProps) {
  return (
    <div className="mb-4 last:mb-0">
      <p className="text-[15px] font-semibold" style={{ color: "var(--ink)" }}>
        {label}
      </p>
      <p className="mt-1 text-[13px] leading-relaxed" style={{ color: "var(--muted-strong)" }}>
        {detail}
      </p>
    </div>
  );
}

type TakeawayItemProps = {
  number: number;
  text: string;
};

export function TakeawayItem({ number, text }: TakeawayItemProps) {
  return (
    <div className="flex gap-3">
      <span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
        style={{
          background: "rgba(16,185,129,0.12)",
          color: "var(--accent)",
        }}
      >
        {number}
      </span>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted-strong)" }}>
        {text}
      </p>
    </div>
  );
}

type RelatedLinkProps = {
  label: string;
  href: string;
};

export function RelatedLink({ label, href }: RelatedLinkProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-1.5 text-sm font-semibold transition-colors hover:gap-2.5"
      style={{ color: "var(--accent)" }}
    >
      {label}
      <span>→</span>
    </Link>
  );
}
