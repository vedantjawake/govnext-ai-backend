import { useState } from 'react'
import { CheckCircle, XCircle, Loader, Info } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana',
  'Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur',
  'Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal','ALL'
]

export default function EligibilityPage() {
  const [form, setForm] = useState({
    age: '',
    annualIncome: '',
    gender: 'ALL',
    state: 'ALL',
  })
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.age || Number(form.age) <= 0) {
      toast.error('Please enter a valid age')
      return
    }
    setLoading(true)
    try {
      const payload = {
        age: Number(form.age),
        annualIncome: form.annualIncome ? Number(form.annualIncome) : null,
        gender: form.gender,
        state: form.state,
      }
      const res = await api.post('/schemes/evaluate', payload)
      setResults(res.data)
    } catch (err) {
      toast.error('Eligibility check failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const eligible = results?.filter(r => r.eligible) || []
  const ineligible = results?.filter(r => !r.eligible) || []

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="section-title">Eligibility Checker</h1>
        <p className="text-gray-500 text-sm mt-1">
          Enter your details and our rule-based engine will evaluate your eligibility for government schemes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-1">
          <div className="card sticky top-20">
            <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
              <Info size={16} className="text-govblue" /> Your Details
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Age <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  min="1" max="100"
                  required
                  placeholder="e.g. 25"
                  className="input-field"
                  value={form.age}
                  onChange={e => setForm({ ...form, age: e.target.value })}
                />
              </div>
              <div>
                <label className="label">Annual Income (₹)</label>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 200000"
                  className="input-field"
                  value={form.annualIncome}
                  onChange={e => setForm({ ...form, annualIncome: e.target.value })}
                />
                <p className="text-xs text-gray-400 mt-1">Leave blank if not applicable</p>
              </div>
              <div>
                <label className="label">Gender</label>
                <select
                  className="input-field"
                  value={form.gender}
                  onChange={e => setForm({ ...form, gender: e.target.value })}
                >
                  <option value="ALL">All / Not specified</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div>
                <label className="label">State</label>
                <select
                  className="input-field"
                  value={form.state}
                  onChange={e => setForm({ ...form, state: e.target.value })}
                >
                  {STATES.map(s => (
                    <option key={s} value={s}>{s === 'ALL' ? 'All States' : s}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                {loading ? <Loader size={16} className="animate-spin" /> : <CheckCircle size={16} />}
                {loading ? 'Checking…' : 'Check Eligibility'}
              </button>
            </form>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-2">
          {!results && !loading && (
            <div className="card text-center py-16">
              <CheckCircle size={52} className="text-gray-200 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Fill in your details and click Check Eligibility</p>
              <p className="text-sm text-gray-400 mt-1">Results will appear here</p>
            </div>
          )}

          {loading && (
            <div className="card text-center py-16">
              <Loader size={36} className="text-govblue mx-auto mb-4 animate-spin" />
              <p className="text-gray-500">Evaluating your eligibility…</p>
            </div>
          )}

          {results && !loading && (
            <div className="space-y-6">
              {/* Summary */}
              <div className="grid grid-cols-2 gap-4">
                <div className="card bg-green-50 border-green-100 text-center">
                  <p className="text-3xl font-extrabold text-green-600">{eligible.length}</p>
                  <p className="text-sm text-green-700 font-medium mt-1">Eligible Schemes</p>
                </div>
                <div className="card bg-red-50 border-red-100 text-center">
                  <p className="text-3xl font-extrabold text-red-500">{ineligible.length}</p>
                  <p className="text-sm text-red-600 font-medium mt-1">Not Eligible</p>
                </div>
              </div>

              {/* Eligible */}
              {eligible.length > 0 && (
                <div>
                  <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" /> Eligible Schemes ({eligible.length})
                  </h2>
                  <div className="space-y-3">
                    {eligible.map(r => (
                      <SchemeResult key={r.scheme?.id} result={r} eligible />
                    ))}
                  </div>
                </div>
              )}

              {/* Ineligible */}
              {ineligible.length > 0 && (
                <div>
                  <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <XCircle size={16} className="text-red-400" /> Not Eligible ({ineligible.length})
                  </h2>
                  <div className="space-y-3">
                    {ineligible.map(r => (
                      <SchemeResult key={r.scheme?.id} result={r} eligible={false} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}

function ScoreRing({ score }) {
  const r = 20
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const color = score >= 70 ? '#22c55e' : score >= 40 ? '#f59e0b' : '#ef4444'

  return (
    <svg width="52" height="52" className="flex-shrink-0">
      <circle cx="26" cy="26" r={r} fill="none" stroke="#e5e7eb" strokeWidth="4" />
      <circle
        cx="26" cy="26" r={r} fill="none"
        stroke={color} strokeWidth="4"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 26 26)"
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
      <text x="26" y="30" textAnchor="middle" fontSize="11" fontWeight="bold" fill={color}>{score}%</text>
    </svg>
  )
}

function SchemeResult({ result, eligible }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={clsx('card border', eligible ? 'border-green-100' : 'border-red-100')}>
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => setOpen(!open)}>
        <ScoreRing score={result.matchScore ?? (eligible ? 100 : 0)} />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm truncate">{result.scheme?.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{result.scheme?.category}</p>
        </div>
        {eligible
          ? <CheckCircle size={18} className="text-green-500 flex-shrink-0" />
          : <XCircle size={18} className="text-red-400 flex-shrink-0" />}
      </div>
      {open && (
        <div className="mt-3 pt-3 border-t border-gray-50 space-y-2">
          {result.matchReasons?.length > 0 && (
            <div>
              <p className="text-xs font-medium text-green-700 mb-1">Matched Criteria:</p>
              {result.matchReasons.map((r, i) => (
                <p key={i} className="text-xs text-green-600 flex items-center gap-1.5"><CheckCircle size={11} /> {r}</p>
              ))}
            </div>
          )}
          {result.disqualificationReasons?.length > 0 && (
            <div>
              <p className="text-xs font-medium text-red-600 mb-1">Did Not Meet:</p>
              {result.disqualificationReasons.map((r, i) => (
                <p key={i} className="text-xs text-red-500 flex items-center gap-1.5"><XCircle size={11} /> {r}</p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
