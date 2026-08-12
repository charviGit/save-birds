// ---------------------------------------------------------------------------
// Domain types shared across the app. These mirror the shape we expect the
// Django REST Framework backend to return/accept. Adjust field names here
// once the real API contracts are finalized — everything else in the app
// consumes these types, so changes propagate automatically.
// ---------------------------------------------------------------------------

export type BirdCondition =
  | 'injured'
  | 'sick'
  | 'trapped'
  | 'orphaned_chick'
  | 'unable_to_fly'
  | 'unknown'

export type RequestStatus =
  | 'pending'
  | 'assigned'
  | 'in_progress'
  | 'rescued'
  | 'closed'
  | 'cancelled'

export interface RescueReportFormData {
  name: string
  mobile: string
  email: string
  birdType: string
  birdCondition: BirdCondition | ''
  description: string
  location: string
  photo: File | null
  video: File | null
}

export interface RescueRequest {
  id: string
  reporterName: string
  reporterMobile: string
  reporterEmail: string
  birdType: string
  birdCondition: BirdCondition
  description: string
  location: string
  photoUrl?: string
  videoUrl?: string
  status: RequestStatus
  createdAt: string
  assignedVolunteerId?: string
  assignedVolunteerName?: string
}

export interface Volunteer {
  id: string
  name: string
  mobile: string
  email: string
  city: string
  status: 'active' | 'pending' | 'suspended'
  joinedAt: string
  completedRescues: number
}

export interface AvailabilitySlot {
  id: string
  day: string
  startTime: string
  endTime: string
}

export interface MonthlyReport {
  id: string
  month: string
  rescuesCompleted: number
  hoursVolunteered: number
  notes?: string
}

export interface AdminLoginPayload {
  email: string
  password: string
}

export interface VolunteerLoginPayload {
  mobile: string
  password: string
}

export interface AuthUser {
  id: string
  name: string
  role: 'admin' | 'volunteer'
}

// Generic async UI state helper used across list/detail pages
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error' | 'empty'
