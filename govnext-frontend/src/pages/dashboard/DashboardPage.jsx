import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, FileText, Bell, CheckCircle, ArrowRight, Clock } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import api from '../../api/axios.js'

export default function DashboardPage() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [j, a, n] = await Promise.allSettled([
          api.get('/jobs'),
          api.get('/applications/my-applications'),
          api.get('/notifications'),
        ])
        if (j.status === 'fulfilled') setJobs(j.value.data.slice(0, 5))
        if (a.status === 'fulfilled') setApplications(a.value.data)
        if (n.status === 'fulfilled') setNotifications(n.value.data.filter(x => !x.read).slice(0, 3))
      } finally {
        setLoading(false)
      }
    }
    fetchAll()
  }, [])

  const stats = [
    { label: 'Available Jobs', value: jobs.length || '—', icon: Briefcase, color: 'bg-blue-50 text-govblue', link: '/jobs' },
    { label: 'My Applications', value: applications.length, icon: FileText, color: 'bg-green-50 text-green-600', link: '/applications' },
    { label: 'Unread Alerts', value: notifications.length, icon: Bell, color: 'bg-orange-50 text-orange-600', link: '/notifications' },
    { label: 'Eligibility Checks', value: 'Try Now', icon: CheckCircle, color: 'bg-purple-50 text-purple-600', link: '/eligibility' },
  ]

  const statusColor = (s) => {
    if (!s) return 'badge-gray'
    const m = s.toLowerCase()
    if (m === 'applied' || m === 'pending') return 'badge-blue'
    if (m === 'approved' || m === 'accepted') return 'badge-green'
    if (m === 'rejected') return 'badge-red'
    return 'badge-gray'
  }

  return (
    <Layout>
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Here's your government career overview for today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color, link }) => (
          <Link to={link} key={label} className="card flex flex-col gap-3 hover:border-govblue/30">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
              <Icon size={19} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{loading ? '…' : value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Jobs */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900">Recent Government Jobs</h2>
            <Link to="/jobs" className="text-sm text-govblue font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-14 bg-gray-100 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-8">No jobs found</p>
          ) : (
            <div className="space-y-3">
              {jobs.map(job => (
                <Link
                  key={job.id}
                  to={`/jobs/${job.id}`}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group"
                >
                  <div className="w-9 h-9 bg-govblue-light rounded-lg flex items-center justify-center flex-shrink-0">
                    <Briefcase size={16} className="text-govblue" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate group-hover:text-govblue transition-colors">{job.title}</p>
                    <p className="text-xs text-gray-500 truncate">{job.department} • {job.location}</p>
                  </div>
                  {job.lastDate && (
                    <div className="flex items-center gap-1 text-xs text-orange-500 flex-shrink-0">
                      <Clock size={12} />
                      {new Date(job.lastDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Recent Applications */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900 text-sm">My Applications</h2>
              <Link to="/applications" className="text-xs text-govblue font-medium hover:underline">See all</Link>
            </div>
            {loading ? (
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => <div key={i} className="h-10 bg-gray-100 rounded-lg animate-pulse" />)}
              </div>
            ) : applications.length === 0 ? (
              <div className="text-center py-6">
                <FileText size={28} className="text-gray-300 mx-auto mb-2" />
                <p className="text-xs text-gray-400">No applications yet</p>
                <Link to="/jobs" className="text-xs text-govblue font-medium mt-1 block hover:underline">Browse Jobs</Link>
              </div>
            ) : (
              <div className="space-y-2">
                {applications.slice(0, 4).map(app => (
                  <div key={app.applicationId ?? app.id} className="flex items-center justify-between gap-2">
                    <p className="text-xs text-gray-700 font-medium truncate flex-1">{app.jobTitle || `Job #${app.jobId}`}</p>
                    <span className={statusColor(app.status)}>{app.status || 'Applied'}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900 text-sm">Recent Alerts</h2>
              <Link to="/notifications" className="text-xs text-govblue font-medium hover:underline">See all</Link>
            </div>
            {loading ? (
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => <div key={i} className="h-10 bg-gray-100 rounded-lg animate-pulse" />)}
              </div>
            ) : notifications.length === 0 ? (
              <div className="text-center py-6">
                <Bell size={28} className="text-gray-300 mx-auto mb-2" />
                <p className="text-xs text-gray-400">No new notifications</p>
              </div>
            ) : (
              <div className="space-y-2">
                {notifications.map(n => (
                  <div key={n.id} className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-govblue mt-1.5 flex-shrink-0" />
                    <p className="text-xs text-gray-600 leading-snug">{n.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick actions */}
          <div className="card">
            <h2 className="font-bold text-gray-900 text-sm mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link to="/eligibility" className="flex items-center gap-2 p-2.5 bg-govblue-light hover:bg-blue-100 rounded-lg transition-all group">
                <CheckCircle size={15} className="text-govblue" />
                <span className="text-sm font-medium text-govblue">Check Eligibility</span>
              </Link>
              <Link to="/ai/chat" className="flex items-center gap-2 p-2.5 bg-purple-50 hover:bg-purple-100 rounded-lg transition-all group">
                <span className="text-purple-600 font-bold text-xs w-4 h-4 bg-purple-100 rounded flex items-center justify-center">AI</span>
                <span className="text-sm font-medium text-purple-700">Ask AI Assistant</span>
              </Link>
              <Link to="/ai/resume" className="flex items-center gap-2 p-2.5 bg-green-50 hover:bg-green-100 rounded-lg transition-all group">
                <FileText size={15} className="text-green-600" />
                <span className="text-sm font-medium text-green-700">Analyze Resume</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
