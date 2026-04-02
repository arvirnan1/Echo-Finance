export type ValidationRule = {
  min?: number
  max?: number
  required?: boolean
  custom?: (value: number) => string | null
}

export type ValidationResult = {
  valid: boolean
  error: string | null
}

export function validateNumber(value: string | number, rules: ValidationRule): ValidationResult {
  const numValue = typeof value === 'string' ? parseFloat(value) : value

  if (isNaN(numValue)) {
    return { valid: false, error: 'Please enter a valid number' }
  }

  if (rules.required !== false && numValue === 0 && !rules.required) {
    // 0 is valid if not explicitly required
  }

  if (rules.min !== undefined && numValue < rules.min) {
    return { valid: false, error: `Value must be at least ${rules.min}` }
  }

  if (rules.max !== undefined && numValue > rules.max) {
    return { valid: false, error: `Value must be at most ${rules.max}` }
  }

  if (rules.custom) {
    const customError = rules.custom(numValue)
    if (customError) {
      return { valid: false, error: customError }
    }
  }

  return { valid: true, error: null }
}

export function validateAge(value: string | number): ValidationResult {
  return validateNumber(value, { min: 0, max: 120 })
}

export function validateCurrency(value: string | number): ValidationResult {
  return validateNumber(value, { min: 0 })
}

export function validatePercentage(value: string | number): ValidationResult {
  return validateNumber(value, { min: 0, max: 100 })
}

export function validateInterestRate(value: string | number): ValidationResult {
  return validateNumber(value, { min: 0, max: 100 })
}

export function validateYears(value: string | number): ValidationResult {
  return validateNumber(value, { min: 0, max: 100 })
}

export function validateRetirementAge(currentAge: number) {
  return (value: string | number): ValidationResult => {
    const retirementAge = typeof value === 'string' ? parseFloat(value) : value
    
    if (isNaN(retirementAge)) {
      return { valid: false, error: 'Please enter a valid age' }
    }
    
    if (retirementAge <= currentAge) {
      return { valid: false, error: `Retirement age must be greater than current age (${currentAge})` }
    }
    
    if (retirementAge > 100) {
      return { valid: false, error: 'Retirement age must be 100 or less' }
    }
    
    return { valid: true, error: null }
  }
}

export function validateMonthlyPayment(balance: number, annualRate: number) {
  return (value: string | number): ValidationResult => {
    const payment = typeof value === 'string' ? parseFloat(value) : value
    
    if (isNaN(payment)) {
      return { valid: false, error: 'Please enter a valid payment amount' }
    }
    
    if (payment <= 0) {
      return { valid: false, error: 'Payment must be greater than zero' }
    }
    
    const monthlyRate = annualRate / 100 / 12
    const minPayment = balance * monthlyRate
    
    if (monthlyRate > 0 && payment < minPayment) {
      return { 
        valid: false, 
        error: `Payment must be at least $${minPayment.toFixed(2)} to cover monthly interest` 
      }
    }
    
    return { valid: true, error: null }
  }
}

export type FieldConfig = {
  id: string
  label: string
  validate: (value: string) => ValidationResult
}

export type FormState = Record<string, {
  value: string
  error: string | null
  touched: boolean
}>

export function createFormState(fields: FieldConfig[], initialValues?: Record<string, string>): FormState {
  const state: FormState = {}
  
  for (const field of fields) {
    state[field.id] = {
      value: initialValues?.[field.id] ?? '',
      error: null,
      touched: false,
    }
  }
  
  return state
}

export function validateForm(state: FormState, fields: FieldConfig[]): boolean {
  let isValid = true
  
  for (const field of fields) {
    const fieldState = state[field.id]
    const result = field.validate(fieldState.value)
    fieldState.error = result.error
    if (!result.valid) {
      isValid = false
    }
  }
  
  return isValid
}