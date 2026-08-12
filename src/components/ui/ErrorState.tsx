import { Button } from './Button'

export function ErrorState({
  title = 'Something went wrong',
  description = 'We couldn\'t load this right now. Please try again.',
  onRetry,
}: {
  title?: string
  description?: string
  onRetry?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-6 py-16 text-center">
      <span className="text-4xl">⚠️</span>
      <h3 className="text-lg font-semibold text-red-700">{title}</h3>
      <p className="max-w-sm text-sm text-red-600/80">{description}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="border-red-400 text-red-700 hover:bg-red-600 hover:text-white">
          Try again
        </Button>
      )}
    </div>
  )
}
