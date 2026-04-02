import { validateCalculatorConfigs, CalculatorConfig } from './calculator-config'

const sampleConfigs: CalculatorConfig[] = [
  {
    id: 'budget-split',
    title: 'Budget split',
    slug: 'budget-split',
    description: 'Turn monthly income into needs, lifestyle, and future buckets.',
    stat: '50 / 30 / 20',
    detail: 'Start with a proven framework, then tune it to your real fixed-cost profile.',
    inputs: [
      {
        id: 'monthlyIncome',
        label: 'Monthly income',
        type: 'number',
        prefix: '$',
        min: 0,
        default: 5000,
        validation: { min: 0 }
      },
      {
        id: 'needsShare',
        label: 'Needs',
        type: 'number',
        suffix: '%',
        min: 0,
        max: 100,
        default: 50,
        validation: { min: 0, max: 100 }
      },
      {
        id: 'wantsShare',
        label: 'Wants',
        type: 'number',
        suffix: '%',
        min: 0,
        max: 100,
        default: 30,
        validation: { min: 0, max: 100 }
      },
      {
        id: 'futureShare',
        label: 'Future',
        type: 'number',
        suffix: '%',
        min: 0,
        max: 100,
        default: 20,
        validation: { min: 0, max: 100 }
      }
    ],
    outputs: [
      {
        id: 'needsAmount',
        label: 'Needs amount',
        format: 'currency'
      },
      {
        id: 'wantsAmount',
        label: 'Wants amount',
        format: 'currency'
      },
      {
        id: 'futureAmount',
        label: 'Future amount',
        format: 'currency'
      }
    ]
  }
]

const result = validateCalculatorConfigs(sampleConfigs)
console.log('Validation result:', result)