export type GuideStep = {
  title: string
  body: string
}

export type GuideFaq = {
  question: string
  answer: string
}

export type RelatedTool = {
  id: string
  label: string
  href: string
}

export type GuideVisualization = {
  type: 'savingsProjection'
  title: string
  description: string
}

export type Guide = {
  slug: string
  category: string
  readTime: string
  title: string
  excerpt: string
  summary: string
  keyTakeaways: string[]
  steps: GuideStep[]
  metrics: {
    label: string
    detail: string
  }[]
  relatedTools: RelatedTool[]
  primaryToolId: string
  relatedGuideSlugs: string[]
  trackSlugs: string[]
  visualization?: GuideVisualization
  faqs: GuideFaq[]
}

export const guides: Guide[] = [
  {
    slug: 'budget-system',
    category: 'Budgeting',
    readTime: '6 min read',
    title: 'Build a budget system that survives real life',
    excerpt:
      'Move beyond ideal percentages and turn income into weekly guardrails, fixed costs, and automatic transfers.',
    summary:
      'A durable budget is a cash-flow design problem. The goal is not to win every category every month. The goal is to create spending lanes and automations that still work when life gets noisy.',
    keyTakeaways: [
      'Start with after-tax income and recurring bills, not aspirational goals.',
      'Separate fixed costs, flexible spending, and future transfers so each job has a clear lane.',
      'Convert monthly targets into weekly checkpoints to reduce overspending late in the month.',
    ],
    steps: [
      {
        title: 'Anchor fixed costs first',
        body: 'List housing, utilities, transport, debt minimums, subscriptions, and insurance before anything else. This is the foundation that tells you how much flexibility is actually left.',
      },
      {
        title: 'Set one flexible spending pool',
        body: 'Group groceries, dining, shopping, and personal spending into a simpler weekly pool if detailed categories feel hard to maintain. Simpler systems are easier to follow consistently.',
      },
      {
        title: 'Automate the future lane',
        body: 'Schedule savings, investing, and sinking fund transfers right after income lands so progress happens before discretionary spending expands to fill the gap.',
      },
      {
        title: 'Review once a month, not every hour',
        body: 'Use a short monthly reset to rebalance percentages, cut recurring waste, and update income changes. Good finance systems need maintenance, not obsession.',
      },
    ],
    metrics: [
      {
        label: 'Fixed-cost ratio',
        detail: 'A rising fixed-cost ratio usually makes the entire budget fragile, especially if income varies.',
      },
      {
        label: 'Savings rate',
        detail: 'Track the share of income directed to future goals so progress is visible even before balances get large.',
      },
      {
        label: 'Weekly variable spend',
        detail: 'Weekly pacing is often more useful than one monthly number when lifestyle spending is the main leak.',
      },
    ],
    relatedTools: [
      { id: 'budget-split', label: 'Budget split calculator', href: '/tools/budget-split' },
      { id: 'emergency-fund', label: 'Emergency fund calculator', href: '/tools/emergency-fund' },
    ],
    primaryToolId: 'budget-split',
    relatedGuideSlugs: ['annual-money-review', 'emergency-fund'],
    trackSlugs: ['cash-flow-clarity', 'annual-money-resets'],
    faqs: [
      {
        question: 'Should every month match the exact target percentages?',
        answer: 'No. Percentages are guide rails, not moral scores. Use them to see direction over time and adjust when your fixed costs or priorities change.',
      },
      {
        question: 'What if my income changes every month?',
        answer: 'Base the plan on a conservative income floor, then assign variable income to catch-up savings, taxes, and irregular expenses before lifestyle upgrades.',
      },
      {
        question: 'Is a detailed category budget better than a simple one?',
        answer: 'Only if you will maintain it. A simpler system that you review regularly is more useful than a detailed one that collapses after two weeks.',
      },
    ],
  },
  {
    slug: 'emergency-fund',
    category: 'Savings',
    readTime: '5 min read',
    title: 'Size your emergency fund around risk, not fear',
    excerpt:
      'Use monthly burn rate, job stability, and current reserves to set a buffer that is protective without becoming aimless idle cash.',
    summary:
      'Emergency funds are not supposed to solve every future goal. They exist to buy time and decision quality when income drops or unexpected costs appear. The right size depends on how exposed your household is.',
    keyTakeaways: [
      'Start from essential monthly expenses rather than total lifestyle spending.',
      'Three, six, and nine months each fit different levels of income stability and household complexity.',
      'The first milestone matters most because the earliest buffer prevents new debt when life goes sideways.',
    ],
    steps: [
      {
        title: 'Define essential burn rate',
        body: 'Count housing, groceries, transport, insurance, debt minimums, healthcare, and core utilities. Ignore optional lifestyle categories for this calculation.',
      },
      {
        title: 'Match cushion to volatility',
        body: 'More volatile income, fewer support systems, or higher dependence on one earner typically justify a larger emergency target.',
      },
      {
        title: 'Sequence the milestones',
        body: 'Build one month first, then three, then move toward six or more if your risk profile calls for it. Milestones reduce overwhelm and create visible momentum.',
      },
      {
        title: 'Keep the money liquid',
        body: 'Emergency cash should live somewhere safe and quickly accessible. Its main job is availability, not maximum return.',
      },
    ],
    metrics: [
      {
        label: 'Essential burn',
        detail: 'This is the monthly number your reserve is designed to replace.',
      },
      {
        label: 'Months of runway',
        detail: 'Runway helps you compare current savings with the level of uncertainty in your life today.',
      },
      {
        label: 'Time to target',
        detail: 'Use the monthly contribution pace to estimate when your buffer becomes fully operational.',
      },
    ],
    relatedTools: [
      { id: 'emergency-fund', label: 'Emergency fund calculator', href: '/tools/emergency-fund' },
      { id: 'savings-growth', label: 'Savings growth calculator', href: '/tools/savings-growth' },
    ],
    primaryToolId: 'emergency-fund',
    relatedGuideSlugs: ['debt-payoff', 'annual-money-review'],
    trackSlugs: ['safety-buffer', 'annual-money-resets'],
    faqs: [
      {
        question: 'Should I invest before my emergency fund is complete?',
        answer: 'That depends on your debt costs, employer match opportunities, and household stability. In most cases, a starter reserve should exist before heavy investing begins.',
      },
      {
        question: 'Can I count a credit card as part of my emergency plan?',
        answer: 'Credit can provide short-term access, but it does not replace cash. Borrowing during a crisis can turn one problem into two.',
      },
      {
        question: 'Where should the fund live?',
        answer: 'Prioritize low-risk, accessible accounts with minimal friction. The right account is the one you can reach quickly without exposing the money to market swings.',
      },
    ],
  },
  {
    slug: 'debt-payoff',
    category: 'Debt',
    readTime: '7 min read',
    title: 'Accelerate debt payoff without wrecking cash flow',
    excerpt:
      'Know how interest compounds, how long the balance will last, and when extra payments materially change the outcome.',
    summary:
      'Debt payoff works best when the math and the behavior line up. You need enough structure to reduce interest aggressively, but not so much pressure that every surprise sends you back to borrowing.',
    keyTakeaways: [
      'APR, monthly payment, and remaining term tell you more than the balance alone.',
      'Extra payments have the biggest impact when directed to higher-rate debt and applied consistently.',
      'A small reserve and a workable budget often make debt acceleration more sustainable.',
    ],
    steps: [
      {
        title: 'Protect the floor first',
        body: 'Before throwing every spare unit at debt, make sure the budget can handle ordinary disruptions without new borrowing. Otherwise the cycle restarts.',
      },
      {
        title: 'Know the interest drag',
        body: 'Estimate the total interest cost under the current payment plan. Seeing the full cost often clarifies whether an extra monthly payment is worth prioritizing.',
      },
      {
        title: 'Choose your strategy',
        body: 'The avalanche method minimizes interest by prioritizing higher rates first. The snowball method can improve motivation by clearing smaller balances quickly. The best strategy is the one you will actually maintain.',
      },
      {
        title: 'Track the crossover moment',
        body: 'Watch for the point where your balance stops growing and starts shrinking. That moment is when the math and the behavior finally align.',
      },
    ],
    metrics: [
      {
        label: 'Total interest cost',
        detail: 'The full interest paid over the life of the loan is often larger than people expect.',
      },
      {
        label: 'Payoff horizon',
        detail: 'Seeing how many months or years remain can be more motivating than the balance itself.',
      },
      {
        label: 'Extra payment impact',
        detail: 'Every extra dollar toward principal saves more than one dollar of interest on high-APR debt.',
      },
    ],
    relatedTools: [
      { id: 'debt-payoff', label: 'Debt payoff calculator', href: '/tools/debt-payoff' },
      { id: 'budget-split', label: 'Budget split calculator', href: '/tools/budget-split' },
    ],
    primaryToolId: 'debt-payoff',
    relatedGuideSlugs: ['emergency-fund', 'budget-system'],
    trackSlugs: ['debt-acceleration', 'safety-buffer'],
    faqs: [
      {
        question: 'Should I pay off debt before investing?',
        answer: 'It depends on the interest rate, your employer match, and your emotional relationship with debt. In general, paying off high-interest debt before aggressive investing makes sense.',
      },
      {
        question: 'Does the order of multiple debts matter?',
        answer: 'Yes, but the best order is the one you will actually follow. The avalanche method minimizes interest mathematically; the snowball method can improve completion rates.',
      },
      {
        question: 'Should I use a balance-transfer card?',
        answer: 'Balance-transfer cards can reduce interest costs if you can pay off the transferred balance before the promo period ends. They work best when you have a clear payoff plan and the discipline to not add new debt.',
      },
    ],
  },
  {
    slug: 'savings-habits',
    category: 'Investing',
    readTime: '6 min read',
    title: 'Build savings habits that outlast motivation',
    excerpt:
      'Use automation, compounding, and psychological triggers to make consistent progress without requiring willpower every month.',
    summary:
      'Sustainable saving is more about system design than personal discipline. The goal is to make saving the default action rather than a recurring decision you have to make under pressure.',
    keyTakeaways: [
      'Automate transfers right after income arrives so saving happens before spending expands.',
      'Even small monthly amounts grow significantly over long periods when returns compound.',
      'Track progress in terms of time-to-goal rather than absolute balance for better motivation.',
    ],
    steps: [
      {
        title: 'Automate before you can skip',
        body: 'Schedule transfers to occur automatically on paydays. When saving happens before you can spend, you remove the decision fatigue and the opportunity to skip.',
      },
      {
        title: 'Start with any amount',
        body: 'The first meaningful amount matters more for building the habit than waiting for a larger amount you may never reach.',
      },
      {
        title: 'Match your timeline to your goals',
        body: 'Short-term goals need different accounts and less risk than long-term goals. Keeping them separate prevents premature investment of money you need soon.',
      },
      {
        title: 'Review quarterly, not daily',
        body: 'Frequent checking of short-term balances during market dips can trigger panic selling. Quarterly reviews keep long-term goals on track without reactive decisions.',
      },
    ],
    metrics: [
      {
        label: 'Monthly savings rate',
        detail: 'Track what percentage of income is directed to savings and investments each month.',
      },
      {
        label: 'Time to first milestone',
        detail: 'Knowing how long until you reach your first meaningful milestone can maintain momentum.',
      },
      {
        label: 'Compounding years remaining',
        detail: 'The biggest advantage of starting early is the number of years compounding can work.',
      },
    ],
    relatedTools: [
      { id: 'savings-growth', label: 'Savings growth calculator', href: '/tools/savings-growth' },
      { id: 'retirement-target', label: 'Retirement target calculator', href: '/tools/retirement-target' },
    ],
    primaryToolId: 'savings-growth',
    relatedGuideSlugs: ['retirement-basics', 'budget-system'],
    trackSlugs: ['growth-habits', 'retirement-readiness'],
    visualization: {
      type: 'savingsProjection',
      title: 'How contributions and growth stack over time',
      description:
        'This example uses a starting balance of $10,000, a $500 monthly contribution, and a 7% expected return to show how compounding changes over 20 years.',
    },
    faqs: [
      {
        question: 'How much should I save each month?',
        answer: 'A common starting point is 20% of income, but the right amount depends on your goals, income, and existing obligations. The most important thing is to start, even if the amount is small.',
      },
      {
        question: 'Should I prioritize investing or paying off debt?',
        answer: 'For high-interest debt, paying it off usually provides a better guaranteed return than investing. For lower-rate debt or when you have an employer match, the math can favor investing.',
      },
      {
        question: 'How do I stay consistent during market downturns?',
        answer: 'Remember that downturns are when prices are lower and you get more units per dollar. If your timeline is long, staying the course usually wins over selling and waiting.',
      },
    ],
  },
  {
    slug: 'retirement-basics',
    category: 'Retirement',
    readTime: '8 min read',
    title: 'Turn retirement from a vague age into a number',
    excerpt:
      'Translate desired lifestyle spending into a portfolio target, then calculate the monthly contribution gap you need to close.',
    summary:
      'Retirement planning works backward from a desired annual income to a portfolio size, then forward to a monthly savings target. Without this chain, saving feels aimless.',
    keyTakeaways: [
      'The 4% rule provides a rough starting point: multiply desired annual spending by 25 to get a portfolio target.',
      'Your current savings trajectory versus your target gap tells you how much more you need to save monthly.',
      'Starting early matters more than starting perfectly because of compounding.',
    ],
    steps: [
      {
        title: 'Define essential retirement spending',
        body: 'Estimate the annual income you would need in retirement, focusing on essential spending first. Include healthcare, housing, food, and transport before lifestyle upgrades.',
      },
      {
        title: 'Apply the 4% lens',
        body: 'Multiply your desired annual spending by 25 to get a rough portfolio target. A $50,000/year lifestyle needs roughly a $1.25M portfolio.',
      },
      {
        title: 'Project your current trajectory',
        body: 'Use your current savings rate, employer contributions, and expected returns to project your portfolio at your target retirement age.',
      },
      {
        title: 'Close the gap or adjust',
        body: 'If there is a gap between your projected balance and your target, either increase monthly contributions or adjust your retirement lifestyle expectations.',
      },
    ],
    metrics: [
      {
        label: 'Portfolio target',
        detail: 'The amount you need invested to sustainably withdraw your desired annual income.',
      },
      {
        label: 'Monthly gap',
        detail: 'The additional monthly savings needed to close the difference between your trajectory and target.',
      },
      {
        label: 'Years to target',
        detail: 'How many years of current savings behavior until you reach your goal.',
      },
    ],
    relatedTools: [
      { id: 'retirement-target', label: 'Retirement target calculator', href: '/tools/retirement-target' },
      { id: 'savings-growth', label: 'Savings growth calculator', href: '/tools/savings-growth' },
    ],
    primaryToolId: 'retirement-target',
    relatedGuideSlugs: ['savings-habits', 'annual-money-review'],
    trackSlugs: ['retirement-readiness', 'growth-habits'],
    faqs: [
      {
        question: 'Is the 4% rule still valid?',
        answer: 'The 4% rule is a starting heuristic, not a guarantee. Use it as a planning anchor, not a promise.',
      },
      {
        question: 'What if I cannot save enough to reach my target?',
        answer: 'Options include adjusting retirement lifestyle expectations, finding additional income sources, saving more aggressively for a shorter period, or accepting a longer working career.',
      },
      {
        question: 'How do I account for Social Security or pensions?',
        answer: 'Subtract expected Social Security or pension income from your annual spending target before calculating your portfolio need. Keep those assumptions separate so the model stays transparent.',
      },
    ],
  },
  {
    slug: 'annual-money-review',
    category: 'Planning',
    readTime: '5 min read',
    title: 'Run an annual money reset in a weekend',
    excerpt:
      'Use a structured annual review to catch cost drift, update automation, and realign your money system with changing goals.',
    summary:
      'Personal finance systems drift over time. Costs creep up, goals change, and automation breaks. An annual review catches these issues before they compound.',
    keyTakeaways: [
      'Review subscriptions, insurance, and fixed costs annually to catch increases before they become habit.',
      'Rebalance investment allocations once a year to maintain your intended risk level.',
      'Update beneficiaries, passwords, and emergency contacts to keep your financial plan current.',
    ],
    steps: [
      {
        title: 'Audit recurring costs',
        body: 'Review every subscription, membership, and recurring charge. Cancel what is not delivering value and negotiate what you want to keep.',
      },
      {
        title: 'Check savings automation',
        body: 'Verify that all automated transfers are still happening at the right amounts and to the right accounts. Confirm your contribution amounts match your goals.',
      },
      {
        title: 'Rebalance once',
        body: 'Check your investment allocation across all accounts. If any asset class has drifted more than 5% from your target, rebalance by directing new contributions to underweight areas.',
      },
      {
        title: 'Update your plan',
        body: 'Review your goals, income changes, and life events. Update your emergency fund target, insurance coverage, and retirement timeline as needed.',
      },
    ],
    metrics: [
      {
        label: 'Subscription audit',
        detail: 'Count of subscriptions reviewed and any identified for cancellation.',
      },
      {
        label: 'Savings rate update',
        detail: 'Current savings rate and any planned adjustments for the coming year.',
      },
      {
        label: 'Allocation drift',
        detail: 'How far each asset class has drifted from its target allocation.',
      },
    ],
    relatedTools: [
      { id: 'budget-split', label: 'Budget split calculator', href: '/tools/budget-split' },
      { id: 'emergency-fund', label: 'Emergency fund calculator', href: '/tools/emergency-fund' },
    ],
    primaryToolId: 'budget-split',
    relatedGuideSlugs: ['budget-system', 'emergency-fund'],
    trackSlugs: ['annual-money-resets', 'cash-flow-clarity'],
    faqs: [
      {
        question: 'When is the best time to run an annual review?',
        answer: 'The start of a calendar year or fiscal year works well, but any consistent 12-month cycle is more important than the specific timing.',
      },
      {
        question: 'What if I find my savings rate is too low?',
        answer: 'Look for one or two areas where you can increase automation without impacting lifestyle significantly. Small increases compound over time.',
      },
      {
        question: 'How do I know if my investment allocation is still appropriate?',
        answer: 'Your allocation should reflect your time horizon, risk tolerance, and goals. As you age or goals change, your allocation should gradually shift toward less risky assets.',
      },
    ],
  },
]

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug)
}
