export type ProjectionPoint = {
  label: string
  value: number
  contribution: number
  growth: number
}

export type SavingsProjectionResult = {
  futureValue: number
  contributionTotal: number
  growthTotal: number
  points: ProjectionPoint[]
}

export type DebtPayoffResult = {
  isViable: boolean
  months: number
  totalInterest: number
  payoffLabel: string
  remainingBalance: number
  firstMonthInterest: number
  points: {
    label: string
    value: number
  }[]
}

const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
})

const compactNumberFormatter = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

export function formatMoney(value: number, compact = false) {
  const safeValue = Number.isFinite(value) ? value : 0

  return compact
    ? compactNumberFormatter.format(safeValue)
    : numberFormatter.format(safeValue)
}

export function formatPercent(value: number) {
  return `${value.toFixed(1)}%`
}

export function formatDuration(months: number) {
  if (months <= 0) {
    return '0 mo'
  }

  if (months < 12) {
    return `${months} mo`
  }

  const years = Math.floor(months / 12)
  const remainingMonths = months % 12

  if (remainingMonths === 0) {
    return `${years} yr`
  }

  return `${years} yr ${remainingMonths} mo`
}

export function calculateBudgetSplit(
  monthlyIncome: number,
  needsShare: number,
  wantsShare: number,
  futureShare: number,
) {
  const totalShare = needsShare + wantsShare + futureShare

  return {
    totalShare,
    difference: 100 - totalShare,
    needsAmount: (monthlyIncome * needsShare) / 100,
    wantsAmount: (monthlyIncome * wantsShare) / 100,
    futureAmount: (monthlyIncome * futureShare) / 100,
  }
}

export function calculateEmergencyFund(
  essentialMonthlySpend: number,
  monthsOfCover: number,
  currentSavings: number,
  monthlyContribution: number,
) {
  const target = essentialMonthlySpend * monthsOfCover
  const gap = Math.max(target - currentSavings, 0)
  const monthsToGoal = gap === 0 ? 0 : monthlyContribution > 0 ? Math.ceil(gap / monthlyContribution) : null

  return {
    target,
    gap,
    monthsToGoal,
    currentRunway: essentialMonthlySpend > 0 ? currentSavings / essentialMonthlySpend : 0,
    scenarios: [3, 6, 9].map((months) => ({
      months,
      target: essentialMonthlySpend * months,
    })),
  }
}

export function futureValueWithMonthlyContribution(
  initial: number,
  monthlyContribution: number,
  annualReturn: number,
  months: number,
) {
  const monthlyRate = annualReturn / 100 / 12
  let balance = initial

  for (let month = 1; month <= months; month += 1) {
    balance = balance * (1 + monthlyRate) + monthlyContribution
  }

  return balance
}

export function calculateSavingsProjection(
  initial: number,
  monthlyContribution: number,
  annualReturn: number,
  years: number,
): SavingsProjectionResult {
  const months = Math.max(Math.round(years * 12), 0)
  const monthlyRate = annualReturn / 100 / 12
  let balance = initial
  let contributionTotal = initial
  const points: ProjectionPoint[] = [
    {
      label: 'Today',
      value: initial,
      contribution: initial,
      growth: 0,
    },
  ]

  for (let month = 1; month <= months; month += 1) {
    balance = balance * (1 + monthlyRate) + monthlyContribution
    contributionTotal += monthlyContribution

    if (month % 12 === 0 || month === months) {
      points.push({
        label: `Year ${Math.max(Math.ceil(month / 12), 1)}`,
        value: balance,
        contribution: contributionTotal,
        growth: Math.max(balance - contributionTotal, 0),
      })
    }
  }

  return {
    futureValue: balance,
    contributionTotal,
    growthTotal: Math.max(balance - contributionTotal, 0),
    points,
  }
}

export function solveRequiredMonthlyContribution(
  target: number,
  initial: number,
  annualReturn: number,
  years: number,
) {
  const months = Math.max(Math.round(years * 12), 0)

  if (target <= 0 || months === 0) {
    return target <= initial ? 0 : Number.POSITIVE_INFINITY
  }

  if (futureValueWithMonthlyContribution(initial, 0, annualReturn, months) >= target) {
    return 0
  }

  let low = 0
  let high = 500

  while (
    futureValueWithMonthlyContribution(initial, high, annualReturn, months) < target &&
    high < 1_000_000
  ) {
    high *= 2
  }

  for (let iteration = 0; iteration < 60; iteration += 1) {
    const midpoint = (low + high) / 2
    const futureValue = futureValueWithMonthlyContribution(initial, midpoint, annualReturn, months)

    if (futureValue >= target) {
      high = midpoint
    } else {
      low = midpoint
    }
  }

  return high
}

