import { type TextareaHTMLAttributes, forwardRef } from 'react'

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, hint, id, className = '', rows = 4, ...rest }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-semibold text-forest-dark">
            {label}
            {rest.required && <span className="text-clay"> *</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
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
TextArea.displayName = 'TextArea'
