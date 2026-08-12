import { type SelectHTMLAttributes, forwardRef, type ReactNode } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  children: ReactNode
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, id, className = '', children, ...rest }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-semibold text-forest-dark">
            {label}
            {rest.required && <span className="text-clay"> *</span>}
          </label>
        )}
        <select
          ref={ref}
          id={inputId}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-forest/40 ${
            error ? 'border-red-400 focus:ring-red-300' : 'border-forest/15 focus:border-forest'
          } ${className}`}
          aria-invalid={!!error}
          {...rest}
        >
          {children}
        </select>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    )
  },
)
Select.displayName = 'Select'
