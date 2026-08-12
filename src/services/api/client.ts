// ---------------------------------------------------------------------------
// PLACEHOLDER API CLIENT
// ---------------------------------------------------------------------------
// This is the single place that will talk to the Django REST Framework
// backend. Nothing in this file makes a real network call yet — every
// method throws a NotImplementedError so it fails loudly instead of
// silently pretending to succeed with fake data.
//
// When the backend is ready:
//   1. Set VITE_API_BASE_URL in a .env file (e.g. https://api.savebirds.org/api)
//   2. Implement `request()` below with a real fetch()/axios call
//   3. Wire auth token storage (e.g. httpOnly cookie or Authorization header)
// ---------------------------------------------------------------------------

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

export class ApiNotImplementedError extends Error {
  constructor(endpoint: string) {
    super(
      `API not connected yet: "${endpoint}" has no backend integration. ` +
        `Implement this in src/services/api once the Django REST endpoint is available.`,
    )
    this.name = 'ApiNotImplementedError'
  }
}

export interface ApiResult<T> {
  data: T | null
  error: string | null
}

/**
 * Central request helper. Currently a stub — replace the body with a real
 * fetch() call against API_BASE_URL once the backend contract is confirmed.
 */
export async function request<T>(endpoint: string, _init?: RequestInit): Promise<ApiResult<T>> {
  throw new ApiNotImplementedError(endpoint)
}
