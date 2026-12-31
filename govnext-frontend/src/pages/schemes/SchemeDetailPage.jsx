import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, BookOpen, Users, IndianRupee, MapPin, CheckCircle, XCircle } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'
import toast from 'react-hot-toast'

export default function SchemeDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [scheme, setScheme] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/schemes/${id}`)
      .then(r => setScheme(r.data))
      .catch(() => toast.error('Scheme not found'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <Layout>
        <div className="animate-pulse space-y-4 max-w-3xl">
          <div className="h-6 bg-gray-200 rounded w-1/3" />
          <div className="h-48 bg-gray-100 rounded-2xl" />
        </div>
      </Layout>
    )
  }

  if (!scheme) {
    return (
      <Layout>
        <div className="text-center py-16">
          <p className="text-gray-500">Scheme not found.</p>
          <button onClick={() => navigate('/schemes')} className="btn-primary mt-4">Back to Schemes</button>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <button
        onClick={() => navigate('/schemes')}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-govblue mb-6 transition-colors"
      >
        <ArrowLeft size={15} /> Back to Schemes
      </button>

      <div className="max-w-3xl space-y-6">
        {/* Header */}
        <div className="card">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center flex-shrink-0">
              <BookOpen size={24} className="text-indigo-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <h1 className="text-2xl font-bold text-gray-900">{scheme.name}</h1>
                {scheme.category && (
                  <span className="badge-blue flex-shrink-0">{scheme.category}</span>
                )}
              </div>
              {scheme.description && (
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">{scheme.description}</p>
              )}
            </div>
          </div>
          <div className="mt-5 flex gap-3">
            <Link to="/eligibility" className="btn-primary flex items-center gap-2">
              <CheckCircle size={16} /> Check My Eligibility
            </Link>
          </div>
        </div>

        {/* Eligibility Criteria */}
        <div className="card">
          <h2 className="font-bold text-gray-900 mb-4">Eligibility Criteria</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <EligCriterion label="Age Range" icon={Users}
              value={scheme.minAge || scheme.maxAge
                ? `${scheme.minAge ?? 'No min'} – ${scheme.maxAge ?? 'No max'} years`
                : 'No age restriction'} />
            <EligCriterion label="Max Annual Income" icon={IndianRupee}
              value={scheme.maxIncome ? `₹${Number(scheme.maxIncome).toLocaleString('en-IN')}` : 'No income limit'} />
            <EligCriterion label="Target Gender" icon={Users}
              value={scheme.targetGender === 'ALL' || !scheme.targetGender ? 'All genders' : scheme.targetGender} />
            <EligCriterion label="State Requirement" icon={MapPin}
              value={scheme.requiredState === 'ALL' || !scheme.requiredState ? 'All states' : scheme.requiredState} />
          </div>
        </div>

        {/* Benefits */}
        {scheme.benefits && (
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-3">Benefits</h2>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{scheme.benefits}</p>
          </div>
        )}

        {/* CTA */}
        <div className="card bg-govblue-light border-govblue/20">
          <h2 className="font-bold text-govblue-dark mb-2">Check Your Eligibility</h2>
          <p className="text-sm text-govblue-dark/80 mb-4">
            Use our rule-based eligibility engine to instantly see if you qualify for this and other government schemes.
          </p>
          <Link to="/eligibility" className="btn-primary inline-flex items-center gap-2">
            <CheckCircle size={16} /> Evaluate Eligibility
          </Link>
        </div>
      </div>
    </Layout>
  )
}

function EligCriterion({ label, icon: Icon, value }) {
  return (
    <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
        <Icon size={15} className="text-govblue" />
      </div>
      <div>
        <p className="text-xs text-gray-400 font-medium">{label}</p>
        <p className="text-sm font-semibold text-gray-800 mt-0.5">{value}</p>
      </div>
    </div>
  )
}
