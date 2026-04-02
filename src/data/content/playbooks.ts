export type Playbook = {
  slug: string
  title: string
  question: string
  optionA: {
    title: string
    winsWhen: string
  }
  optionB: {
    title: string
    winsWhen: string
  }
  watchouts: string[]
  nextMoves: string[]
}

export const playbooks: Playbook[] = [
  {
    slug: 'debt-vs-invest',
    title: 'Debt first or invest first?',
    question: 'Where should your next extra unit of cash go when both goals matter?',
    optionA: {
      title: 'Prioritize debt payoff',
      winsWhen: 'The rate is high, the balance creates stress, or your cash flow needs immediate relief.',
    },
    optionB: {
      title: 'Keep investing in parallel',
      winsWhen: 'The debt cost is moderate, you have a starter reserve, and you need to protect long-term compounding or employer matching.',
    },
    watchouts: [
      'Ignoring liquidity can leave you debt-free on paper but fragile in practice.',
      'Over-optimistic investment return assumptions can make cheap debt look cheaper than it feels in real life.',
    ],
    nextMoves: [
      'Run the debt payoff calculator with and without an extra payment.',
      'Reserve a baseline monthly investing amount before directing the rest aggressively.',
      'Review again if rates, income, or emergency savings materially change.',
    ],
  },
  {
    slug: 'rent-vs-buy-readiness',
    title: 'Rent now or prepare to buy later?',
    question: 'Home ownership is not only about the monthly payment. It is about flexibility, cash reserves, and timeline.',
    optionA: {
      title: 'Keep renting for now',
      winsWhen: 'Mobility matters, savings are thin, or buying would stretch fixed costs too far.',
    },
    optionB: {
      title: 'Build toward a purchase',
      winsWhen: 'You expect to stay put, have a stable income base, and can handle maintenance plus a stronger cash cushion.',
    },
    watchouts: [
      'Buying too early can create a house-rich, cash-poor setup that weakens the rest of the plan.',
      'Comparing rent only to a mortgage payment usually misses maintenance, taxes, and insurance costs.',
    ],
    nextMoves: [
      'Use the loan payment calculator with a conservative rate and term.',
      'Check whether the emergency fund would still be healthy after upfront housing costs.',
      'Treat housing as a total fixed-cost decision, not a status milestone.',
    ],
  },
  {
    slug: 'how-much-emergency-fund',
    title: 'How much emergency fund is enough?',
    question: 'The right answer changes with your risk profile and how much your household depends on steady income.',
    optionA: {
      title: 'Lean reserve',
      winsWhen: 'Income is stable, benefits are strong, and you want to redirect excess cash toward higher-priority goals after a starter buffer is set.',
    },
    optionB: {
      title: 'Deeper reserve',
      winsWhen: 'Income is volatile, family obligations are higher, or replacing income quickly would be difficult.',
    },
    watchouts: [
      'A reserve that is too small can force new debt at the first shock.',
      'A reserve that keeps growing without a reason can slow progress on long-term goals.',
    ],
    nextMoves: [
      'Use the emergency fund calculator to compare three, six, and nine months.',
      'Base the target on essentials, not on peak lifestyle spending.',
      'Revisit the target after career, family, or housing changes.',
    ],
  },
]