export type MethodologyPrinciple = {
  title: string
  body: string
}

export type AssumptionRow = {
  toolId: string
  tool: string
  assumption: string
}

export type CalculatorMethodology = {
  calculatorId: string
  formulaId: string
  title: string
  summary: string
  formula: string
  formulaNote: string
  assumptions: string[]
  limitations: string[]
  reviewedAt: string
  version: string
  relatedGuideSlugs: string[]
}

export const methodologyPrinciples: MethodologyPrinciple[] = [
  {
    title: 'Action over abstraction',
    body: 'Each page is designed to move from concept to a concrete number, comparison, or next step instead of stopping at general advice.',
  },
  {
    title: 'Transparent assumptions',
    body: 'Every calculator uses visible assumptions so users can understand what is driving the result and where judgment still matters.',
  },
  {
    title: 'Privacy by default',
    body: 'Version one is intentionally account-free. Visitors can model scenarios without handing over personal financial data.',
  },
  {
    title: 'Education, not personal advice',
    body: 'The site is an educational decision-support layer. It does not replace licensed professional advice or context-specific planning.',
  },
]

export const assumptionRows: AssumptionRow[] = [
  {
    toolId: 'budget-split',
    tool: 'Budget split',
    assumption: 'Percent allocations are user-defined and should sum to 100 for a complete plan.',
  },
  {
    toolId: 'emergency-fund',
    tool: 'Emergency fund',
    assumption: 'Targets are based on essential monthly expenses and simple contribution pacing.',
  },
  {
    toolId: 'debt-payoff',
    tool: 'Debt payoff',
    assumption: 'Interest is modeled monthly using the stated APR and a fixed payment amount.',
  },
  {
    toolId: 'savings-growth',
    tool: 'Savings growth',
    assumption: 'Returns are estimated monthly and do not account for taxes, fees, or market volatility path.',
  },
  {
    toolId: 'retirement-target',
    tool: 'Retirement target',
    assumption: 'The planning view uses a withdrawal-rate shortcut and a user-selected annual return.',
  },
  {
    toolId: 'loan-payment',
    tool: 'Loan payment',
    assumption: 'Payments follow a fixed-rate amortization model with equal monthly installments.',
  },
]

