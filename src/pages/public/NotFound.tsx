import { PublicLayout } from '@/layouts/PublicLayout'
import { LinkButton } from '@/components/ui'

export default function NotFound() {
  return (
    <PublicLayout>
      <div className="container-page flex flex-col items-center justify-center py-32 text-center">
        <span className="text-5xl">🪹</span>
        <h1 className="mt-4 text-3xl font-semibold text-forest-dark">Nest not found</h1>
        <p className="mt-2 max-w-sm text-ink/60">The page you're looking for has flown off somewhere.</p>
        <LinkButton to="/" className="mt-6">Back to Home</LinkButton>
      </div>
    </PublicLayout>
  )
}
