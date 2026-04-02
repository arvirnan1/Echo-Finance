export type LearningTrack = {
  slug: string
  title: string
  description: string
  signal: string
  heroCopy: string
  relatedGuideSlugs: string[]
  relatedToolIds: string[]
  priorityAudience: string
  startHere: string
}

export const learningTracks: LearningTrack[] = [
  {
    slug: 'cash-flow-clarity',
    title: 'Cash flow clarity',
    description: 'Build a budgeting system you can sustain even when income or spending is lumpy.',
    signal: 'Weekly spending lanes beat vague monthly guilt.',
    heroCopy:
      'Start here if day-to-day money decisions feel noisy. This track helps you define fixed costs, protect future savings, and reset the budget without starting from scratch every month.',
    relatedGuideSlugs: ['budget-system', 'annual-money-review'],
    relatedToolIds: ['budget-split', 'loan-payment'],
    priorityAudience: 'Clarity seekers who need structure without spreadsheet overload.',
    startHere: 'Start with the budget system guide, then pressure-test your monthly split.',
  },
  {
    slug: 'safety-buffer',
    title: 'Safety buffer',
    description: 'Decide how much cash reserve is enough before chasing every other goal.',
    signal: 'Emergency cash should absorb shocks, not idle forever without a role.',
    heroCopy:
      'Start here if uncertainty is the main stressor. This track helps you translate essentials into runway, choose a target that fits your volatility, and avoid mixing emergency cash with long-term investing.',
    relatedGuideSlugs: ['emergency-fund', 'debt-payoff'],
    relatedToolIds: ['emergency-fund', 'debt-payoff'],
    priorityAudience: 'Households balancing resilience with progress on debt or investing.',
    startHere: 'Use the emergency fund calculator to compare three, six, and nine months of cover.',
  },
  {
    slug: 'debt-acceleration',
    title: 'Debt acceleration',
    description: 'Reduce interest drag by knowing exactly when extra payments change the math.',
    signal: 'Interest rate and payoff horizon matter more than motivation alone.',
    heroCopy:
      'Start here if you already know the debt you want to attack. This track focuses on payment viability, interest saved, and how to keep acceleration from breaking the rest of your cash flow.',
    relatedGuideSlugs: ['debt-payoff', 'emergency-fund'],
    relatedToolIds: ['debt-payoff', 'loan-payment'],
    priorityAudience: 'Scenario modelers trying to cut payoff time without creating new fragility.',
    startHere: 'Compare your baseline payment with a realistic extra payment before committing to a bigger number.',
  },
  {
    slug: 'growth-habits',
    title: 'Growth habits',
    description: 'Use automation and compounding to make progress even when markets feel noisy.',
    signal: 'Consistency usually matters more than perfect timing for first-time investors.',
    heroCopy:
      'Start here if you want to build confidence in long-term investing basics. This track ties contribution habits to compounding so you can understand what time and consistency are doing for you.',
    relatedGuideSlugs: ['savings-habits', 'retirement-basics'],
    relatedToolIds: ['savings-growth', 'retirement-target'],
    priorityAudience: 'Learners moving from saving cash to building long-term investing habits.',
    startHere: 'Model a base-case contribution and then stress-test conservative vs optimistic return assumptions.',
  },
  {
    slug: 'retirement-readiness',
    title: 'Retirement readiness',
    description: 'Turn a distant target into present-day contributions and milestones you can track.',
    signal: 'A portfolio goal is easier to act on than a vague retirement age alone.',
    heroCopy:
      'Start here if retirement still feels abstract. This track turns lifestyle goals into a target number and shows what your current pace may produce if you stay consistent.',
    relatedGuideSlugs: ['retirement-basics', 'savings-habits'],
    relatedToolIds: ['retirement-target', 'savings-growth'],
    priorityAudience: 'Trust-driven planners who want visible assumptions behind retirement shortcuts.',
    startHere: 'Set a rough spending target first, then use the calculator to see whether your current contribution pace closes the gap.',
  },
  {
    slug: 'annual-money-resets',
    title: 'Annual money resets',
    description: 'Review costs, goals, insurance, and automation at least once a year.',
    signal: 'Small financial drift compounds unless you deliberately reset the system.',
    heroCopy:
      'Start here if your money system has become stale. This track helps you review recurring costs, redirect raises, and update savings goals so old assumptions stop driving new decisions.',
    relatedGuideSlugs: ['annual-money-review', 'budget-system'],
    relatedToolIds: ['budget-split', 'emergency-fund', 'loan-payment'],
    priorityAudience: 'Returning learners who need a structured financial review rather than a brand-new plan.',
    startHere: 'Run a quick reset of your budget split and emergency runway before changing long-term goals.',
  },
]

export function getTrackBySlug(slug: string) {
  return learningTracks.find((track) => track.slug === slug)
}
