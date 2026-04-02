import { useState, useCallback, useMemo } from 'react'
import type { FieldConfig, FormState, ValidationResult } from './validation'

export function useFormValidation(fields: FieldConfig[], initialValues?: Record<string, string>) {
  const [formState, setFormState] = useState<FormState>(() => {
    const state: FormState = {}
    for (const field of fields) {
      state[field.id] = {
        value: initialValues?.[field.id] ?? '',
        error: null,
        touched: false,
      }
    }
    return state
  })

  const setValue = useCallback((id: string, value: string) => {
    setFormState((prev) => {
      const field = fields.find((f) => f.id === id)
      if (!field) return prev

      const result = field.validate(value)
      return {
        ...prev,
        [id]: {
          value,
          error: result.error,
          touched: prev[id].touched,
        },
      }
    })
  }, [fields])

  const setTouched = useCallback((id: string) => {
    setFormState((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        touched: true,
      },
    }))
  }, [])

  const validateAll = useCallback((): boolean => {
    let isValid = true
    
    setFormState((prev) => {
      const newState = { ...prev }
      
      for (const field of fields) {
        const result = field.validate(newState[field.id].value)
        newState[field.id] = {
          ...newState[field.id],
          error: result.error,
          touched: true,
        }
        if (!result.valid) {
          isValid = false
        }
      }
      
      return newState
    })
    
    return isValid
  }, [fields])

  const resetForm = useCallback((newInitialValues?: Record<string, string>) => {
    setFormState(() => {
      const state: FormState = {}
      for (const field of fields) {
        state[field.id] = {
          value: newInitialValues?.[field.id] ?? '',
          error: null,
          touched: false,
        }
      }
      return state
    })
  }, [fields])

  const getValues = useCallback((): Record<string, string> => {
    const values: Record<string, string> = {}
    for (const field of fields) {
      values[field.id] = formState[field.id]?.value ?? ''
    }
    return values
  }, [fields, formState])

  const hasErrors = useMemo(() => {
    return Object.values(formState).some((field) => field.error !== null)
  }, [formState])

  const isTouched = useMemo(() => {
    return Object.values(formState).some((field) => field.touched)
  }, [formState])

  return {
    formState,
    setValue,
    setTouched,
    validateAll,
    resetForm,
    getValues,
    hasErrors,
    isTouched,
  }
}