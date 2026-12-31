import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Briefcase, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'
import clsx from 'clsx'

const statusConfig = {
  APPLIED: { label: 'Applied', cls: 'badge-blue', icon: AlertCircle },
  PENDING: { label: 'Pending', cls: 'badge-orange', icon: Clock },
  APPROVED: { label: 'Approved', cls: 'badge-green', icon: CheckCircle },
  ACCEPTED: { label: 'Accepted', cls: 'badge-green', icon: CheckCircle },
  REJECTED: { label: 'Rejected', cls: 'badge-red', icon: XCircle },
}

function getStatus(s) {
  if (!s) return statusConfig.APPLIED
  return statusConfig[s.toUpperCase()] || { label: s, cls: 'badge-gray', icon: AlertCircle }
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/applications/my-applications')
      .then(r => setApplications(r.data))
      .finally(() => setLoading(false))
  }, [])

  const counts = {
    total: applications.length,
    approved: applications.filter(a => ['APPROVED', 'ACCEPTED'].includes(a.status?.toUpperCase())).length,
    pending: applications.filter(a => ['APPLIED', 'PENDING'].includes(a.status?.toUpperCase())).length,
    rejected: applications.filter(a => a.status?.toUpperCase() === 'REJECTED').length,
  }

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="section-title">My Applications</h1>
        <p className="text-gray-500 text-sm mt-1">Track all your government job applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total', value: counts.total, color: 'text-gray-900' },
          { label: 'Approved', value: counts.approved, color: 'text-green-600' },
          { label: 'Pending', value: counts.pending, color: 'text-blue-600' },
          { label: 'Rejected', value: counts.rejected, color: 'text-red-500' },
        ].map(s => (
          <div key={s.label} className="card text-center p-4">
            <p className={`text-3xl font-extrabold ${s.color}`}>{loading ? '…' : s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Applications list */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse h-20" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="card text-center py-16">
          <FileText size={52} className="text-gray-200 mx-auto mb-4" />
          <p className="text-gray-500 font-semibold">No applications yet</p>
          <p className="text-sm text-gray-400 mb-6 mt-1">Browse jobs and apply to get started</p>
          <Link to="/jobs" className="btn-primary inline-flex items-center gap-2">
            <Briefcase size={16} /> Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map(app => {
            const st = getStatus(app.status)
            const Icon = st.icon
            // API returns applicationId (from ApplicationDto.Response)
            const key = app.applicationId ?? app.id
            return (
              <div key={key} className="card flex items-start sm:items-center gap-4 flex-col sm:flex-row">
                <div className="w-10 h-10 bg-govblue-light rounded-xl flex items-center justify-center flex-shrink-0">
                  <Briefcase size={17} className="text-govblue" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">
                    {app.jobTitle || (app.job?.title) || `Job Application #${key}`}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    {app.appliedAt && (
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock size={11} />
                        {new Date(app.appliedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    )}
                    {app.eligibilityScore != null && (
                      <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                        Score: {app.eligibilityScore}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={clsx('badge flex items-center gap-1', st.cls)}>
                    <Icon size={11} /> {st.label}
                  </span>
                  {app.jobId && (
                    <Link to={`/jobs/${app.jobId}`} className="text-xs text-govblue hover:underline font-medium">
                      View Job
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </Layout>
  )
}
