import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  fullWidth?: boolean
  loading?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-forest text-cream hover:bg-forest-dark shadow-soft disabled:bg-forest/50',
  secondary: 'bg-clay text-cream hover:bg-clay/90 shadow-soft disabled:bg-clay/50',
  outline: 'bg-transparent border-2 border-forest text-forest hover:bg-forest hover:text-cream',
  ghost: 'bg-transparent text-forest hover:bg-forest/10',
  danger: 'bg-red-700 text-cream hover:bg-red-800',
}

const sizeClasses: Record<Size, string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-base px-6 py-3',
  lg: 'text-lg px-8 py-4',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-200 disabled:cursor-not-allowed active:scale-[0.98]'

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>

interface LinkButtonProps extends BaseProps {
  to: string
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', fullWidth, loading, className = '', children, disabled, ...rest }, ref) => (
    <button
      ref={ref}
      className={`${base} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  ),
)
Button.displayName = 'Button'

export function LinkButton({ variant = 'primary', size = 'md', fullWidth, to, className = '', children }: LinkButtonProps) {
  return (
    <Link to={to} className={`${base} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}>
      {children}
    </Link>
  )
}
