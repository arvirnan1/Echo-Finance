'use client'

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react'

type Language = 'en' | 'id'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  currency: string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.tools': 'Tools',
    'nav.learn': 'Learn',
    'nav.playbooks': 'Playbooks',
    'nav.methodology': 'Methodology',
    'currency.symbol': '$',
    'currency.code': 'USD',
    'calculator.currentAge': 'Current age',
    'calculator.retirementAge': 'Target retirement age',
    'calculator.currentSavings': 'Current retirement savings',
    'calculator.monthlyContribution': 'Monthly contribution',
    'calculator.returnRate': 'Annual return rate',
    'calculator.desiredSpending': 'Desired annual spending',
    'calculator.withdrawalRate': 'Safe withdrawal rate',
    'calculator.loanAmount': 'Loan amount',
    'calculator.interestRate': 'Interest rate',
    'calculator.loanTerm': 'Loan term (years)',
    'calculator.downPayment': 'Down payment',
    'calculator.monthlyIncome': 'Monthly income',
    'calculator.essentialSpending': 'Essential monthly spending',
    'calculator.emergencyMonths': 'Months of emergency fund',
    'calculator.savingsCurrent': 'Current savings',
    'calculator.monthlySavings': 'Monthly savings contribution',
    'calculator.initialAmount': 'Initial amount',
    'calculator.savingsGoal': 'Savings goal',
    'calculator.timeHorizon': 'Time horizon (years)',
    'calculator.currentBalance': 'Current balance',
    'calculator.creditCardDebt': 'Credit card balance',
    'calculator.interestRateAnnual': 'Annual interest rate',
    'calculator.monthlyPayment': 'Monthly payment',
    'calculator.additionalPayment': 'Additional monthly payment',
    'calculator.needs': 'Needs',
    'calculator.wants': 'Wants',
    'calculator.savings': 'Savings',
    'result.retirementTarget': 'Retirement target',
    'result.monthlyPayment': 'Monthly payment',
    'result.emergencyFund': 'Emergency fund target',
    'result.savingsGoal': 'Savings goal',
    'result.debtFree': 'Debt-free date',
    'result.budgetSplit': 'Budget split',
    'commandCenter': 'Command Center',
    'language.toggle': 'ID',
  },
  id: {
    'nav.home': 'Beranda',
    'nav.tools': 'Alat',
    'nav.learn': 'Pelajari',
    'nav.playbooks': 'Panduan',
    'nav.methodology': 'Metodologi',
    'currency.symbol': 'Rp.',
    'currency.code': 'IDR',
    'calculator.currentAge': 'Usia saat ini',
    'calculator.retirementAge': 'Usia pensiun target',
    'calculator.currentSavings': 'Tabungan pensiun saat ini',
    'calculator.monthlyContribution': 'Kontribusi bulanan',
    'calculator.returnRate': 'Tingkat pengembalian tahunan',
    'calculator.desiredSpending': 'Pengeluaran tahunan yang diinginkan',
    'calculator.withdrawalRate': 'Tingkat penarikan aman',
    'calculator.loanAmount': 'Jumlah pinjaman',
    'calculator.interestRate': 'Suku bunga',
    'calculator.loanTerm': 'Jangka waktu pinjaman (tahun)',
    'calculator.downPayment': 'Uang muka',
    'calculator.monthlyIncome': 'Pendapatan bulanan',
    'calculator.essentialSpending': 'Pengeluaran bulanan essential',
    'calculator.emergencyMonths': 'Bulan dana darurat',
    'calculator.savingsCurrent': 'Tabungan saat ini',
    'calculator.monthlySavings': 'Kontribusi tabungan bulanan',
    'calculator.initialAmount': 'Jumlah awal',
    'calculator.savingsGoal': 'Target tabungan',
    'calculator.timeHorizon': 'Jangka waktu (tahun)',
    'calculator.currentBalance': 'Saldo saat ini',
    'calculator.creditCardDebt': 'Saldo kartu kredit',
    'calculator.interestRateAnnual': 'Suku bunga tahunan',
    'calculator.monthlyPayment': 'Pembayaran bulanan',
    'calculator.additionalPayment': 'Pembayaran tambahan bulanan',
    'calculator.needs': 'Kebutuhan',
    'calculator.wants': 'Keinginan',
    'calculator.savings': 'Tabungan',
    'result.retirementTarget': 'Target pensiun',
    'result.monthlyPayment': 'Pembayaran bulanan',
    'result.emergencyFund': 'Target dana darurat',
    'result.savingsGoal': 'Target tabungan',
    'result.debtFree': 'Tanggal bebas hutang',
    'result.budgetSplit': 'Pembagian anggaran',
    'commandCenter': 'Pusat Komando',
    'language.toggle': 'EN',
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
)

const STORAGE_KEY = 'echo-finance-language'

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en'
  const stored = localStorage.getItem(STORAGE_KEY) as Language | null
  if (stored && (stored === 'en' || stored === 'id')) {
    return stored
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => getInitialLanguage())

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem(STORAGE_KEY, lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  const currency = translations[language]['currency.symbol']

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currency }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

export function useCurrency() {
  const { currency } = useLanguage()
  return currency
}
