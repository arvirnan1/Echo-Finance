import { describe, it, expect } from 'vitest'
import {
  formatMoney,
  formatPercent,
  formatDuration,
  calculateBudgetSplit,
  calculateEmergencyFund,
  futureValueWithMonthlyContribution,
  calculateSavingsProjection,
  solveRequiredMonthlyContribution,
  calculateRetirementTarget,
  simulateDebtPayoff,
  calculateLoanPayment,
} from './finance'

describe('formatMoney', () => {
  it('formats whole numbers without decimals', () => {
    expect(formatMoney(1000)).toBe('1,000')
  })

  it('handles compact notation', () => {
    expect(formatMoney(1000000, true)).toBe('1M')
  })

  it('handles zero', () => {
    expect(formatMoney(0)).toBe('0')
  })

  it('handles non-finite values', () => {
    expect(formatMoney(Infinity)).toBe('0')
    expect(formatMoney(NaN)).toBe('0')
  })
})

describe('formatPercent', () => {
  it('formats with one decimal place', () => {
    expect(formatPercent(5.5)).toBe('5.5%')
    expect(formatPercent(4)).toBe('4.0%')
  })
})

describe('formatDuration', () => {
  it('formats months only', () => {
    expect(formatDuration(6)).toBe('6 mo')
  })

  it('formats years only', () => {
    expect(formatDuration(24)).toBe('2 yr')
  })

  it('formats years and months', () => {
    expect(formatDuration(18)).toBe('1 yr 6 mo')
  })

  it('handles zero', () => {
    expect(formatDuration(0)).toBe('0 mo')
  })

  it('handles negative values', () => {
    expect(formatDuration(-5)).toBe('0 mo')
  })
})

describe('calculateBudgetSplit', () => {
  it('splits income correctly', () => {
    const result = calculateBudgetSplit(5000, 50, 30, 20)
    expect(result.needsAmount).toBe(2500)
    expect(result.wantsAmount).toBe(1500)
    expect(result.futureAmount).toBe(1000)
    expect(result.totalShare).toBe(100)
    expect(result.difference).toBe(0)
  })

  it('calculates difference when shares do not sum to 100', () => {
    const result = calculateBudgetSplit(5000, 40, 30, 20)
    expect(result.totalShare).toBe(90)
    expect(result.difference).toBe(10)
  })
})

describe('calculateEmergencyFund', () => {
  it('calculates target correctly', () => {
    const result = calculateEmergencyFund(3000, 6, 5000, 500)
    expect(result.target).toBe(18000)
    expect(result.gap).toBe(13000)
    expect(result.monthsToGoal).toBe(26)
  })

  it('returns zero gap when savings exceed target', () => {
    const result = calculateEmergencyFund(3000, 3, 10000, 500)
    expect(result.gap).toBe(0)
    expect(result.monthsToGoal).toBe(0)
  })

  it('returns null monthsToGoal when contribution is zero', () => {
    const result = calculateEmergencyFund(3000, 6, 1000, 0)
    expect(result.monthsToGoal).toBeNull()
  })

  it('calculates scenarios correctly', () => {
    const result = calculateEmergencyFund(2000, 6, 0, 0)
    expect(result.scenarios).toEqual([
      { months: 3, target: 6000 },
      { months: 6, target: 12000 },
      { months: 9, target: 18000 },
    ])
  })
})

describe('futureValueWithMonthlyContribution', () => {
  it('calculates future value with monthly contributions', () => {
    const result = futureValueWithMonthlyContribution(10000, 500, 7, 12)
    expect(result).toBeGreaterThan(10000 + 500 * 12)
  })

  it('handles zero initial amount', () => {
    const result = futureValueWithMonthlyContribution(0, 200, 5, 12)
    expect(result).toBeGreaterThan(0)
  })

  it('handles zero interest rate', () => {
    const result = futureValueWithMonthlyContribution(1000, 100, 0, 10)
    expect(result).toBe(2000)
  })
})

describe('calculateSavingsProjection', () => {
  it('returns correct structure', () => {
    const result = calculateSavingsProjection(10000, 500, 7, 10)
    expect(result).toHaveProperty('futureValue')
    expect(result).toHaveProperty('contributionTotal')
    expect(result).toHaveProperty('growthTotal')
    expect(result).toHaveProperty('points')
    expect(Array.isArray(result.points)).toBe(true)
  })

  it('calculates contribution total correctly', () => {
    const result = calculateSavingsProjection(5000, 200, 0, 5)
    expect(result.contributionTotal).toBe(5000 + 200 * 60)
  })

  it('handles zero years', () => {
    const result = calculateSavingsProjection(10000, 500, 7, 0)
    expect(result.futureValue).toBe(10000)
    expect(result.points.length).toBe(1)
  })

  it('handles negative annual return', () => {
    const result = calculateSavingsProjection(10000, 500, -2, 5)
    expect(result.futureValue).toBeLessThan(10000 + 500 * 60)
  })
})

