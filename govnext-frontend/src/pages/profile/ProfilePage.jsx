import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { User, Mail, Save, Plus, X, Award, Briefcase, BookOpen, Sparkles } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import api from '../../api/axios.js'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState({
    name: '', dob: '', state: '', category: '', experience: ''
  })
  const [skillInput, setSkillInput] = useState('')
  const [skills, setSkills] = useState([])
  const [qualInput, setQualInput] = useState('')
  const [qualifications, setQualifications] = useState([])

  // Load profile from backend on mount
  useEffect(() => {
    api.get('/users/me')
      .then(r => {
        const d = r.data
        setForm({
          name: d.name || '',
          dob: d.dob || '',
          state: d.state || '',
          category: d.category || '',
          experience: d.experience || '',
        })
        if (d.skills) setSkills(d.skills)
        if (d.qualifications) setQualifications(d.qualifications)
      })
      .catch(() => {
        // pre-fill name from auth context
        setForm(f => ({ ...f, name: user?.name || '' }))
      })
      .finally(() => setLoading(false))
  }, [])

  const addSkill = () => {
    const s = skillInput.trim()
    if (s && !skills.includes(s)) setSkills([...skills, s])
    setSkillInput('')
  }

  const addQual = () => {
    const q = qualInput.trim()
    if (q && !qualifications.includes(q)) setQualifications([...qualifications, q])
    setQualInput('')
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put('/users/me', { ...form, qualifications, skills })
      toast.success('Profile saved successfully!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  const initials = (form.name || user?.name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)

  const profileComplete = form.dob && form.state && form.category && (qualifications.length > 0 || skills.length > 0)

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="section-title">My Profile</h1>
        <p className="text-gray-500 text-sm mt-1">
          Complete your profile to get personalised job recommendations and accurate eligibility checks
        </p>
      </div>

      {/* Profile completeness banner */}
      {!loading && !profileComplete && (
        <div className="mb-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <Sparkles size={18} className="text-amber-500 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-amber-800 text-sm">Complete your profile to get job recommendations</p>
            <p className="text-xs text-amber-700 mt-0.5">Add your date of birth, state, category, and qualifications to see jobs you're eligible for.</p>
          </div>
          <Link to="/jobs/recommended" className="text-xs font-bold text-amber-700 border border-amber-300 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-lg transition-all whitespace-nowrap">
            View Jobs →
          </Link>
        </div>
      )}

      {profileComplete && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
          <Award size={18} className="text-green-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-green-800 text-sm">Profile looks great!</p>
            <p className="text-xs text-green-700 mt-0.5">Your profile is complete. Check jobs you're eligible for.</p>
          </div>
          <Link to="/jobs/recommended" className="btn-primary text-xs py-1.5 px-4 whitespace-nowrap">
            My Recommended Jobs
          </Link>
        </div>
      )}

      <div className="max-w-2xl space-y-5">
        {/* Avatar */}
        <div className="card flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-govblue flex items-center justify-center text-white font-extrabold text-xl flex-shrink-0">
            {initials}
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">{form.name || user?.name}</p>
            <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
              <Mail size={13} /> {user?.email}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse" />)}
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-5">
            {/* Personal Info */}
            <div className="card">
              <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
                <User size={16} className="text-govblue" /> Personal Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Full Name</label>
                  <input type="text" className="input-field"
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="label">Email Address</label>
                  <input type="email" className="input-field bg-gray-50 cursor-not-allowed" value={user?.email} disabled />
                </div>
                <div>
                  <label className="label">Date of Birth <span className="text-red-400 text-xs">(required for age eligibility)</span></label>
                  <input type="date" className="input-field"
                    value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} />
                </div>
                <div>
                  <label className="label">State <span className="text-red-400 text-xs">(required for location match)</span></label>
                  <input type="text" placeholder="e.g. Maharashtra" className="input-field"
                    value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} />
                </div>
                <div>
                  <label className="label">Category <span className="text-red-400 text-xs">(required for reservation)</span></label>
                  <select className="input-field" value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}>
                    <option value="">Select category</option>
                    <option value="General">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="EWS">EWS</option>
                  </select>
                </div>
                <div>
                  <label className="label">Work Experience</label>
                  <input type="text" placeholder="e.g. Fresher, 2 years" className="input-field"
                    value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} />
                </div>
              </div>
            </div>

            {/* Qualifications */}
            <div className="card">
              <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen size={16} className="text-govblue" /> Educational Qualifications
                <span className="text-xs text-gray-400 font-normal ml-1">(used for eligibility matching)</span>
              </h2>
              <div className="flex gap-2 mb-3">
                <input type="text" placeholder="e.g. B.E. Computer Engineering, 12th Science"
                  className="input-field flex-1" value={qualInput}
                  onChange={e => setQualInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addQual())} />
                <button type="button" onClick={addQual} className="btn-secondary px-4 flex items-center gap-1">
                  <Plus size={14} /> Add
                </button>
              </div>
              {qualifications.length === 0 ? (
                <p className="text-xs text-gray-400 italic">No qualifications added yet. Add your highest degree.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {qualifications.map(q => (
                    <span key={q} className="flex items-center gap-1.5 bg-govblue-light text-govblue text-xs font-medium px-3 py-1.5 rounded-lg">
                      <Award size={11} /> {q}
                      <button type="button" onClick={() => setQualifications(qualifications.filter(x => x !== q))}>
                        <X size={11} className="hover:text-red-500 ml-0.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Skills */}
            <div className="card">
              <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase size={16} className="text-govblue" /> Skills
              </h2>
              <div className="flex gap-2 mb-3">
                <input type="text" placeholder="e.g. Java, Data Analysis, General Studies"
                  className="input-field flex-1" value={skillInput}
                  onChange={e => setSkillInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())} />
                <button type="button" onClick={addSkill} className="btn-secondary px-4 flex items-center gap-1">
                  <Plus size={14} /> Add
                </button>
              </div>
              {skills.length === 0 ? (
                <p className="text-xs text-gray-400 italic">No skills added yet.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {skills.map(s => (
                    <span key={s} className="flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-medium px-3 py-1.5 rounded-lg border border-green-100">
                      {s}
                      <button type="button" onClick={() => setSkills(skills.filter(x => x !== s))}>
                        <X size={11} className="hover:text-red-500 ml-0.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
                {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save size={16} />}
                {saving ? 'Saving…' : 'Save Profile'}
              </button>
              {profileComplete && (
                <Link to="/jobs/recommended" className="btn-secondary flex items-center gap-2">
                  <Sparkles size={15} /> View My Recommended Jobs
                </Link>
              )}
            </div>
          </form>
        )}
      </div>
    </Layout>
  )
}
