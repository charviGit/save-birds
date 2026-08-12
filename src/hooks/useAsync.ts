import { useEffect, useState, useCallback } from 'react'
import type { AsyncStatus } from '@/types'

/**
 * Runs an async fetcher (typically a services/api call) and tracks
 * loading / success / error / empty state. Since the API layer is still
 * placeholder-only, fetchers will currently resolve to an "error" state
 * with a clear "not connected yet" message — this is intentional so the
 * UI never pretends to have real data.
 */
export function useAsync<T>(fetcher: () => Promise<{ data: T | null; error: string | null }>, deps: unknown[] = []) {
  const [status, setStatus] = useState<AsyncStatus>('loading')
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)

  const run = useCallback(() => {
    setStatus('loading')
    setError(null)
    fetcher()
      .then((res) => {
        if (res.error) {
          setStatus('error')
          setError(res.error)
          return
        }
        if (!res.data || (Array.isArray(res.data) && res.data.length === 0)) {
          setStatus('empty')
          setData(res.data)
          return
        }
        setStatus('success')
        setData(res.data)
      })
      .catch((err: unknown) => {
        setStatus('error')
        setError(err instanceof Error ? err.message : 'Something went wrong.')
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    run()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { status, data, error, refetch: run }
}
