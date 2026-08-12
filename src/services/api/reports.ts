// ---------------------------------------------------------------------------
// Rescue report submission service — PLACEHOLDER ONLY.
// Wire to Django REST endpoint (likely multipart/form-data for photo/video).
// ---------------------------------------------------------------------------
import { request, type ApiResult } from './client'
import type { RescueReportFormData, RescueRequest } from '@/types'

export async function submitRescueReport(
  data: RescueReportFormData,
): Promise<ApiResult<RescueRequest>> {
  // TODO: build FormData (for photo/video) and POST to
  // `${API_BASE_URL}/reports/` once the backend is available.
  const form = new FormData()
  Object.entries(data).forEach(([key, value]) => {
    if (value !== null) form.append(key, value as string | Blob)
  })
  return request<RescueRequest>('/reports/', { method: 'POST', body: form })
}
