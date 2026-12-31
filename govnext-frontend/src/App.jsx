import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/auth/LoginPage.jsx'
import RegisterPage from './pages/auth/RegisterPage.jsx'
import DashboardPage from './pages/dashboard/DashboardPage.jsx'
import JobsPage from './pages/jobs/JobsPage.jsx'
import JobDetailPage from './pages/jobs/JobDetailPage.jsx'
import RecommendedJobsPage from './pages/jobs/RecommendedJobsPage.jsx'
import SchemesPage from './pages/schemes/SchemesPage.jsx'
import SchemeDetailPage from './pages/schemes/SchemeDetailPage.jsx'
import EligibilityPage from './pages/eligibility/EligibilityPage.jsx'
import ApplicationsPage from './pages/applications/ApplicationsPage.jsx'
import NotificationsPage from './pages/notifications/NotificationsPage.jsx'
import ProfilePage from './pages/profile/ProfilePage.jsx'
import AiChatPage from './pages/ai/AiChatPage.jsx'
import ResumeAnalysisPage from './pages/ai/ResumeAnalysisPage.jsx'
import AdminPage from './pages/admin/AdminPage.jsx'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: { borderRadius: '10px', fontFamily: 'Inter, sans-serif', fontSize: '14px' },
          }}
        />
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/jobs/recommended" element={<RecommendedJobsPage />} />
            <Route path="/jobs/:id" element={<JobDetailPage />} />
            <Route path="/schemes" element={<SchemesPage />} />
            <Route path="/schemes/:id" element={<SchemeDetailPage />} />
            <Route path="/eligibility" element={<EligibilityPage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/ai/chat" element={<AiChatPage />} />
            <Route path="/ai/resume" element={<ResumeAnalysisPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
