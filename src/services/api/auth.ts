// ---------------------------------------------------------------------------
// Auth service — PLACEHOLDER ONLY. No real authentication happens on the
// frontend. These functions define the contract the UI expects; wire them
// to Django REST (e.g. /api/auth/admin/login/, /api/auth/volunteer/login/,
// token or session-based) when the backend is ready.
// ---------------------------------------------------------------------------
import { request, type ApiResult } from './client'
import type { AdminLoginPayload, VolunteerLoginPayload, AuthUser } from '@/types'

export async function loginAdmin(payload: AdminLoginPayload): Promise<ApiResult<AuthUser>> {
  // TODO: POST to Django endpoint, e.g. `${API_BASE_URL}/auth/admin/login/`
  return request<AuthUser>('/auth/admin/login/', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function loginVolunteer(payload: VolunteerLoginPayload): Promise<ApiResult<AuthUser>> {
  // TODO: POST to Django endpoint, e.g. `${API_BASE_URL}/auth/volunteer/login/`
  return request<AuthUser>('/auth/volunteer/login/', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function logout(): Promise<ApiResult<null>> {
  // TODO: POST to Django endpoint, e.g. `${API_BASE_URL}/auth/logout/`
  return request<null>('/auth/logout/', { method: 'POST' })
}
