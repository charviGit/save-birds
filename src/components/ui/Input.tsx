import { type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className = '', ...rest }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-semibold text-forest-dark">
            {label}
            {rest.required && <span className="text-clay"> *</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-ink/40 transition-colors focus:outline-none focus:ring-2 focus:ring-forest/40 ${
            error ? 'border-red-400 focus:ring-red-300' : 'border-forest/15 focus:border-forest'
          } ${className}`}
          aria-invalid={!!error}
          {...rest}
        />
        {error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : hint ? (
          <p className="text-sm text-ink/50">{hint}</p>
        ) : null}
      </div>
    )
  },
)
Input.displayName = 'Input'
