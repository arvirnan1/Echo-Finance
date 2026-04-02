export type CalculatorFieldType =
  | 'currency'
  | 'percent'
  | 'integer'
  | 'years'
  | 'months'

export type CalculatorFieldConfig = {
  id: string
  label: string
  type: CalculatorFieldType
  min: number
  max?: number
  step?: number
  helpText?: string
  warningThresholds?: number[]
}

export type CalculatorPreview = {
  id: string
  title: string
  shortTitle: string
  description: string
  stat: string
  detail: string
  category: string
  tags: string[]
  jobsToBeDone: string[]
  difficulty: 'Beginner' | 'Intermediate'
  estimatedTime: string
  bestFor: string
  youGet: string
  defaultInputs: Record<string, string>
  exampleInputs: Record<string, string>
  fields: CalculatorFieldConfig[]
  methodologyId: string
  primaryGuideSlug?: string
  relatedGuideSlugs: string[]
  trackSlugs: string[]
}

export const calculatorPreviews: CalculatorPreview[] = [
  {
    id: 'budget-split',
    title: 'Budget Split Calculator',
    shortTitle: 'Budget split',
    description:
      'Turn monthly income into needs, lifestyle, and future buckets with flexible rules and visible allocation checks.',
    stat: '50 / 30 / 20',
    detail: 'Start with a proven framework, then tune it to your fixed-cost reality without losing sight of savings capacity.',
    category: 'Budgeting',
    tags: ['budget', 'cash flow', 'needs', 'wants', 'savings'],
    jobsToBeDone: [
      'Build a monthly budget that matches fixed costs',
      'See how much money is available for future goals',
    ],
    difficulty: 'Beginner',
    estimatedTime: '2 min',
    bestFor:
      'First-time budget setups, raise resets, and checking whether fixed costs are crowding everything else out.',
    youGet:
      'Monthly amounts by bucket, a share-total check, and guidance on whether the plan is under- or over-allocated.',
    defaultInputs: {
      income: '5000',
      needs: '50',
      wants: '30',
      future: '20',
    },
    exampleInputs: {
      income: '6200',
      needs: '55',
      wants: '20',
      future: '25',
    },
    fields: [
      {
        id: 'income',
        label: 'Monthly after-tax income',
        type: 'currency',
        min: 0,
        max: 1_000_000,
        step: 50,
        helpText: 'Use take-home pay rather than gross salary so the buckets reflect spendable money.',
      },
      {
        id: 'needs',
        label: 'Needs',
        type: 'percent',
        min: 0,
        max: 100,
        step: 1,
        helpText: 'Housing, groceries, insurance, transport, and minimum debt payments.',
        warningThresholds: [60],
      },
      {
        id: 'wants',
        label: 'Wants',
        type: 'percent',
        min: 0,
        max: 100,
        step: 1,
        helpText: 'Dining out, shopping, entertainment, travel, and other lifestyle categories.',
        warningThresholds: [35],
      },
      {
        id: 'future',
        label: 'Future',
        type: 'percent',
        min: 0,
        max: 100,
        step: 1,
        helpText: 'Emergency savings, investing, sinking funds, and extra debt payments.',
      },
    ],
    methodologyId: 'budget-split',
    primaryGuideSlug: 'budget-system',
    relatedGuideSlugs: ['budget-system', 'annual-money-reset'],
    trackSlugs: ['cash-flow-clarity', 'annual-money-resets'],
  },
  {
    id: 'emergency-fund',
    title: 'Emergency Fund Calculator',
    shortTitle: 'Emergency fund',
    description:
      'Size a cash buffer around essential spending, current reserves, and monthly savings pace with milestone comparisons.',
    stat: '3 - 9 mo',
    detail: 'See lean, balanced, and secure scenarios side by side before deciding how much cash belongs in reserve.',
    category: 'Savings',
    tags: ['emergency fund', 'cash buffer', 'runway', 'savings'],
    jobsToBeDone: [
      'Decide how much emergency cash is enough',
      'Estimate how long it will take to reach a safer reserve level',
    ],
    difficulty: 'Beginner',
    estimatedTime: '2 min',
    bestFor:
      'Households choosing between a starter reserve, full emergency buffer, and redirecting cash toward other goals.',
    youGet:
      'A target amount, current runway, months-to-goal estimate, and 3/6/9-month milestone comparison.',
    defaultInputs: {
      spend: '3500',
      months: '6',
      current: '2000',
      monthly: '400',
    },
    exampleInputs: {
      spend: '4200',
      months: '6',
      current: '8000',
      monthly: '650',
    },
    fields: [
      {
        id: 'spend',
        label: 'Essential monthly spend',
        type: 'currency',
        min: 0,
        max: 1_000_000,
        step: 50,
        helpText:
          'Include only non-negotiable costs: housing, utilities, groceries, transport, insurance, and debt minimums.',
      },
      {
        id: 'months',
        label: 'Target months of cover',
        type: 'months',
        min: 1,
        max: 24,
        step: 1,
        helpText:
          'Three months fits stable situations; six is a common baseline; nine or more fits higher volatility.',
        warningThresholds: [9],
      },
      {
        id: 'current',
        label: 'Current emergency savings',
        type: 'currency',
        min: 0,
        max: 1_000_000,
        step: 50,
        helpText: 'Count only liquid savings you could actually use for an emergency.',
      },
      {
        id: 'monthly',
        label: 'Monthly contribution',
        type: 'currency',
        min: 0,
        max: 1_000_000,
        step: 25,
        helpText: 'Use the amount you can reliably add each month without stealing from essentials.',
      },
    ],
    methodologyId: 'emergency-fund',
    primaryGuideSlug: 'emergency-fund',
    relatedGuideSlugs: ['emergency-fund', 'annual-money-reset'],
    trackSlugs: ['safety-buffer', 'annual-money-resets'],
  },
  {
    id: 'debt-payoff',
    title: 'Debt Payoff Calculator',
    shortTitle: 'Debt payoff',
    description:
      'Estimate time to debt-free, interest drag, and the payoff impact of extra payments with baseline vs accelerated scenarios.',
    stat: 'APR aware',
    detail:
      'Compare the current plan with an accelerated version so you can judge whether an extra payment meaningfully changes the outcome.',
    category: 'Debt',
    tags: ['debt', 'credit card', 'payoff', 'interest', 'apr'],
    jobsToBeDone: [
      'See whether the current payment is enough to make progress',
      'Compare baseline and accelerated debt payoff timelines',
    ],
    difficulty: 'Intermediate',
    estimatedTime: '3 min',
    bestFor:
      'High-interest debt decisions, extra-payment planning, and seeing when a small increase materially changes payoff speed.',
    youGet:
      'Payoff timeline, total interest, payment viability guardrails, and side-by-side trajectory comparison.',
    defaultInputs: {
      balance: '12000',
      rate: '18.99',
      payment: '300',
      extra: '100',
    },
    exampleInputs: {
      balance: '18000',
      rate: '21.9',
      payment: '450',
      extra: '150',
    },
    fields: [
      {
        id: 'balance',
        label: 'Outstanding balance',
        type: 'currency',
        min: 0,
        max: 10_000_000,
        step: 50,
        helpText: 'Enter the balance you want to pay down under one fixed monthly payment plan.',
      },
      {
        id: 'rate',
        label: 'APR',
        type: 'percent',
        min: 0,
        max: 100,
        step: 0.01,
        helpText: 'Use the annual interest rate shown on the debt balance you are paying down.',
        warningThresholds: [25],
      },
      {
        id: 'payment',
        label: 'Current monthly payment',
        type: 'currency',
        min: 0,
        max: 1_000_000,
        step: 10,
        helpText: 'The base monthly payment before any extra principal payment.',
      },
      {
        id: 'extra',
        label: 'Extra monthly payment',
        type: 'currency',
        min: 0,
        max: 1_000_000,
        step: 10,
        helpText: 'Optional extra amount added to the base payment every month.',
      },
    ],
    methodologyId: 'debt-payoff',
    primaryGuideSlug: 'debt-payoff',
    relatedGuideSlugs: ['debt-payoff', 'emergency-fund'],
    trackSlugs: ['debt-acceleration', 'safety-buffer'],
  },
  {
    id: 'savings-growth',
    title: 'Savings Growth Calculator',
    shortTitle: 'Savings growth',
    description:
      'Model compounding over time using an opening balance, monthly contribution, and expected return.',
    stat: 'Yearly view',
    detail:
      'See how much of the future balance comes from contributions versus market growth instead of relying on one headline number.',
    category: 'Investing Basics',
    tags: ['savings', 'investing', 'compound growth', 'projection'],
    jobsToBeDone: [
      'Project future balance under steady investing',
      'Understand how much growth contributes over time',
    ],
    difficulty: 'Beginner',
    estimatedTime: '2 min',
    bestFor:
      'Building investing intuition, testing contribution levels, and showing how a longer timeline changes the result.',
    youGet:
      'Projected balance, contribution vs growth split, and a timeline showing how compounding builds over time.',
    defaultInputs: {
      initial: '5000',
      monthly: '500',
      returnRate: '7',
      years: '20',
    },
    exampleInputs: {
      initial: '10000',
      monthly: '650',
      returnRate: '7',
      years: '25',
    },
    fields: [
      {
        id: 'initial',
        label: 'Starting balance',
        type: 'currency',
        min: 0,
        max: 10_000_000,
        step: 50,
        helpText: 'Use the amount already saved or invested today.',
      },
      {
        id: 'monthly',
        label: 'Monthly contribution',
        type: 'currency',
        min: 0,
        max: 1_000_000,
        step: 25,
        helpText: 'Choose a contribution you could sustain even through ordinary months.',
      },
      {
        id: 'returnRate',
        label: 'Expected annual return',
        type: 'percent',
        min: -20,
        max: 20,
        step: 0.1,
        helpText: 'Use a conservative planning range rather than a heroic one-number forecast.',
        warningThresholds: [10],
      },
      {
        id: 'years',
        label: 'Time horizon',
        type: 'years',
        min: 1,
        max: 60,
        step: 1,
        helpText: 'Longer horizons usually matter more than trying to perfectly time returns.',
      },
    ],
    methodologyId: 'savings-growth',
    primaryGuideSlug: 'compound-growth',
    relatedGuideSlugs: ['compound-growth', 'retirement-target'],
    trackSlugs: ['growth-habits', 'retirement-readiness'],
  },
  {
    id: 'retirement-target',
    title: 'Retirement Target Calculator',
    shortTitle: 'Retirement target',
    description:
      'Translate a retirement lifestyle into an approximate portfolio target and see whether current saving habits support it.',
    stat: '4% lens',
    detail:
      'Convert a lifestyle goal into a rough target, then estimate how far your current contribution pace gets you.',
    category: 'Retirement',
    tags: ['retirement', 'nest egg', 'withdrawal rate', 'portfolio target'],
    jobsToBeDone: [
      'Estimate a retirement nest egg target',
      'See whether the current contribution pace is enough',
    ],
    difficulty: 'Intermediate',
    estimatedTime: '4 min',
    bestFor:
      'Turning a vague retirement goal into a working target you can revisit as income, timing, and priorities change.',
    youGet:
      'A portfolio target, projected balance at the current pace, shortfall estimate, and a backward-solved contribution target.',
    defaultInputs: {
      currentAge: '30',
      retirementAge: '65',
      currentSavings: '25000',
      monthly: '600',
      returnRate: '7',
      spending: '60000',
      withdrawalRate: '4',
    },
    exampleInputs: {
      currentAge: '35',
      retirementAge: '65',
      currentSavings: '75000',
      monthly: '900',
      returnRate: '7',
      spending: '70000',
      withdrawalRate: '4',
    },
    fields: [
      {
        id: 'currentAge',
        label: 'Current age',
        type: 'integer',
        min: 18,
        max: 90,
        step: 1,
        helpText: 'Use your current age today so the time horizon stays realistic.',
      },
      {
        id: 'retirementAge',
        label: 'Target retirement age',
        type: 'integer',
        min: 19,
        max: 95,
        step: 1,
        helpText: 'This should be higher than your current age to create a valid savings horizon.',
      },
      {
        id: 'currentSavings',
        label: 'Current retirement savings',
        type: 'currency',
        min: 0,
        max: 100_000_000,
        step: 100,
        helpText:
          'Include workplace plans and long-term retirement accounts if you want a total-picture estimate.',
      },
      {
        id: 'monthly',
        label: 'Monthly contribution',
        type: 'currency',
        min: 0,
        max: 1_000_000,
        step: 25,
        helpText: 'Use the amount currently flowing to retirement each month.',
      },
      {
        id: 'returnRate',
        label: 'Expected annual return',
        type: 'percent',
        min: -20,
        max: 20,
        step: 0.1,
        helpText:
          'Use a planning assumption, not a promise. A conservative range usually makes the plan more resilient.',
        warningThresholds: [10],
      },
      {
        id: 'spending',
        label: 'Desired annual spending in retirement',
        type: 'currency',
        min: 1,
        max: 10_000_000,
        step: 100,
        helpText: 'This is the yearly lifestyle cost you want the portfolio to help support.',
      },
      {
        id: 'withdrawalRate',
        label: 'Withdrawal rate',
        type: 'percent',
        min: 0.1,
        max: 10,
        step: 0.1,
        helpText: 'Four percent is a common shortcut; lower rates require a larger portfolio target.',
        warningThresholds: [5],
      },
    ],
    methodologyId: 'retirement-target',
    primaryGuideSlug: 'retirement-target',
    relatedGuideSlugs: ['retirement-target', 'compound-growth'],
    trackSlugs: ['retirement-readiness', 'growth-habits'],
  },
  {
    id: 'loan-payment',
    title: 'Loan Payment Calculator',
    shortTitle: 'Loan payment',
    description:
      'Understand monthly payment, total interest, and the income level needed to support a fixed-term loan.',
    stat: 'EMI ready',
    detail:
      'Useful for cars, education, and other fixed-term loans where affordability matters as much as the headline rate.',
    category: 'Planning',
    tags: ['loan', 'payment', 'amortization', 'emi', 'affordability'],
    jobsToBeDone: [
      'Estimate monthly loan affordability before borrowing',
      'See how interest changes the true total cost of a loan',
    ],
    difficulty: 'Beginner',
    estimatedTime: '2 min',
    bestFor:
      'Comparing loan scenarios before taking on a new fixed payment and pressure-testing whether the monthly amount fits your cash flow.',
    youGet:
      'Monthly payment, financed amount, total interest, total paid, and a conservative income benchmark for the payment.',
    defaultInputs: {
      principal: '35000',
      rate: '6.5',
      term: '5',
      downPayment: '0',
    },
    exampleInputs: {
      principal: '28000',
      rate: '5.9',
      term: '4',
      downPayment: '4000',
    },
    fields: [
      {
        id: 'principal',
        label: 'Purchase price',
        type: 'currency',
        min: 0,
        max: 100_000_000,
        step: 100,
        helpText: 'Use the sticker or negotiated price before subtracting any down payment.',
      },
      {
        id: 'rate',
        label: 'Annual interest rate',
        type: 'percent',
        min: 0,
        max: 100,
        step: 0.01,
        helpText: 'APR captures the yearly borrowing rate used in the amortization formula.',
        warningThresholds: [12],
      },
      {
        id: 'term',
        label: 'Loan term',
        type: 'years',
        min: 1,
        max: 40,
        step: 1,
        helpText: 'Shorter terms usually lower total interest but raise the monthly payment.',
      },
      {
        id: 'downPayment',
        label: 'Down payment',
        type: 'currency',
        min: 0,
        max: 100_000_000,
        step: 100,
        helpText: 'Subtract any cash paid upfront so the financed amount reflects what you actually borrow.',
      },
    ],
    methodologyId: 'loan-payment',
    primaryGuideSlug: 'annual-money-review',
    relatedGuideSlugs: ['annual-money-review', 'debt-payoff'],
    trackSlugs: ['annual-money-resets', 'debt-acceleration'],
  },
]

export function getCalculatorById(id: string) {
  return calculatorPreviews.find((calculator) => calculator.id === id)
}