export const calculatorMethodologies: CalculatorMethodology[] = [
  {
    calculatorId: 'budget-split',
    formulaId: 'budget-share-allocation',
    title: 'Budget share allocation',
    summary: 'Budget split converts after-tax income into monthly amounts using the share assigned to needs, wants, and future goals.',
    formula: 'bucket amount = monthly income × share / 100',
    formulaNote: 'The total share should equal 100% for a fully allocated plan, but the tool also shows under- and over-allocated states.',
    assumptions: [
      'After-tax income is the planning base rather than gross salary.',
      'Shares represent monthly cash flow, not account balances.',
      'Users decide the right mix based on their fixed-cost reality.',
    ],
    limitations: [
      'The calculator does not categorize expenses automatically.',
      'Irregular annual expenses still need a separate sinking-fund plan.',
    ],
    reviewedAt: '2026-04-02',
    version: '1.0.0',
    relatedGuideSlugs: ['budget-system', 'annual-money-review'],
  },
  {
    calculatorId: 'emergency-fund',
    formulaId: 'emergency-fund-target',
    title: 'Emergency fund target and pacing',
    summary: 'Emergency fund compares current liquid savings to a target based on essential monthly spend and the desired months of coverage.',
    formula: 'target = essential monthly spend × months of cover; months to goal = gap / monthly contribution',
    formulaNote: 'When the contribution is zero or negative, the tool surfaces the gap but does not pretend the goal is reachable on the current pace.',
    assumptions: [
      'Only essential spending belongs in the target calculation.',
      'Current emergency savings are liquid and immediately available.',
      'Monthly contribution pace is steady over time.',
    ],
    limitations: [
      'The tool does not model inflation or interest earned on cash savings.',
      'It does not account for a spouse, employer benefits, or other support systems unless the user adjusts the target months manually.',
    ],
    reviewedAt: '2026-04-02',
    version: '1.0.0',
    relatedGuideSlugs: ['emergency-fund', 'annual-money-review'],
  },
  {
    calculatorId: 'debt-payoff',
    formulaId: 'monthly-amortized-debt-payoff',
    title: 'Debt payoff simulation',
    summary: 'Debt payoff simulates month-by-month interest accrual and principal reduction under a fixed payment amount.',
    formula: 'monthly interest = balance × APR / 12; next balance = current balance + interest - payment',
    formulaNote: 'The comparison view runs the same simulation twice: once with the base payment and once with the base payment plus the extra payment.',
    assumptions: [
      'APR stays constant throughout the payoff period.',
      'Payments are made monthly and on time.',
      'Extra payments go entirely to principal.',
    ],
    limitations: [
      'The tool models one balance at a time rather than a multi-debt avalanche or snowball sequence.',
      'It does not include fees, penalty interest, or promotional rate expirations.',
    ],
    reviewedAt: '2026-04-02',
    version: '1.0.0',
    relatedGuideSlugs: ['debt-payoff', 'emergency-fund'],
  },
  {
    calculatorId: 'savings-growth',
    formulaId: 'monthly-compounding-growth',
    title: 'Monthly compounding projection',
    summary: 'Savings growth compounds an opening balance monthly while adding a fixed monthly contribution to show future value, contributions, and growth.',
    formula: 'next balance = current balance × (1 + annual return / 12) + monthly contribution',
    formulaNote: 'The chart separates total balance from contribution and growth components so the user can see how the mix changes over time.',
    assumptions: [
      'Returns are modeled monthly using a constant annual rate.',
      'Monthly contribution is the same every month.',
      'The starting balance is invested immediately.',
    ],
    limitations: [
      'The model does not include taxes, fees, or contribution increases over time.',
      'Actual market returns arrive unevenly, not as a smooth monthly rate.',
    ],
    reviewedAt: '2026-04-02',
    version: '1.0.0',
    relatedGuideSlugs: ['savings-habits', 'retirement-basics'],
  },
  {
    calculatorId: 'retirement-target',
    formulaId: 'retirement-target-with-withdrawal-rate',
    title: 'Retirement target with withdrawal-rate shortcut',
    summary: 'Retirement target estimates a portfolio goal from annual spending and a withdrawal rate, then compares that goal with a projected balance based on current contributions.',
    formula: 'target = desired annual spending / (withdrawal rate / 100)',
    formulaNote: 'The shortfall solver works backward from the same compounding formula used in the savings growth calculator.',
    assumptions: [
      'Annual spending is a reasonable proxy for retirement lifestyle cost.',
      'Withdrawal rate is user-selected and constant.',
      'Contributions and return assumptions stay steady until retirement.',
    ],
    limitations: [
      'The tool does not model taxes, Social Security, pensions, healthcare shocks, or spending flexibility.',
      'The withdrawal-rate shortcut is a planning heuristic, not a guarantee.',
    ],
    reviewedAt: '2026-04-02',
    version: '1.0.0',
    relatedGuideSlugs: ['retirement-basics', 'savings-habits'],
  },
  {
    calculatorId: 'loan-payment',
    formulaId: 'fixed-rate-loan-amortization',
    title: 'Fixed-rate loan amortization',
    summary: 'Loan payment uses standard amortization to estimate the monthly payment, total interest, and total cost of a fixed-rate loan.',
    formula: 'payment = P × r(1+r)^n / ((1+r)^n - 1)',
    formulaNote: 'The calculator also estimates a conservative income threshold using a 28% debt-to-income planning rule.',
    assumptions: [
      'The interest rate is fixed for the full term.',
      'Payments are equal every month.',
      'Down payment reduces the financed amount directly.',
    ],
    limitations: [
      'The tool does not include taxes, insurance, fees, or prepayment penalties.',
      'The income recommendation is a planning heuristic rather than lender underwriting.',
    ],
    reviewedAt: '2026-04-02',
    version: '1.0.0',
    relatedGuideSlugs: ['annual-money-review', 'debt-payoff'],
  },
]

export function getMethodologyByCalculatorId(calculatorId: string) {
  return calculatorMethodologies.find((item) => item.calculatorId === calculatorId)
}
