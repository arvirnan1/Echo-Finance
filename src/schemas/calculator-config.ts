import Ajv, { ErrorObject } from 'ajv'
import addFormats from 'ajv-formats'
import calculatorSchema from './calculator-config.schema.json'

const ajv = new Ajv({ allErrors: true })
addFormats(ajv)

export type CalculatorConfig = {
  id: string
  title: string
  slug: string
  description: string
  stat?: string
  detail?: string
  inputs: InputField[]
  outputs: OutputField[]
}

export type InputField = {
  id: string
  label: string
  type: 'number' | 'text' | 'select'
  placeholder?: string
  prefix?: string
  suffix?: string
  min?: number
  max?: number
  step?: number
  default?: number
  description?: string
  required?: boolean
  validation?: {
    min?: number
    max?: number
    custom?: string
  }
}

export type OutputField = {
  id: string
  label: string
  format: 'currency' | 'percent' | 'number' | 'duration' | 'compact'
  description?: string
}

const validate = ajv.compile(calculatorSchema)

export function validateCalculatorConfig(config: unknown): { valid: boolean; errors: string[] } {
  const valid = validate(config)
  
  if (!valid && validate.errors) {
    const errors = validate.errors.map(
      (err: ErrorObject) => `${err.instancePath || 'root'} ${err.message}${err.params ? ` (${JSON.stringify(err.params)})` : ''}`
    )
    return { valid: false, errors }
  }
  
  return { valid: true, errors: [] }
}

export function validateCalculatorConfigs(configs: CalculatorConfig[]): { valid: boolean; errors: string[] } {
  const allErrors: string[] = []
  
  for (let i = 0; i < configs.length; i++) {
    const result = validateCalculatorConfig(configs[i])
    if (!result.valid) {
      allErrors.push(`Config[${i}] "${configs[i].id}": ${result.errors.join(', ')}`)
    }
  }
  
  return { valid: allErrors.length === 0, errors: allErrors }
}

export { calculatorSchema }