// ---------------------------------------------------------------------------
// Volunteer management service (admin view) + self-service (volunteer view)
// — PLACEHOLDER ONLY.
// ---------------------------------------------------------------------------
import { request, type ApiResult } from './client'
import type { Volunteer, AvailabilitySlot, MonthlyReport } from '@/types'

export async function fetchVolunteers(): Promise<ApiResult<Volunteer[]>> {
  // TODO: GET `${API_BASE_URL}/volunteers/`
  return request<Volunteer[]>('/volunteers/')
}

export async function fetchVolunteerAvailability(
  volunteerId: string,
): Promise<ApiResult<AvailabilitySlot[]>> {
  // TODO: GET `${API_BASE_URL}/volunteers/${volunteerId}/availability/`
  return request<AvailabilitySlot[]>(`/volunteers/${volunteerId}/availability/`)
}

export async function updateVolunteerAvailability(
  volunteerId: string,
  slots: Omit<AvailabilitySlot, 'id'>[],
): Promise<ApiResult<AvailabilitySlot[]>> {
  // TODO: PUT `${API_BASE_URL}/volunteers/${volunteerId}/availability/`
  return request<AvailabilitySlot[]>(`/volunteers/${volunteerId}/availability/`, {
    method: 'PUT',
    body: JSON.stringify({ slots }),
  })
}

export async function fetchVolunteerReports(
  volunteerId: string,
): Promise<ApiResult<MonthlyReport[]>> {
  // TODO: GET `${API_BASE_URL}/volunteers/${volunteerId}/reports/`
  return request<MonthlyReport[]>(`/volunteers/${volunteerId}/reports/`)
}

export async function submitMonthlyReport(
  volunteerId: string,
  report: Omit<MonthlyReport, 'id'>,
): Promise<ApiResult<MonthlyReport>> {
  // TODO: POST `${API_BASE_URL}/volunteers/${volunteerId}/reports/`
  return request<MonthlyReport>(`/volunteers/${volunteerId}/reports/`, {
    method: 'POST',
    body: JSON.stringify(report),
  })
}
