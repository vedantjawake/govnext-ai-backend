import { useState, useEffect } from 'react'
import { ShieldCheck, Plus, Trash2, RefreshCw, Briefcase, Tag, CheckSquare, Users } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'
import toast from 'react-hot-toast'

const tabs = ['Add Job', 'Manage Rules', 'Applications']

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="section-title flex items-center gap-2">
          <ShieldCheck size={22} className="text-govblue" /> Admin Panel
        </h1>
        <p className="text-gray-500 text-sm mt-1">Manage jobs, eligibility rules, and application statuses</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 max-w-lg">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setActiveTab(i)}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              activeTab === i ? 'bg-white text-govblue shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {activeTab === 0 && <AddJobTab />}
      {activeTab === 1 && <RulesTab />}
      {activeTab === 2 && <ApplicationsTab />}
    </Layout>
  )
}

/* ── Add Job Tab ── */
function AddJobTab() {
  const [form, setForm] = useState({
    title: '', department: '', description: '', location: '',
    salary: '', applyLink: '', lastDate: '', vacancies: '', eligibility: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.department) {
      toast.error('Title and department are required')
      return
    }
    setLoading(true)
    try {
      await api.post('/jobs', { ...form, salary: form.salary ? Number(form.salary) : null })
      setForm({ title: '', department: '', description: '', location: '', salary: '', applyLink: '', lastDate: '', vacancies: '', eligibility: '' })
      toast.success('Job posted successfully!')
    } catch {
      toast.error('Failed to post job')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="card">
        <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
          <Briefcase size={16} className="text-govblue" /> Post New Government Job
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="label">Job Title <span className="text-red-500">*</span></label>
              <input type="text" required className="input-field" placeholder="e.g. Junior Engineer (Civil)"
                value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>
            <div>
              <label className="label">Department / Recruiting Body <span className="text-red-500">*</span></label>
              <input type="text" required className="input-field" placeholder="e.g. Staff Selection Commission"
                value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} />
            </div>
            <div>
              <label className="label">Location</label>
              <input type="text" className="input-field" placeholder="e.g. Pan India"
                value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
            </div>
            <div>
              <label className="label">Monthly Salary (₹)</label>
              <input type="number" min="0" className="input-field" placeholder="e.g. 45000"
                value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} />
            </div>
            <div>
              <label className="label">Total Vacancies</label>
              <input type="text" className="input-field" placeholder="e.g. 1200"
                value={form.vacancies} onChange={e => setForm({ ...form, vacancies: e.target.value })} />
            </div>
            <div>
              <label className="label">Last Date to Apply</label>
              <input type="text" className="input-field" placeholder="e.g. 2025-06-30"
                value={form.lastDate} onChange={e => setForm({ ...form, lastDate: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Official Apply Link (Government Website URL)</label>
              <input type="url" className="input-field" placeholder="https://ssc.gov.in"
                value={form.applyLink} onChange={e => setForm({ ...form, applyLink: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Eligibility Criteria</label>
              <input type="text" className="input-field" placeholder="e.g. B.E/B.Tech, Age 18-30 years"
                value={form.eligibility} onChange={e => setForm({ ...form, eligibility: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Job Description</label>
              <textarea rows={4} className="input-field resize-none" placeholder="Full job description..."
                value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
            {loading
              ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              : <Plus size={16} />}
            Post Job
          </button>
        </form>
      </div>
    </div>
  )
}

/* ── Rules Tab ── */
function RulesTab() {
  const [jobs, setJobs] = useState([])
  const [selectedJob, setSelectedJob] = useState('')
  const [rules, setRules] = useState([])
  const [form, setForm] = useState({ ruleName: '', criteria: '', ruleValue: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    api.get('/jobs').then(r => setJobs(r.data)).catch(() => {})
  }, [])

  const loadRules = async (jobId) => {
    setSelectedJob(jobId)
    if (!jobId) { setRules([]); return }
    try {
      const r = await api.get(`/admin/rules/job/${jobId}`)
      setRules(r.data)
    } catch { setRules([]) }
  }

  const addRule = async (e) => {
    e.preventDefault()
    if (!selectedJob) { toast.error('Select a job first'); return }
    setLoading(true)
    try {
      await api.post('/admin/rules', { jobId: Number(selectedJob), ...form })
      setForm({ ruleName: '', criteria: '', ruleValue: '' })
      loadRules(selectedJob)
      toast.success('Rule added!')
    } catch { toast.error('Failed to add rule') }
    finally { setLoading(false) }
  }

  const deleteRule = async (id) => {
    if (!confirm('Delete this rule?')) return
    try {
      await api.delete(`/admin/rules/${id}`)
      setRules(prev => prev.filter(r => r.id !== id))
      toast.success('Rule deleted')
    } catch { toast.error('Failed to delete') }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="card">
        <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Tag size={16} className="text-govblue" /> Eligibility Rules
        </h2>
        <div className="mb-4">
          <label className="label">Select Job</label>
          <select className="input-field" value={selectedJob} onChange={e => loadRules(e.target.value)}>
            <option value="">-- Choose a job --</option>
            {jobs.map(j => <option key={j.id} value={j.id}>{j.title} ({j.department})</option>)}
          </select>
        </div>

        {selectedJob && (
          <>
            <form onSubmit={addRule} className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              <div>
                <label className="label">Rule Name</label>
                <input type="text" required placeholder="e.g. Min Age" className="input-field"
                  value={form.ruleName} onChange={e => setForm({ ...form, ruleName: e.target.value })} />
              </div>
              <div>
                <label className="label">Criteria</label>
                <select className="input-field" value={form.criteria} onChange={e => setForm({ ...form, criteria: e.target.value })}>
                  <option value="">Select</option>
                  <option>MIN_AGE</option>
                  <option>MAX_AGE</option>
                  <option>QUALIFICATION</option>
                  <option>EXPERIENCE</option>
                  <option>CATEGORY</option>
                  <option>GENDER</option>
                </select>
              </div>
              <div>
                <label className="label">Value</label>
                <input type="text" required placeholder="e.g. 18" className="input-field"
                  value={form.ruleValue} onChange={e => setForm({ ...form, ruleValue: e.target.value })} />
              </div>
              <div className="sm:col-span-3">
                <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
                  {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Plus size={14} />}
                  Add Rule
                </button>
              </div>
            </form>

            {rules.length === 0 ? (
              <p className="text-sm text-gray-400 italic">No rules defined for this job</p>
            ) : (
              <div className="space-y-2">
                {rules.map(r => (
                  <div key={r.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{r.ruleName}</p>
                      <p className="text-xs text-gray-500">{r.criteria}: <span className="font-medium text-gray-700">{r.ruleValue}</span></p>
                    </div>
                    <button onClick={() => deleteRule(r.id)} className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-all">
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

/* ── Applications Tab ── */
function ApplicationsTab() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(false)
  const [updating, setUpdating] = useState(null)

  const loadApplications = async () => {
    setLoading(true)
    try {
      // Fetch all users' applications via my-applications (admin use case)
      const r = await api.get('/applications/my-applications')
      setApplications(r.data)
    } catch { toast.error('Failed to load applications') }
    finally { setLoading(false) }
  }

  useEffect(() => { loadApplications() }, [])

  const updateStatus = async (id, status) => {
    setUpdating(id)
    try {
      await api.put(`/admin/applications/${id}/status?status=${status}`)
      setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a))
      toast.success(`Status updated to ${status}`)
    } catch { toast.error('Failed to update status') }
    finally { setUpdating(null) }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 flex items-center gap-2">
          <Users size={16} className="text-govblue" /> All Applications ({applications.length})
        </h2>
        <button onClick={loadApplications} className="flex items-center gap-1.5 text-sm text-govblue hover:text-govblue-dark font-medium">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : applications.length === 0 ? (
        <div className="card text-center py-12">
          <CheckSquare size={40} className="text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400">No applications to manage</p>
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map(app => (
            <div key={app.id} className="card flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm">
                  {app.jobTitle || app.job?.title || `Application #${app.id}`}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {app.userEmail || app.user?.email || 'User'} — Current status: <span className="font-medium">{app.status || 'APPLIED'}</span>
                </p>
              </div>
              <div className="flex gap-2">
                {['APPROVED', 'REJECTED', 'PENDING'].map(s => (
                  <button
                    key={s}
                    disabled={updating === app.id || app.status?.toUpperCase() === s}
                    onClick={() => updateStatus(app.id, s)}
                    className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all disabled:opacity-40 ${
                      s === 'APPROVED' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                      s === 'REJECTED' ? 'bg-red-100 text-red-600 hover:bg-red-200' :
                      'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {updating === app.id ? '…' : s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