export function calculateRetirementTarget(
  currentAge: number,
  retirementAge: number,
  currentSavings: number,
  monthlyContribution: number,
  annualReturn: number,
  desiredAnnualSpending: number,
  withdrawalRate: number,
) {
  const yearsToInvest = Math.max(retirementAge - currentAge, 0)
  const target = withdrawalRate > 0 ? desiredAnnualSpending / (withdrawalRate / 100) : 0
  const projection = calculateSavingsProjection(
    currentSavings,
    monthlyContribution,
    annualReturn,
    yearsToInvest,
  )
  const gap = Math.max(target - projection.futureValue, 0)

  return {
    yearsToInvest,
    target,
    projectedBalance: projection.futureValue,
    gap,
    requiredMonthlyContribution: solveRequiredMonthlyContribution(
      target,
      currentSavings,
      annualReturn,
      yearsToInvest,
    ),
    points: projection.points,
  }
}

export function simulateDebtPayoff(
  balance: number,
  annualRate: number,
  monthlyPayment: number,
): DebtPayoffResult {
  if (balance <= 0) {
    return {
      isViable: true,
      months: 0,
      totalInterest: 0,
      payoffLabel: 'Debt-free now',
      remainingBalance: 0,
      firstMonthInterest: 0,
      points: [{ label: 'Today', value: 0 }],
    }
  }

  if (monthlyPayment <= 0) {
    return {
      isViable: false,
      months: 0,
      totalInterest: 0,
      payoffLabel: 'Increase payment',
      remainingBalance: balance,
      firstMonthInterest: (balance * annualRate) / 100 / 12,
      points: [{ label: 'Today', value: balance }],
    }
  }

  if (annualRate <= 0) {
    const months = Math.ceil(balance / monthlyPayment)
    return {
      isViable: true,
      months,
      totalInterest: 0,
      payoffLabel: formatDuration(months),
      remainingBalance: 0,
      firstMonthInterest: 0,
      points: [
        { label: 'Today', value: balance },
        { label: formatDuration(months), value: 0 },
      ],
    }
  }

  const monthlyRate = annualRate / 100 / 12
  let remainingBalance = balance
  let totalInterest = 0
  let months = 0
  const points = [{ label: 'Today', value: balance }]
  const firstMonthInterest = balance * monthlyRate

  if (monthlyPayment <= firstMonthInterest) {
    return {
      isViable: false,
      months: 0,
      totalInterest: 0,
      payoffLabel: 'Payment too low',
      remainingBalance: balance,
      firstMonthInterest,
      points,
    }
  }

  while (remainingBalance > 0.01 && months < 1200) {
    const interest = remainingBalance * monthlyRate
    const payment = Math.min(monthlyPayment, remainingBalance + interest)
    const principalPaid = payment - interest

    if (principalPaid <= 0) {
      return {
        isViable: false,
        months: 0,
        totalInterest: 0,
        payoffLabel: 'Payment too low',
        remainingBalance,
        firstMonthInterest,
        points,
      }
    }

    remainingBalance = remainingBalance + interest - payment
    totalInterest += interest
    months += 1

    if (months % 12 === 0 || remainingBalance <= 0.01) {
      points.push({
        label: remainingBalance <= 0.01 ? formatDuration(months) : `Year ${months / 12}`,
        value: Math.max(remainingBalance, 0),
      })
    }
  }

  return {
    isViable: true,
    months,
    totalInterest,
    payoffLabel: formatDuration(months),
    remainingBalance: Math.max(remainingBalance, 0),
    firstMonthInterest,
    points,
  }
}

export function calculateLoanPayment(
  principal: number,
  annualRate: number,
  termYears: number,
  downPayment: number,
) {
  const financedAmount = Math.max(principal - downPayment, 0)
  const months = Math.max(Math.round(termYears * 12), 0)

  if (financedAmount === 0 || months === 0) {
    return {
      financedAmount,
      monthlyPayment: 0,
      totalInterest: 0,
      totalPaid: 0,
      recommendedMonthlyIncome: 0,
    }
  }

  const monthlyRate = annualRate / 100 / 12

  if (monthlyRate === 0) {
    const monthlyPayment = financedAmount / months
    return {
      financedAmount,
      monthlyPayment,
      totalInterest: 0,
      totalPaid: financedAmount,
      recommendedMonthlyIncome: monthlyPayment / 0.28,
    }
  }

  const growthFactor = Math.pow(1 + monthlyRate, months)
  const monthlyPayment = (financedAmount * monthlyRate * growthFactor) / (growthFactor - 1)
  const totalPaid = monthlyPayment * months

  return {
    financedAmount,
    monthlyPayment,
    totalInterest: totalPaid - financedAmount,
    totalPaid,
    recommendedMonthlyIncome: monthlyPayment / 0.28,
  }
}
