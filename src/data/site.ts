import { calculatorPreviews } from './content/calculators'
import { guides, getGuideBySlug } from './content/guides'
import { learningTracks, getTrackBySlug } from './content/tracks'
import { playbooks } from './content/playbooks'
import {
  methodologyPrinciples,
  assumptionRows,
  calculatorMethodologies,
  getMethodologyByCalculatorId,
} from './content/methodology'

export type NavItem = {
  href: string
  label: string
}

export type HomeMetric = {
  value: string
  label: string
  detail: string
}

export const siteName = 'Echo Finance'

export const navItems: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/tools', label: 'Tools' },
  { href: '/learn', label: 'Learn' },
  { href: '/playbooks', label: 'Playbooks' },
  { href: '/methodology', label: 'Methodology' },
]

export const homeMetrics: HomeMetric[] = [
  {
    value: '06',
    label: 'Practical tools',
    detail: 'Budget, safety, debt, investing, retirement, and loan decisions in one place.',
  },
  {
    value: '06',
    label: 'Learning tracks',
    detail: 'A focused library built around cash flow, resilience, debt, and long-term growth.',
  },
  {
    value: '0',
    label: 'Accounts required',
    detail: 'Inputs stay in the browser so visitors can model scenarios without signing in.',
  },
]

export { calculatorPreviews, type CalculatorPreview } from './content/calculators'
export {
  guides,
  getGuideBySlug,
  type Guide,
  type GuideStep,
  type GuideFaq,
  type RelatedTool,
  type GuideVisualization,
} from './content/guides'
export { learningTracks, getTrackBySlug, type LearningTrack } from './content/tracks'
export { playbooks, type Playbook } from './content/playbooks'
export {
  methodologyPrinciples,
  assumptionRows,
  calculatorMethodologies,
  getMethodologyByCalculatorId,
  type MethodologyPrinciple,
  type AssumptionRow,
  type CalculatorMethodology,
} from './content/methodology'

export const siteData = {
  siteName,
  navItems,
  metrics: homeMetrics,
  calculators: calculatorPreviews,
  learningTracks,
  guides,
  playbooks,
  methodologyPrinciples,
  assumptionRows,
  calculatorMethodologies,
}

export function getCalculatorBySlug(slug: string) {
  return calculatorPreviews.find((calculator) => calculator.id === slug)
}

export function getGuidesBySlugs(slugs: string[]) {
  return slugs
    .map((slug) => getGuideBySlug(slug))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide))
}

export function getCalculatorsByIds(ids: string[]) {
  return ids
    .map((id) => getCalculatorBySlug(id))
    .filter((calculator): calculator is NonNullable<typeof calculator> => Boolean(calculator))
}
