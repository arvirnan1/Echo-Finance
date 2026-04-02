"use client";

import Link from "next/link";
import { siteData } from "@/data/site";
import {
  SectionHeading,
  MetricCard,
  ToolPreviewCard,
  LearningTrackCard,
  GuideCard,
} from "@/components/marketing";
import { JsonLd } from "@/components/json-ld";
import { motion } from "framer-motion";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Echo Finance",
  url: "https://echofinance.app",
  description:
    "Free personal finance calculators, structured guides, and playbooks.",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://echofinance.app/tools?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.1, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const },
  }),
};

export default function HomePage() {
  return (
    <>
      <div className="bg-mesh" />
      <JsonLd data={homeJsonLd} />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-24 px-6 min-h-[90vh] flex flex-col justify-center overflow-hidden">
        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="max-w-3xl">
            <motion.div
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[color:var(--line-strong)] glass-panel mb-8 shadow-lg"
            >
              <span className="w-2 h-2 rounded-full bg-[color:var(--accent)] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-[color:var(--ink-strong)]">
                Next-Gen Finance
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="text-[clamp(3rem,8vw,5.5rem)] font-display text-[color:var(--ink-strong)] leading-[1.05] tracking-tight mb-8"
            >
              Master your capital. <br />
              <span className="text-gradient-accent">Defy gravity.</span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="text-lg md:text-xl text-[color:var(--muted-strong)] leading-relaxed mb-12 max-w-xl"
            >
              Echo Finance delivers aerospace-grade calculators and precision-engineered guides to elevate your financial trajectory. No noise. Just velocity.
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="flex flex-wrap gap-4"
            >
              <Link href="/tools" className="button-primary">
                Engage Systems
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href="/learn" className="button-secondary">
                View Flight Manuals
              </Link>
            </motion.div>
          </div>

          <motion.div
            custom={5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-24"
          >
            {siteData.metrics.map((m) => (
              <MetricCard key={m.label} {...m} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CALCULATORS SECTION */}
      <section className="relative py-24 md:py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-6xl mx-auto"
        >
          <SectionHeading
            eyebrow="Instruments"
            title="Precision Calculators."
            description="Client-side execution, instant feedback loops, and pure computational power for your exact scenarios."
            actionHref="/tools"
            actionLabel="Initialize All"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {siteData.calculators.map((calc) => (
              <ToolPreviewCard key={calc.id} tool={calc} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* LEARNING / GUIDES SECTION */}
      <section className="relative py-24 md:py-32 px-6 border-y border-[color:var(--line)] glass-panel">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent)]" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-6xl mx-auto relative z-10"
        >
          <SectionHeading
            eyebrow="Intelligence"
            title="Strategic Frameworks."
            description="Accelerate your knowledge with structured intelligence briefings detailing fundamental mechanics."
            actionHref="/learn"
            actionLabel="Access Database"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {siteData.learningTracks.map((track) => (
              <LearningTrackCard key={track.title} track={track} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* FEATURED GUIDES */}
      <section className="relative py-24 md:py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-6xl mx-auto"
        >
          <SectionHeading
            eyebrow="Logs"
            title="Mission Briefings."
            description="Top-tier operational playbooks for handling debt, maximizing yields, and securing future staging grounds."
            actionHref="/learn"
            actionLabel="View All Logs"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {siteData.guides.slice(0, 3).map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* METHODOLOGY SECTION */}
      <section className="relative py-40 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#020205] -z-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(14,165,233,0.1),transparent_50%)] -z-10 pointer-events-none" />
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl glass-panel mb-8 shadow-[0_0_40px_rgba(110,231,183,0.2)]"
          >
            <svg className="w-8 h-8 text-[color:var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </motion.div>
          
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-display text-[color:var(--ink-strong)] leading-tight tracking-tight mb-6">
            Transparent Architecture.
          </h2>
          <p className="text-lg md:text-xl text-[color:var(--muted-strong)] leading-relaxed mb-10">
            Open-source assumptions, explicit playbooks, and structural integrity built into every calculation. We do not obscurate the math.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/playbooks" className="button-primary">
              Core Directives
            </Link>
            <Link href="/methodology" className="button-secondary">
              Review Specs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