describe('solveRequiredMonthlyContribution', () => {
  it('finds required contribution to reach target', () => {
    const result = solveRequiredMonthlyContribution(100000, 10000, 7, 20)
    expect(result).toBeGreaterThan(0)
    expect(result).toBeLessThan(100000)
  })

  it('returns 0 when initial already exceeds target', () => {
    const result = solveRequiredMonthlyContribution(5000, 10000, 7, 10)
    expect(result).toBe(0)
  })

  it('returns 0 when target is already met with zero contribution', () => {
    const result = solveRequiredMonthlyContribution(10000, 15000, 10, 5)
    expect(result).toBe(0)
  })

  it('handles zero target', () => {
    const result = solveRequiredMonthlyContribution(0, 10000, 7, 10)
    expect(result).toBe(0)
  })
})

describe('calculateRetirementTarget', () => {
  it('returns correct structure', () => {
    const result = calculateRetirementTarget(30, 65, 50000, 500, 7, 50000, 4)
    expect(result).toHaveProperty('yearsToInvest')
    expect(result).toHaveProperty('target')
    expect(result).toHaveProperty('projectedBalance')
    expect(result).toHaveProperty('gap')
    expect(result).toHaveProperty('requiredMonthlyContribution')
    expect(result).toHaveProperty('points')
  })

  it('calculates years to invest correctly', () => {
    const result = calculateRetirementTarget(30, 65, 50000, 500, 7, 50000, 4)
    expect(result.yearsToInvest).toBe(35)
  })

  it('handles retirement age before current age', () => {
    const result = calculateRetirementTarget(65, 30, 50000, 500, 7, 50000, 4)
    expect(result.yearsToInvest).toBe(0)
    expect(result.gap).toBeGreaterThan(0)
  })
})

describe('simulateDebtPayoff', () => {
  it('returns debt-free for zero balance', () => {
    const result = simulateDebtPayoff(0, 5, 100)
    expect(result.isViable).toBe(true)
    expect(result.months).toBe(0)
    expect(result.payoffLabel).toBe('Debt-free now')
  })

  it('handles zero payment', () => {
    const result = simulateDebtPayoff(5000, 5, 0)
    expect(result.isViable).toBe(false)
    expect(result.payoffLabel).toBe('Increase payment')
  })

  it('handles zero interest rate', () => {
    const result = simulateDebtPayoff(5000, 0, 200)
    expect(result.isViable).toBe(true)
    expect(result.totalInterest).toBe(0)
  })

  it('handles payment below interest', () => {
    const result = simulateDebtPayoff(5000, 20, 50)
    expect(result.isViable).toBe(false)
    expect(result.payoffLabel).toBe('Payment too low')
  })

  it('calculates viable payoff correctly', () => {
    const result = simulateDebtPayoff(5000, 15, 200)
    expect(result.isViable).toBe(true)
    expect(result.months).toBeGreaterThan(0)
    expect(result.totalInterest).toBeGreaterThan(0)
  })
})

describe('calculateLoanPayment', () => {
  it('returns correct structure', () => {
    const result = calculateLoanPayment(300000, 6.5, 30, 60000)
    expect(result).toHaveProperty('financedAmount')
    expect(result).toHaveProperty('monthlyPayment')
    expect(result).toHaveProperty('totalInterest')
    expect(result).toHaveProperty('totalPaid')
    expect(result).toHaveProperty('recommendedMonthlyIncome')
  })

  it('calculates financed amount correctly', () => {
    const result = calculateLoanPayment(300000, 6.5, 30, 60000)
    expect(result.financedAmount).toBe(240000)
  })

  it('handles down payment greater than principal', () => {
    const result = calculateLoanPayment(300000, 6.5, 30, 350000)
    expect(result.financedAmount).toBe(0)
    expect(result.monthlyPayment).toBe(0)
  })

  it('handles zero term years', () => {
    const result = calculateLoanPayment(240000, 6.5, 0, 0)
    expect(result.monthlyPayment).toBe(0)
  })

  it('handles zero interest rate', () => {
    const result = calculateLoanPayment(240000, 0, 30, 0)
    expect(result.totalInterest).toBe(0)
    expect(result.monthlyPayment).toBe(240000 / 360)
  })

  it('calculates recommended monthly income', () => {
    const result = calculateLoanPayment(240000, 6.5, 30, 0)
    expect(result.recommendedMonthlyIncome).toBeCloseTo(result.monthlyPayment / 0.28)
  })
})