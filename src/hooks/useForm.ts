import { useState, useCallback } from 'react'

type Validator<T> = (values: T) => Partial<Record<keyof T, string>>

export function useForm<T extends Record<string, unknown>>(initialValues: T, validate: Validator<T>) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})

  const setValue = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }))
  }, [])

  const setFieldTouched = useCallback(<K extends keyof T>(key: K) => {
    setTouched((prev) => ({ ...prev, [key]: true }))
  }, [])

  const validateAll = useCallback(() => {
    const newErrors = validate(values)
    setErrors(newErrors)
    setTouched(
      Object.keys(values).reduce((acc, key) => ({ ...acc, [key]: true }), {} as Partial<Record<keyof T, boolean>>),
    )
    return Object.keys(newErrors).length === 0
  }, [values, validate])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }, [initialValues])

  return { values, errors, touched, setValue, setFieldTouched, validateAll, reset }
}

export const validators = {
  required: (value: unknown, message = 'This field is required') =>
    value === '' || value === null || value === undefined ? message : undefined,
  email: (value: string, message = 'Enter a valid email address') =>
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? message : undefined,
  mobile: (value: string, message = 'Enter a valid 10-digit mobile number') =>
    !/^[6-9]\d{9}$/.test(value.replace(/\s+/g, '')) ? message : undefined,
  maxFileSize: (file: File | null, maxMb: number, message?: string) =>
    file && file.size > maxMb * 1024 * 1024 ? message ?? `File must be under ${maxMb}MB` : undefined,
  fileType: (file: File | null, accepted: string[], message = 'Unsupported file type') =>
    file && !accepted.includes(file.type) ? message : undefined,
}
