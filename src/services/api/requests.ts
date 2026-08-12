// ---------------------------------------------------------------------------
// Rescue requests service (admin + volunteer views) — PLACEHOLDER ONLY.
// ---------------------------------------------------------------------------
import { request, type ApiResult } from './client'
import type { RescueRequest, RequestStatus } from '@/types'

export interface RequestFilters {
  status?: RequestStatus
  birdType?: string
  city?: string
  search?: string
}

export async function fetchRescueRequests(
  _filters?: RequestFilters,
): Promise<ApiResult<RescueRequest[]>> {
  // TODO: GET `${API_BASE_URL}/requests/?status=...&search=...`
  return request<RescueRequest[]>('/requests/')
}

export async function fetchRescueRequestById(id: string): Promise<ApiResult<RescueRequest>> {
  // TODO: GET `${API_BASE_URL}/requests/${id}/`
  return request<RescueRequest>(`/requests/${id}/`)
}

export async function updateRescueRequestStatus(
  id: string,
  status: RequestStatus,
): Promise<ApiResult<RescueRequest>> {
  // TODO: PATCH `${API_BASE_URL}/requests/${id}/`
  return request<RescueRequest>(`/requests/${id}/`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

export async function assignVolunteer(
  requestId: string,
  volunteerId: string,
): Promise<ApiResult<RescueRequest>> {
  // TODO: POST `${API_BASE_URL}/requests/${requestId}/assign/`
  return request<RescueRequest>(`/requests/${requestId}/assign/`, {
    method: 'POST',
    body: JSON.stringify({ volunteerId }),
  })
}

export async function acceptRescueRequest(requestId: string): Promise<ApiResult<RescueRequest>> {
  // TODO: POST `${API_BASE_URL}/requests/${requestId}/accept/` (volunteer-side)
  return request<RescueRequest>(`/requests/${requestId}/accept/`, { method: 'POST' })
}
