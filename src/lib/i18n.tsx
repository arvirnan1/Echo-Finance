'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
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
    // ── Navigation ──
    'nav.home': 'Home',
    'nav.tools': 'Tools',
    'nav.learn': 'Learn',
    'nav.playbooks': 'Playbooks',
    'nav.methodology': 'Methodology',
    'commandCenter': 'Command Center',

    // ── Currency ──
    'currency.symbol': '$',
    'currency.code': 'USD',

    // ── Language toggle ──
    'language.toggle': 'ID',
    'language.switchFull': 'Switch to Bahasa Indonesia',

    // ── Home Hero ──
    'home.hero.badge': 'Next-Gen Finance',
    'home.hero.title1': 'Master your capital.',
    'home.hero.title2': 'Defy gravity.',
    'home.hero.desc': 'Echo Finance delivers aerospace-grade calculators and precision-engineered guides to elevate your financial trajectory. No noise. Just velocity.',
    'home.hero.engage': 'Engage Systems',
    'home.hero.manuals': 'View Flight Manuals',

    // ── Home Sections ──
    'home.instruments.eyebrow': 'Instruments',
    'home.instruments.title': 'Precision Calculators.',
    'home.instruments.desc': 'Client-side execution, instant feedback loops, and pure computational power for your exact scenarios.',
    'home.instruments.action': 'Initialize All',

    'home.intelligence.eyebrow': 'Intelligence',
    'home.intelligence.title': 'Strategic Frameworks.',
    'home.intelligence.desc': 'Accelerate your knowledge with structured intelligence briefings detailing fundamental mechanics.',
    'home.intelligence.action': 'Access Database',

    'home.logs.eyebrow': 'Logs',
    'home.logs.title': 'Mission Briefings.',
    'home.logs.desc': 'Top-tier operational playbooks for handling debt, maximizing yields, and securing future staging grounds.',
    'home.logs.action': 'View All Logs',

    'home.methodology.title': 'Transparent Architecture.',
    'home.methodology.desc': 'Open-source assumptions, explicit playbooks, and structural integrity built into every calculation. We do not obscurate the math.',
    'home.methodology.coreDirectives': 'Core Directives',
    'home.methodology.reviewSpecs': 'Review Specs',

    // ── Metrics ──
    'metric.0.value': '06',
    'metric.0.label': 'Practical tools',
    'metric.0.detail': 'Budget, safety, debt, investing, retirement, and loan decisions in one place.',
    'metric.1.value': '06',
    'metric.1.label': 'Learning tracks',
    'metric.1.detail': 'A focused library built around cash flow, resilience, debt, and long-term growth.',
    'metric.2.value': '0',
    'metric.2.label': 'Accounts required',
    'metric.2.detail': 'Inputs stay in the browser so visitors can model scenarios without signing in.',

    // ── Calculator Previews ──
    'calc.budget-split.title': 'Budget Split Calculator',
    'calc.budget-split.description': 'Turn monthly income into needs, lifestyle, and future buckets with flexible rules and visible allocation checks.',
    'calc.budget-split.stat': '50 / 30 / 20',
    'calc.budget-split.detail': 'Start with a proven framework, then tune it to your fixed-cost reality without losing sight of savings capacity.',
    'calc.budget-split.category': 'Budgeting',

    'calc.emergency-fund.title': 'Emergency Fund Calculator',
    'calc.emergency-fund.description': 'Size a cash buffer around essential spending, current reserves, and monthly savings pace with milestone comparisons.',
    'calc.emergency-fund.stat': '3 - 9 mo',
    'calc.emergency-fund.detail': 'See lean, balanced, and secure scenarios side by side before deciding how much cash belongs in reserve.',
    'calc.emergency-fund.category': 'Savings',

    'calc.debt-payoff.title': 'Debt Payoff Calculator',
    'calc.debt-payoff.description': 'Estimate time to debt-free, interest drag, and the payoff impact of extra payments with baseline vs accelerated scenarios.',
    'calc.debt-payoff.stat': 'APR aware',
    'calc.debt-payoff.detail': 'Compare the current plan with an accelerated version so you can judge whether an extra payment meaningfully changes the outcome.',
    'calc.debt-payoff.category': 'Debt',

    'calc.savings-growth.title': 'Savings Growth Calculator',
    'calc.savings-growth.description': 'Model compounding over time using an opening balance, monthly contribution, and expected return.',
    'calc.savings-growth.stat': 'Yearly view',
    'calc.savings-growth.detail': 'See how much of the future balance comes from contributions versus market growth instead of relying on one headline number.',
    'calc.savings-growth.category': 'Investing Basics',

    'calc.retirement-target.title': 'Retirement Target Calculator',
    'calc.retirement-target.description': 'Translate a retirement lifestyle into an approximate portfolio target and see whether current saving habits support it.',
    'calc.retirement-target.stat': '4% lens',
    'calc.retirement-target.detail': 'Convert a lifestyle goal into a rough target, then estimate how far your current contribution pace gets you.',
    'calc.retirement-target.category': 'Retirement',

    'calc.loan-payment.title': 'Loan Payment Calculator',
    'calc.loan-payment.description': 'Understand monthly payment, total interest, and the income level needed to support a fixed-term loan.',
    'calc.loan-payment.stat': 'EMI ready',
    'calc.loan-payment.detail': 'Useful for cars, education, and other fixed-term loans where affordability matters as much as the headline rate.',
    'calc.loan-payment.category': 'Planning',

    // ── Learning Tracks ──
    'track.cash-flow-clarity.title': 'Cash flow clarity',
    'track.cash-flow-clarity.description': 'Build a budgeting system you can sustain even when income or spending is lumpy.',
    'track.cash-flow-clarity.signal': 'Weekly spending lanes beat vague monthly guilt.',

    'track.safety-buffer.title': 'Safety buffer',
    'track.safety-buffer.description': 'Decide how much cash reserve is enough before chasing every other goal.',
    'track.safety-buffer.signal': 'Emergency cash should absorb shocks, not idle forever without a role.',

    'track.debt-acceleration.title': 'Debt acceleration',
    'track.debt-acceleration.description': 'Reduce interest drag by knowing exactly when extra payments change the math.',
    'track.debt-acceleration.signal': 'Interest rate and payoff horizon matter more than motivation alone.',

    'track.growth-habits.title': 'Growth habits',
    'track.growth-habits.description': 'Use automation and compounding to make progress even when markets feel noisy.',
    'track.growth-habits.signal': 'Consistency usually matters more than perfect timing for first-time investors.',

    'track.retirement-readiness.title': 'Retirement readiness',
    'track.retirement-readiness.description': 'Turn a distant target into present-day contributions and milestones you can track.',
    'track.retirement-readiness.signal': 'A portfolio goal is easier to act on than a vague retirement age alone.',

    'track.annual-money-resets.title': 'Annual money resets',
    'track.annual-money-resets.description': 'Review costs, goals, insurance, and automation at least once a year.',
    'track.annual-money-resets.signal': 'Small financial drift compounds unless you deliberately reset the system.',

    // ── Guides ──
    'guide.budget-system.title': 'Build a budget system that survives real life',
    'guide.budget-system.category': 'Budgeting',
    'guide.budget-system.readTime': '6 min read',
    'guide.budget-system.excerpt': 'Move beyond ideal percentages and turn income into weekly guardrails, fixed costs, and automatic transfers.',

    'guide.emergency-fund.title': 'Size your emergency fund around risk, not fear',
    'guide.emergency-fund.category': 'Savings',
    'guide.emergency-fund.readTime': '5 min read',
    'guide.emergency-fund.excerpt': 'Use monthly burn rate, job stability, and current reserves to set a buffer that is protective without becoming aimless idle cash.',

    'guide.debt-payoff.title': 'Accelerate debt payoff without wrecking cash flow',
    'guide.debt-payoff.category': 'Debt',
    'guide.debt-payoff.readTime': '7 min read',
    'guide.debt-payoff.excerpt': 'Know how interest compounds, how long the balance will last, and when extra payments materially change the outcome.',

    'guide.savings-habits.title': 'Build savings habits that outlast motivation',
    'guide.savings-habits.category': 'Investing',
    'guide.savings-habits.readTime': '6 min read',
    'guide.savings-habits.excerpt': 'Use automation, compounding, and psychological triggers to make consistent progress without requiring willpower every month.',

    'guide.retirement-basics.title': 'Turn retirement from a vague age into a number',
    'guide.retirement-basics.category': 'Retirement',
    'guide.retirement-basics.readTime': '8 min read',
    'guide.retirement-basics.excerpt': 'Translate desired lifestyle spending into a portfolio target, then calculate the monthly contribution gap you need to close.',

    'guide.annual-money-review.title': 'Run an annual money reset in a weekend',
    'guide.annual-money-review.category': 'Planning',
    'guide.annual-money-review.readTime': '5 min read',
    'guide.annual-money-review.excerpt': 'Use a structured annual review to catch cost drift, update automation, and realign your money system with changing goals.',

    // ── Playbooks ──
    'playbook.debt-vs-invest.title': 'Debt first or invest first?',
    'playbook.debt-vs-invest.question': 'Where should your next extra unit of cash go when both goals matter?',
    'playbook.debt-vs-invest.optionA.title': 'Prioritize debt payoff',
    'playbook.debt-vs-invest.optionA.winsWhen': 'The rate is high, the balance creates stress, or your cash flow needs immediate relief.',
    'playbook.debt-vs-invest.optionB.title': 'Keep investing in parallel',
    'playbook.debt-vs-invest.optionB.winsWhen': 'The debt cost is moderate, you have a starter reserve, and you need to protect long-term compounding or employer matching.',
    'playbook.debt-vs-invest.watchout.0': 'Ignoring liquidity can leave you debt-free on paper but fragile in practice.',
    'playbook.debt-vs-invest.watchout.1': 'Over-optimistic investment return assumptions can make cheap debt look cheaper than it feels in real life.',
    'playbook.debt-vs-invest.nextMove.0': 'Run the debt payoff calculator with and without an extra payment.',
    'playbook.debt-vs-invest.nextMove.1': 'Reserve a baseline monthly investing amount before directing the rest aggressively.',
    'playbook.debt-vs-invest.nextMove.2': 'Review again if rates, income, or emergency savings materially change.',

    'playbook.rent-vs-buy-readiness.title': 'Rent now or prepare to buy later?',
    'playbook.rent-vs-buy-readiness.question': 'Home ownership is not only about the monthly payment. It is about flexibility, cash reserves, and timeline.',
    'playbook.rent-vs-buy-readiness.optionA.title': 'Keep renting for now',
    'playbook.rent-vs-buy-readiness.optionA.winsWhen': 'Mobility matters, savings are thin, or buying would stretch fixed costs too far.',
    'playbook.rent-vs-buy-readiness.optionB.title': 'Build toward a purchase',
    'playbook.rent-vs-buy-readiness.optionB.winsWhen': 'You expect to stay put, have a stable income base, and can handle maintenance plus a stronger cash cushion.',
    'playbook.rent-vs-buy-readiness.watchout.0': 'Buying too early can create a house-rich, cash-poor setup that weakens the rest of the plan.',
    'playbook.rent-vs-buy-readiness.watchout.1': 'Comparing rent only to a mortgage payment usually misses maintenance, taxes, and insurance costs.',
    'playbook.rent-vs-buy-readiness.nextMove.0': 'Use the loan payment calculator with a conservative rate and term.',
    'playbook.rent-vs-buy-readiness.nextMove.1': 'Check whether the emergency fund would still be healthy after upfront housing costs.',
    'playbook.rent-vs-buy-readiness.nextMove.2': 'Treat housing as a total fixed-cost decision, not a status milestone.',

    'playbook.how-much-emergency-fund.title': 'How much emergency fund is enough?',
    'playbook.how-much-emergency-fund.question': 'The right answer changes with your risk profile and how much your household depends on steady income.',
    'playbook.how-much-emergency-fund.optionA.title': 'Lean reserve',
    'playbook.how-much-emergency-fund.optionA.winsWhen': 'Income is stable, benefits are strong, and you want to redirect excess cash toward higher-priority goals after a starter buffer is set.',
    'playbook.how-much-emergency-fund.optionB.title': 'Deeper reserve',
    'playbook.how-much-emergency-fund.optionB.winsWhen': 'Income is volatile, family obligations are higher, or replacing income quickly would be difficult.',
    'playbook.how-much-emergency-fund.watchout.0': 'A reserve that is too small can force new debt at the first shock.',
    'playbook.how-much-emergency-fund.watchout.1': 'A reserve that keeps growing without a reason can slow progress on long-term goals.',
    'playbook.how-much-emergency-fund.nextMove.0': 'Use the emergency fund calculator to compare three, six, and nine months.',
    'playbook.how-much-emergency-fund.nextMove.1': 'Base the target on essentials, not on peak lifestyle spending.',
    'playbook.how-much-emergency-fund.nextMove.2': 'Revisit the target after career, family, or housing changes.',

    // ── Playbook component strings ──
    'playbook.badge': 'Command Playbook',
    'playbook.trajectoryA': 'Trajectory A',
    'playbook.trajectoryB': 'Trajectory B (Optimal)',
    'playbook.anomalies': 'Anomalies & Risks',
    'playbook.execution': 'Execution Sequence',

    // ── Marketing component strings ──
    'card.module': 'Module',
    'card.signal': 'Signal:',
    'card.initiateDownload': 'Initiate Download',

    // ── Tools Page ──
    'tools.hero.eyebrow': 'Calculators',
    'tools.hero.title': 'Do the math.',
    'tools.hero.desc': 'Six calculators covering the most common personal finance decisions. All run client-side — your numbers never leave your browser.',
    'tools.formulas': 'Want to understand the formulas?',
    'tools.methodology': 'Read our methodology →',

    // ── Learn Page ──
    'learn.hero.eyebrow': 'Learn',
    'learn.hero.title': 'Finance without the noise.',
    'learn.hero.desc': 'Each guide is written to be useful, not impressive. Step-by-step explanations, key metrics to track, and relevant calculators linked throughout.',
    'learn.tracks.eyebrow': 'Learning Tracks',
    'learn.tracks.title': 'Six topics, built for beginners.',
    'learn.tracks.desc': 'Start with whichever topic is most pressing right now. Each track is self-contained.',
    'learn.guides.eyebrow': 'All Guides',
    'learn.guides.title': 'Read everything.',
    'learn.guides.desc': 'Six comprehensive guides covering the most important personal finance decisions.',
    'learn.cta.title': 'Want a framework for decisions?',
    'learn.cta.desc': 'Our playbooks walk through common trade-offs: debt vs. invest, rent vs. buy, and how much emergency fund is enough — with no ideological agenda.',
    'learn.cta.button': 'Browse Playbooks',

    // ── Playbooks Page ──
    'playbooks.hero.eyebrow': 'Playbooks',
    'playbooks.hero.title': 'Decisions, not opinions.',
    'playbooks.hero.desc': 'Common trade-offs presented as two coherent positions with their best arguments, watchouts, and next moves. No agenda, no marketing fluff.',
    'playbooks.disclaimer': 'Every playbook reflects a specific decision context. Your situation may require weighting factors differently.',

    // ── Methodology Page ──
    'methodology.hero.eyebrow': 'Methodology',
    'methodology.hero.title': 'How our tools work.',
    'methodology.hero.desc': 'Every calculator shows its assumptions, every result can be verified, and every guide links back to the underlying math. No black boxes.',
    'methodology.principles.eyebrow': 'Core Principles',
    'methodology.principles.title': 'Built on four ideas.',
    'methodology.principles.desc': 'These principles shape every feature we build and every sentence we write.',
    'methodology.assumptions.eyebrow': 'Calculator Assumptions',
    'methodology.assumptions.title': 'What each tool assumes.',
    'methodology.assumptions.desc': 'Every calculator is honest about what it does and does not account for.',
    'methodology.table.tool': 'Tool',
    'methodology.table.assumption': 'Key assumption',
    'methodology.disclaimer.title': 'Not financial advice.',
    'methodology.disclaimer.desc': 'Echo Finance is an educational decision-support tool. The calculators and guides help you understand the math and structure your thinking — they do not account for your full financial picture, tax situation, or personal goals. For advice specific to your circumstances, consult a licensed financial professional.',
    'methodology.disclaimer.note': 'All calculations run entirely in your browser. No data is stored or transmitted.',

    // ── Methodology Principles ──
    'principle.0.title': 'Action over abstraction',
    'principle.0.body': 'Each page is designed to move from concept to a concrete number, comparison, or next step instead of stopping at general advice.',
    'principle.1.title': 'Transparent assumptions',
    'principle.1.body': 'Every calculator uses visible assumptions so users can understand what is driving the result and where judgment still matters.',
    'principle.2.title': 'Privacy by default',
    'principle.2.body': 'Version one is intentionally account-free. Visitors can model scenarios without handing over personal financial data.',
    'principle.3.title': 'Education, not personal advice',
    'principle.3.body': 'The site is an educational decision-support layer. It does not replace licensed professional advice or context-specific planning.',

    // ── Assumption Rows ──
    'assumption.budget-split.tool': 'Budget split',
    'assumption.budget-split.assumption': 'Percent allocations are user-defined and should sum to 100 for a complete plan.',
    'assumption.emergency-fund.tool': 'Emergency fund',
    'assumption.emergency-fund.assumption': 'Targets are based on essential monthly expenses and simple contribution pacing.',
    'assumption.debt-payoff.tool': 'Debt payoff',
    'assumption.debt-payoff.assumption': 'Interest is modeled monthly using the stated APR and a fixed payment amount.',
    'assumption.savings-growth.tool': 'Savings growth',
    'assumption.savings-growth.assumption': 'Returns are estimated monthly and do not account for taxes, fees, or market volatility path.',
    'assumption.retirement-target.tool': 'Retirement target',
    'assumption.retirement-target.assumption': 'The planning view uses a withdrawal-rate shortcut and a user-selected annual return.',
    'assumption.loan-payment.tool': 'Loan payment',
    'assumption.loan-payment.assumption': 'Payments follow a fixed-rate amortization model with equal monthly installments.',

    // ── Footer ──
    'footer.tagline': 'Aerospace-grade financial instruments.',
    'footer.disclaimer': 'Echo Finance provides computational scenarios and high-fidelity frameworks. Not financial advice. Execute at your own trajectory.',
    'footer.clientSecurity': 'Client Security',
    'footer.zeroLatency': 'Zero Latency',
    'footer.openVariables': 'Open Variables',
    'footer.coordinates': 'Coordinates',
    'footer.systemSpecs': 'System Specs',
    'footer.spec1': 'Zero server-side data collection.',
    'footer.spec2': 'Transparent mathematical formulas.',
    'footer.spec3': 'Playbooks structured for direct action.',
    'footer.systems': 'Systems',
    'footer.operational': 'All Systems Operational',

    // ── Calculator form labels ──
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

    // ── Results ──
    'result.retirementTarget': 'Retirement target',
    'result.monthlyPayment': 'Monthly payment',
    'result.emergencyFund': 'Emergency fund target',
    'result.savingsGoal': 'Savings goal',
    'result.debtFree': 'Debt-free date',
    'result.budgetSplit': 'Budget split',
  },

  id: {
    // ── Navigasi ──
    'nav.home': 'Beranda',
    'nav.tools': 'Alat',
    'nav.learn': 'Pelajari',
    'nav.playbooks': 'Panduan',
    'nav.methodology': 'Metodologi',
    'commandCenter': 'Pusat Komando',

    // ── Mata Uang ──
    'currency.symbol': 'Rp.',
    'currency.code': 'IDR',

    // ── Toggle Bahasa ──
    'language.toggle': 'EN',
    'language.switchFull': 'Ganti ke English',

    // ── Hero Beranda ──
    'home.hero.badge': 'Keuangan Kecepatan Tinggi',
    'home.hero.title1': 'Kuasai modal Anda.',
    'home.hero.title2': 'Lawan gravitasi.',
    'home.hero.desc': 'Echo Finance menghadirkan kalkulator tingkat tinggi dan panduan rekayasa presisi untuk meningkatkan lintasan finansial Anda. Tanpa kebisingan. Hanya kecepatan.',
    'home.hero.engage': 'Aktifkan Sistem',
    'home.hero.manuals': 'Lihat Panduan Penerbangan',

    // ── Bagian Beranda ──
    'home.instruments.eyebrow': 'Instrumen',
    'home.instruments.title': 'Kalkulator Presisi.',
    'home.instruments.desc': 'Eksekusi di sisi klien, loop umpan balik instan, dan daya komputasi murni untuk skenario tepat Anda.',
    'home.instruments.action': 'Inisialisasi Semua',

    'home.intelligence.eyebrow': 'Intelijen',
    'home.intelligence.title': 'Kerangka Strategis.',
    'home.intelligence.desc': 'Percepat pengetahuan Anda dengan briefing intelijen terstruktur yang menjelaskan mekanisme fundamental.',
    'home.intelligence.action': 'Akses Basis Data',

    'home.logs.eyebrow': 'Log',
    'home.logs.title': 'Briefing Misi.',
    'home.logs.desc': 'Playbook operasional tingkat atas untuk menangani utang, memaksimalkan hasil, dan mengamankan staging ground masa depan.',
    'home.logs.action': 'Lihat Semua Log',

    'home.methodology.title': 'Arsitektur Transparan.',
    'home.methodology.desc': 'Asumsi open-source, playbook eksplisit, dan integritas struktural yang dibangun ke dalam setiap perhitungan. Kami tidak mengaburkan matematikanya.',
    'home.methodology.coreDirectives': 'Direktif Inti',
    'home.methodology.reviewSpecs': 'Tinjau Spesifikasi',

    // ── Metrik ──
    'metric.0.value': '06',
    'metric.0.label': 'Alat praktis',
    'metric.0.detail': 'Anggaran, keamanan, utang, investasi, pensiun, dan keputusan pinjaman di satu tempat.',
    'metric.1.value': '06',
    'metric.1.label': 'Jalur pembelajaran',
    'metric.1.detail': 'Perpustakaan terfokus yang dibangun seputar arus kas, ketahanan, utang, dan pertumbuhan jangka panjang.',
    'metric.2.value': '0',
    'metric.2.label': 'Akun dibutuhkan',
    'metric.2.detail': 'Input tetap di browser sehingga pengunjung dapat memodelkan skenario tanpa masuk.',

    // ── Pratinjau Kalkulator ──
    'calc.budget-split.title': 'Kalkulator Pembagian Anggaran',
    'calc.budget-split.description': 'Ubah pendapatan bulanan menjadi kebutuhan, gaya hidup, dan ember masa depan dengan aturan fleksibel dan pemeriksaan alokasi.',
    'calc.budget-split.stat': '50 / 30 / 20',
    'calc.budget-split.detail': 'Mulai dengan kerangka yang terbukti, lalu sesuaikan dengan realitas biaya tetap Anda tanpa kehilangan kapasitas tabungan.',
    'calc.budget-split.category': 'Penganggaran',

    'calc.emergency-fund.title': 'Kalkulator Dana Darurat',
    'calc.emergency-fund.description': 'Tentukan buffer kas berdasarkan pengeluaran esensial, cadangan saat ini, dan laju tabungan bulanan dengan perbandingan target.',
    'calc.emergency-fund.stat': '3 - 9 bln',
    'calc.emergency-fund.detail': 'Lihat skenario hemat, seimbang, dan aman berdampingan sebelum memutuskan berapa banyak kas yang harus disimpan.',
    'calc.emergency-fund.category': 'Tabungan',

    'calc.debt-payoff.title': 'Kalkulator Pelunasan Utang',
    'calc.debt-payoff.description': 'Perkirakan waktu bebas utang, beban bunga, dan dampak pembayaran ekstra dengan skenario dasar vs dipercepat.',
    'calc.debt-payoff.stat': 'Sadar APR',
    'calc.debt-payoff.detail': 'Bandingkan rencana saat ini dengan versi dipercepat untuk menilai apakah pembayaran ekstra mengubah hasil secara signifikan.',
    'calc.debt-payoff.category': 'Utang',

    'calc.savings-growth.title': 'Kalkulator Pertumbuhan Tabungan',
    'calc.savings-growth.description': 'Modelkan bunga majemuk dari waktu ke waktu menggunakan saldo awal, kontribusi bulanan, dan return yang diharapkan.',
    'calc.savings-growth.stat': 'Tampilan tahunan',
    'calc.savings-growth.detail': 'Lihat berapa banyak saldo masa depan berasal dari kontribusi versus pertumbuhan pasar alih-alih mengandalkan satu angka.',
    'calc.savings-growth.category': 'Dasar Investasi',

    'calc.retirement-target.title': 'Kalkulator Target Pensiun',
    'calc.retirement-target.description': 'Terjemahkan gaya hidup pensiun menjadi target portofolio perkiraan dan lihat apakah kebiasaan menabung saat ini mendukungnya.',
    'calc.retirement-target.stat': 'Lensa 4%',
    'calc.retirement-target.detail': 'Ubah tujuan gaya hidup menjadi target kasar, lalu perkirakan seberapa jauh kontribusi Anda saat ini membawa Anda.',
    'calc.retirement-target.category': 'Pensiun',

    'calc.loan-payment.title': 'Kalkulator Pembayaran Pinjaman',
    'calc.loan-payment.description': 'Pahami pembayaran bulanan, total bunga, dan tingkat pendapatan yang diperlukan untuk mendukung pinjaman berjangka tetap.',
    'calc.loan-payment.stat': 'Siap EMI',
    'calc.loan-payment.detail': 'Berguna untuk mobil, pendidikan, dan pinjaman berjangka tetap lainnya di mana keterjangkauan sama pentingnya dengan suku bunga.',
    'calc.loan-payment.category': 'Perencanaan',

    // ── Jalur Pembelajaran ──
    'track.cash-flow-clarity.title': 'Kejelasan arus kas',
    'track.cash-flow-clarity.description': 'Bangun sistem penganggaran yang dapat Anda pertahankan bahkan saat pendapatan atau pengeluaran tidak stabil.',
    'track.cash-flow-clarity.signal': 'Jalur pengeluaran mingguan mengalahkan rasa bersalah bulanan yang samar.',

    'track.safety-buffer.title': 'Buffer keamanan',
    'track.safety-buffer.description': 'Tentukan berapa banyak cadangan kas yang cukup sebelum mengejar semua tujuan lainnya.',
    'track.safety-buffer.signal': 'Kas darurat harus menyerap guncangan, bukan menganggur selamanya tanpa peran.',

    'track.debt-acceleration.title': 'Akselerasi utang',
    'track.debt-acceleration.description': 'Kurangi beban bunga dengan mengetahui persis kapan pembayaran ekstra mengubah perhitungan.',
    'track.debt-acceleration.signal': 'Suku bunga dan horizon pelunasan lebih penting daripada motivasi saja.',

    'track.growth-habits.title': 'Kebiasaan pertumbuhan',
    'track.growth-habits.description': 'Gunakan otomatisasi dan bunga majemuk untuk membuat kemajuan bahkan saat pasar terasa berisik.',
    'track.growth-habits.signal': 'Konsistensi biasanya lebih penting daripada timing sempurna untuk investor pemula.',

    'track.retirement-readiness.title': 'Kesiapan pensiun',
    'track.retirement-readiness.description': 'Ubah target jauh menjadi kontribusi dan milestone hari ini yang dapat Anda lacak.',
    'track.retirement-readiness.signal': 'Tujuan portofolio lebih mudah ditindaklanjuti daripada usia pensiun samar saja.',

    'track.annual-money-resets.title': 'Reset uang tahunan',
    'track.annual-money-resets.description': 'Tinjau biaya, tujuan, asuransi, dan otomatisasi setidaknya setahun sekali.',
    'track.annual-money-resets.signal': 'Penyimpangan finansial kecil menjadi besar kecuali Anda sengaja mereset sistem.',

    // ── Panduan ──
    'guide.budget-system.title': 'Bangun sistem anggaran yang bertahan di kehidupan nyata',
    'guide.budget-system.category': 'Penganggaran',
    'guide.budget-system.readTime': '6 menit baca',
    'guide.budget-system.excerpt': 'Lampaui persentase ideal dan ubah pendapatan menjadi pembatas mingguan, biaya tetap, dan transfer otomatis.',

    'guide.emergency-fund.title': 'Tentukan dana darurat berdasar risiko, bukan ketakutan',
    'guide.emergency-fund.category': 'Tabungan',
    'guide.emergency-fund.readTime': '5 menit baca',
    'guide.emergency-fund.excerpt': 'Gunakan burn rate bulanan, stabilitas kerja, dan cadangan saat ini untuk menetapkan buffer yang melindungi tanpa menjadi kas menganggur.',

    'guide.debt-payoff.title': 'Percepat pelunasan utang tanpa merusak arus kas',
    'guide.debt-payoff.category': 'Utang',
    'guide.debt-payoff.readTime': '7 menit baca',
    'guide.debt-payoff.excerpt': 'Ketahui bagaimana bunga berbunga, berapa lama saldo bertahan, dan kapan pembayaran ekstra benar-benar mengubah hasil.',

    'guide.savings-habits.title': 'Bangun kebiasaan menabung yang bertahan lebih lama dari motivasi',
    'guide.savings-habits.category': 'Investasi',
    'guide.savings-habits.readTime': '6 menit baca',
    'guide.savings-habits.excerpt': 'Gunakan otomatisasi, bunga majemuk, dan pemicu psikologis untuk membuat kemajuan konsisten tanpa membutuhkan tekad setiap bulan.',

    'guide.retirement-basics.title': 'Ubah pensiun dari usia samar menjadi angka',
    'guide.retirement-basics.category': 'Pensiun',
    'guide.retirement-basics.readTime': '8 menit baca',
    'guide.retirement-basics.excerpt': 'Terjemahkan pengeluaran gaya hidup yang diinginkan menjadi target portofolio, lalu hitung gap kontribusi bulanan.',

    'guide.annual-money-review.title': 'Jalankan reset uang tahunan dalam satu akhir pekan',
    'guide.annual-money-review.category': 'Perencanaan',
    'guide.annual-money-review.readTime': '5 menit baca',
    'guide.annual-money-review.excerpt': 'Gunakan tinjauan tahunan terstruktur untuk menangkap drift biaya, memperbarui otomatisasi, dan menyelaraskan sistem uang Anda.',

    // ── Playbook ──
    'playbook.debt-vs-invest.title': 'Bayar utang dulu atau investasi dulu?',
    'playbook.debt-vs-invest.question': 'Ke mana unit kas ekstra berikutnya harus mengalir jika kedua tujuan sama pentingnya?',
    'playbook.debt-vs-invest.optionA.title': 'Prioritaskan pelunasan utang',
    'playbook.debt-vs-invest.optionA.winsWhen': 'Suku bunganya tinggi, saldo menciptakan stres, atau arus kas Anda membutuhkan keringanan segera.',
    'playbook.debt-vs-invest.optionB.title': 'Tetap investasi secara paralel',
    'playbook.debt-vs-invest.optionB.winsWhen': 'Biaya utang moderat, Anda memiliki cadangan awal, dan Anda perlu melindungi bunga majemuk jangka panjang atau matching perusahaan.',
    'playbook.debt-vs-invest.watchout.0': 'Mengabaikan likuiditas bisa membuat Anda bebas utang di atas kertas namun rapuh dalam praktik.',
    'playbook.debt-vs-invest.watchout.1': 'Asumsi return investasi yang terlalu optimis bisa membuat utang murah terlihat lebih murah dari yang dirasakan.',
    'playbook.debt-vs-invest.nextMove.0': 'Jalankan kalkulator pelunasan utang dengan dan tanpa pembayaran ekstra.',
    'playbook.debt-vs-invest.nextMove.1': 'Sisihkan jumlah investasi bulanan dasar sebelum mengarahkan sisanya secara agresif.',
    'playbook.debt-vs-invest.nextMove.2': 'Tinjau kembali jika suku bunga, pendapatan, atau tabungan darurat berubah signifikan.',

    'playbook.rent-vs-buy-readiness.title': 'Sewa sekarang atau bersiap membeli nanti?',
    'playbook.rent-vs-buy-readiness.question': 'Kepemilikan rumah bukan hanya soal pembayaran bulanan. Ini tentang fleksibilitas, cadangan kas, dan timeline.',
    'playbook.rent-vs-buy-readiness.optionA.title': 'Tetap menyewa untuk saat ini',
    'playbook.rent-vs-buy-readiness.optionA.winsWhen': 'Mobilitas penting, tabungan tipis, atau pembelian akan meregangkan biaya tetap terlalu jauh.',
    'playbook.rent-vs-buy-readiness.optionB.title': 'Bangun menuju pembelian',
    'playbook.rent-vs-buy-readiness.optionB.winsWhen': 'Anda berencana menetap, memiliki basis pendapatan stabil, dan mampu menangani pemeliharaan plus cadangan kas yang lebih kuat.',
    'playbook.rent-vs-buy-readiness.watchout.0': 'Membeli terlalu dini bisa menciptakan setup kaya rumah, miskin kas yang melemahkan rencana keseluruhan.',
    'playbook.rent-vs-buy-readiness.watchout.1': 'Membandingkan sewa hanya dengan pembayaran hipotek biasanya melewatkan biaya pemeliharaan, pajak, dan asuransi.',
    'playbook.rent-vs-buy-readiness.nextMove.0': 'Gunakan kalkulator pembayaran pinjaman dengan suku bunga dan jangka waktu konservatif.',
    'playbook.rent-vs-buy-readiness.nextMove.1': 'Periksa apakah dana darurat masih sehat setelah biaya perumahan di muka.',
    'playbook.rent-vs-buy-readiness.nextMove.2': 'Perlakukan perumahan sebagai keputusan total biaya tetap, bukan pencapaian status.',

    'playbook.how-much-emergency-fund.title': 'Berapa banyak dana darurat yang cukup?',
    'playbook.how-much-emergency-fund.question': 'Jawaban yang tepat berubah sesuai profil risiko Anda dan seberapa besar rumah tangga Anda bergantung pada pendapatan tetap.',
    'playbook.how-much-emergency-fund.optionA.title': 'Cadangan minimal',
    'playbook.how-much-emergency-fund.optionA.winsWhen': 'Pendapatan stabil, tunjangan kuat, dan Anda ingin mengalihkan kelebihan kas ke tujuan prioritas lebih tinggi setelah buffer awal disiapkan.',
    'playbook.how-much-emergency-fund.optionB.title': 'Cadangan lebih dalam',
    'playbook.how-much-emergency-fund.optionB.winsWhen': 'Pendapatan volatile, kewajiban keluarga lebih tinggi, atau mengganti pendapatan dengan cepat akan sulit.',
    'playbook.how-much-emergency-fund.watchout.0': 'Cadangan yang terlalu kecil bisa memaksakan utang baru di guncangan pertama.',
    'playbook.how-much-emergency-fund.watchout.1': 'Cadangan yang terus tumbuh tanpa alasan bisa memperlambat kemajuan tujuan jangka panjang.',
    'playbook.how-much-emergency-fund.nextMove.0': 'Gunakan kalkulator dana darurat untuk membandingkan tiga, enam, dan sembilan bulan.',
    'playbook.how-much-emergency-fund.nextMove.1': 'Dasarkan target pada kebutuhan pokok, bukan pada pengeluaran gaya hidup puncak.',
    'playbook.how-much-emergency-fund.nextMove.2': 'Kunjungi kembali target setelah perubahan karir, keluarga, atau perumahan.',

    // ── String komponen Playbook ──
    'playbook.badge': 'Playbook Komando',
    'playbook.trajectoryA': 'Trajektori A',
    'playbook.trajectoryB': 'Trajektori B (Optimal)',
    'playbook.anomalies': 'Anomali & Risiko',
    'playbook.execution': 'Urutan Eksekusi',

    // ── String komponen Marketing ──
    'card.module': 'Modul',
    'card.signal': 'Sinyal:',
    'card.initiateDownload': 'Mulai Unduhan',

    // ── Halaman Alat ──
    'tools.hero.eyebrow': 'Kalkulator',
    'tools.hero.title': 'Hitung sekarang.',
    'tools.hero.desc': 'Enam kalkulator mencakup keputusan keuangan pribadi paling umum. Semua berjalan di sisi klien — angka Anda tidak pernah meninggalkan browser.',
    'tools.formulas': 'Ingin memahami rumusnya?',
    'tools.methodology': 'Baca metodologi kami →',

    // ── Halaman Pelajari ──
    'learn.hero.eyebrow': 'Pelajari',
    'learn.hero.title': 'Keuangan tanpa kebisingan.',
    'learn.hero.desc': 'Setiap panduan ditulis untuk berguna, bukan untuk mengesankan. Penjelasan langkah demi langkah, metrik kunci untuk dilacak, dan kalkulator terkait.',
    'learn.tracks.eyebrow': 'Jalur Pembelajaran',
    'learn.tracks.title': 'Enam topik, dibangun untuk pemula.',
    'learn.tracks.desc': 'Mulai dengan topik mana pun yang paling mendesak saat ini. Setiap jalur berdiri sendiri.',
    'learn.guides.eyebrow': 'Semua Panduan',
    'learn.guides.title': 'Baca semuanya.',
    'learn.guides.desc': 'Enam panduan komprehensif yang mencakup keputusan keuangan pribadi paling penting.',
    'learn.cta.title': 'Ingin kerangka kerja untuk keputusan?',
    'learn.cta.desc': 'Playbook kami membahas trade-off umum: utang vs. investasi, sewa vs. beli, dan berapa banyak dana darurat yang cukup — tanpa agenda ideologis.',
    'learn.cta.button': 'Jelajahi Playbook',

    // ── Halaman Playbook ──
    'playbooks.hero.eyebrow': 'Playbook',
    'playbooks.hero.title': 'Keputusan, bukan opini.',
    'playbooks.hero.desc': 'Trade-off umum disajikan sebagai dua posisi koheren dengan argumen terbaik, peringatan, dan langkah selanjutnya. Tanpa agenda, tanpa jargon pemasaran.',
    'playbooks.disclaimer': 'Setiap playbook mencerminkan konteks keputusan tertentu. Situasi Anda mungkin memerlukan pembobotan faktor yang berbeda.',

    // ── Halaman Metodologi ──
    'methodology.hero.eyebrow': 'Metodologi',
    'methodology.hero.title': 'Cara kerja alat kami.',
    'methodology.hero.desc': 'Setiap kalkulator menunjukkan asumsinya, setiap hasil dapat diverifikasi, dan setiap panduan terhubung ke matematika yang mendasarinya. Tanpa kotak hitam.',
    'methodology.principles.eyebrow': 'Prinsip Inti',
    'methodology.principles.title': 'Dibangun di atas empat ide.',
    'methodology.principles.desc': 'Prinsip-prinsip ini membentuk setiap fitur yang kami bangun dan setiap kalimat yang kami tulis.',
    'methodology.assumptions.eyebrow': 'Asumsi Kalkulator',
    'methodology.assumptions.title': 'Apa yang diasumsikan setiap alat.',
    'methodology.assumptions.desc': 'Setiap kalkulator jujur tentang apa yang diperhitungkan dan tidak diperhitungkan.',
    'methodology.table.tool': 'Alat',
    'methodology.table.assumption': 'Asumsi utama',
    'methodology.disclaimer.title': 'Bukan nasihat keuangan.',
    'methodology.disclaimer.desc': 'Echo Finance adalah alat pendukung keputusan pendidikan. Kalkulator dan panduan membantu Anda memahami matematika dan menyusun pemikiran — tidak memperhitungkan gambaran keuangan lengkap, situasi pajak, atau tujuan pribadi Anda. Untuk saran khusus sesuai kondisi Anda, konsultasikan dengan profesional keuangan berlisensi.',
    'methodology.disclaimer.note': 'Semua perhitungan berjalan sepenuhnya di browser Anda. Tidak ada data yang disimpan atau ditransmisikan.',

    // ── Prinsip Metodologi ──
    'principle.0.title': 'Aksi di atas abstraksi',
    'principle.0.body': 'Setiap halaman dirancang untuk bergerak dari konsep ke angka konkret, perbandingan, atau langkah berikutnya daripada berhenti di saran umum.',
    'principle.1.title': 'Asumsi transparan',
    'principle.1.body': 'Setiap kalkulator menggunakan asumsi yang terlihat sehingga pengguna dapat memahami apa yang mendorong hasil dan di mana penilaian masih penting.',
    'principle.2.title': 'Privasi secara default',
    'principle.2.body': 'Versi satu sengaja tanpa akun. Pengunjung dapat memodelkan skenario tanpa menyerahkan data keuangan pribadi.',
    'principle.3.title': 'Edukasi, bukan nasihat pribadi',
    'principle.3.body': 'Situs ini adalah lapisan pendukung keputusan edukatif. Tidak menggantikan nasihat profesional berlisensi atau perencanaan konteks-spesifik.',

    // ── Baris Asumsi ──
    'assumption.budget-split.tool': 'Pembagian anggaran',
    'assumption.budget-split.assumption': 'Alokasi persentase ditentukan pengguna dan harus berjumlah 100 untuk rencana lengkap.',
    'assumption.emergency-fund.tool': 'Dana darurat',
    'assumption.emergency-fund.assumption': 'Target didasarkan pada pengeluaran bulanan esensial dan laju kontribusi sederhana.',
    'assumption.debt-payoff.tool': 'Pelunasan utang',
    'assumption.debt-payoff.assumption': 'Bunga dimodelkan bulanan menggunakan APR yang disebutkan dan jumlah pembayaran tetap.',
    'assumption.savings-growth.tool': 'Pertumbuhan tabungan',
    'assumption.savings-growth.assumption': 'Return diperkirakan bulanan dan tidak memperhitungkan pajak, biaya, atau volatilitas pasar.',
    'assumption.retirement-target.tool': 'Target pensiun',
    'assumption.retirement-target.assumption': 'Tampilan perencanaan menggunakan shortcut tingkat penarikan dan return tahunan yang dipilih pengguna.',
    'assumption.loan-payment.tool': 'Pembayaran pinjaman',
    'assumption.loan-payment.assumption': 'Pembayaran mengikuti model amortisasi suku bunga tetap dengan cicilan bulanan sama.',

    // ── Footer ──
    'footer.tagline': 'Instrumen keuangan tingkat dirgantara.',
    'footer.disclaimer': 'Echo Finance menyediakan skenario komputasional dan kerangka kerja presisi tinggi. Bukan nasihat keuangan. Eksekusi sesuai lintasan Anda sendiri.',
    'footer.clientSecurity': 'Keamanan Klien',
    'footer.zeroLatency': 'Latensi Nol',
    'footer.openVariables': 'Variabel Terbuka',
    'footer.coordinates': 'Koordinat',
    'footer.systemSpecs': 'Spesifikasi Sistem',
    'footer.spec1': 'Nol pengumpulan data sisi server.',
    'footer.spec2': 'Formula matematika transparan.',
    'footer.spec3': 'Playbook terstruktur untuk aksi langsung.',
    'footer.systems': 'Sistem',
    'footer.operational': 'Semua Sistem Beroperasi',

    // ── Label form kalkulator ──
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

    // ── Hasil ──
    'result.retirementTarget': 'Target pensiun',
    'result.monthlyPayment': 'Pembayaran bulanan',
    'result.emergencyFund': 'Target dana darurat',
    'result.savingsGoal': 'Target tabungan',
    'result.debtFree': 'Tanggal bebas hutang',
    'result.budgetSplit': 'Pembagian anggaran',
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
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Language | null
    if (stored && (stored === 'en' || stored === 'id')) {
      setLanguageState(stored)
    }
  }, [])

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
