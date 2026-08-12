import { Routes, Route } from 'react-router-dom'

import Landing from '@/pages/public/Landing'
import Report from '@/pages/public/Report'
import NotFound from '@/pages/public/NotFound'

import AdminLogin from '@/pages/auth/AdminLogin'
import VolunteerLogin from '@/pages/auth/VolunteerLogin'

import AdminDashboard from '@/pages/admin/Dashboard'
import AdminRequests from '@/pages/admin/Requests'
import AdminRequestDetail from '@/pages/admin/RequestDetail'
import AdminReports from '@/pages/admin/Reports'
import AdminVolunteers from '@/pages/admin/Volunteers'

import VolunteerDashboard from '@/pages/volunteer/Dashboard'
import VolunteerRequests from '@/pages/volunteer/Requests'
import VolunteerRequestDetail from '@/pages/volunteer/RequestDetail'
import VolunteerAvailability from '@/pages/volunteer/Availability'
import VolunteerInstructions from '@/pages/volunteer/Instructions'
import VolunteerReports from '@/pages/volunteer/Reports'

export default function App() {
  return (
    <Routes>
      {/* Public site */}
      <Route path="/" element={<Landing />} />
      <Route path="/report" element={<Report />} />

      {/* Auth */}
      <Route path="/login/admin" element={<AdminLogin />} />
      <Route path="/login/volunteer" element={<VolunteerLogin />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/requests" element={<AdminRequests />} />
      <Route path="/admin/requests/:id" element={<AdminRequestDetail />} />
      <Route path="/admin/reports" element={<AdminReports />} />
      <Route path="/admin/volunteers" element={<AdminVolunteers />} />

      {/* Volunteer */}
      <Route path="/volunteer" element={<VolunteerDashboard />} />
      <Route path="/volunteer/requests" element={<VolunteerRequests />} />
      <Route path="/volunteer/requests/:id" element={<VolunteerRequestDetail />} />
      <Route path="/volunteer/availability" element={<VolunteerAvailability />} />
      <Route path="/volunteer/instructions" element={<VolunteerInstructions />} />
      <Route path="/volunteer/reports" element={<VolunteerReports />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
