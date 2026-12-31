import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Briefcase, MapPin, Building2, IndianRupee, ArrowLeft,
  ExternalLink, CheckCircle, Calendar, Users, GraduationCap, Globe
} from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'
import toast from 'react-hot-toast'

export default function JobDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then(r => setJob(r.data))
      .catch(() => toast.error('Job not found'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <Layout>
        <div className="animate-pulse space-y-4 max-w-3xl">
          <div className="h-6 bg-gray-200 rounded w-1/3" />
          <div className="h-48 bg-gray-100 rounded-2xl mt-4" />
        </div>
      </Layout>
    )
  }

  if (!job) {
    return (
      <Layout>
        <div className="text-center py-16">
          <p className="text-gray-500">Job not found.</p>
          <button onClick={() => navigate('/jobs')} className="btn-primary mt-4">Back to Jobs</button>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <button
        onClick={() => navigate('/jobs')}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-govblue mb-6 transition-colors"
      >
        <ArrowLeft size={15} /> Back to Jobs
      </button>

      <div className="max-w-3xl space-y-5">
        {/* Header card */}
        <div className="card">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-govblue-light rounded-2xl flex items-center justify-center flex-shrink-0">
              <Briefcase size={24} className="text-govblue" />
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-900 leading-snug">{job.title}</h1>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2">
                {job.department && (
                  <span className="flex items-center gap-1.5 text-sm text-gray-500">
                    <Building2 size={14} /> {job.department}
                  </span>
                )}
                {job.location && (
                  <span className="flex items-center gap-1.5 text-sm text-gray-500">
                    <MapPin size={14} /> {job.location}
                  </span>
                )}
                {job.salary && (
                  <span className="flex items-center gap-1.5 text-sm text-gray-500">
                    <IndianRupee size={14} /> ₹{Number(job.salary).toLocaleString('en-IN')}/month
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick info pills */}
          <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-gray-100">
            {job.vacancies && (
              <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-lg">
                <Users size={13} /> {job.vacancies} Vacancies
              </div>
            )}
            {job.lastDate && (
              <div className="flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-semibold px-3 py-1.5 rounded-lg">
                <Calendar size={13} /> Last Date: {job.lastDate}
              </div>
            )}
            {job.applyLink && (
              <div className="flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-lg">
                <Globe size={13} /> Official Portal Available
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="mt-5 flex flex-wrap gap-3">
            {/* Primary: Official Website */}
            {job.applyLink ? (
              <a
                href={job.applyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-govblue hover:bg-govblue-dark text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md"
              >
                <ExternalLink size={16} />
                Apply on Official Website
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 bg-gray-100 text-gray-400 font-semibold px-6 py-2.5 rounded-xl cursor-not-allowed text-sm">
                <ExternalLink size={16} /> No Official Link Added
              </span>
            )}

            {/* Secondary: Check Eligibility */}
            <button
              onClick={() => navigate('/eligibility')}
              className="inline-flex items-center gap-2 bg-white border border-govblue text-govblue font-bold px-5 py-2.5 rounded-xl hover:bg-govblue-light transition-all"
            >
              <CheckCircle size={16} /> Check Eligibility
            </button>
          </div>

          {/* Official link preview */}
          {job.applyLink && (
            <div className="mt-4 flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-100">
              <Globe size={14} className="text-gray-400 flex-shrink-0" />
              <a
                href={job.applyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-govblue hover:underline truncate font-medium"
              >
                {job.applyLink}
              </a>
              <ExternalLink size={11} className="text-gray-400 flex-shrink-0" />
            </div>
          )}
        </div>

        {/* Eligibility */}
        {job.eligibility && (
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <GraduationCap size={16} className="text-govblue" /> Eligibility Criteria
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">{job.eligibility}</p>
          </div>
        )}

        {/* Description */}
        {job.description && (
          <div className="card">
            <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Briefcase size={16} className="text-govblue" /> About This Job
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{job.description}</p>
          </div>
        )}

        {/* Details grid */}
        <div className="card">
          <h2 className="font-bold text-gray-900 mb-4">Job Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Detail label="Recruiting Body" value={job.department || '—'} />
            <Detail label="Location" value={job.location || '—'} />
            <Detail label="Pay Scale" value={job.salary ? `₹${Number(job.salary).toLocaleString('en-IN')}/month` : '—'} />
            <Detail label="Total Vacancies" value={job.vacancies || '—'} />
            <Detail label="Last Date to Apply" value={job.lastDate || '—'} />
            <Detail label="Official Portal" value={
              job.applyLink
                ? <a href={job.applyLink} target="_blank" rel="noopener noreferrer" className="text-govblue hover:underline flex items-center gap-1">
                    Visit Website <ExternalLink size={11} />
                  </a>
                : '—'
            } />
          </div>
        </div>

        {/* How to apply box */}
        <div className="card bg-govblue-light border-govblue/20">
          <h2 className="font-bold text-govblue-dark mb-2 flex items-center gap-2">
            <ExternalLink size={15} /> How to Apply
          </h2>
          <p className="text-sm text-govblue-dark/80 leading-relaxed mb-4">
            Applications for this position must be submitted through the official government recruitment portal.
            Click the button below to visit the official website, read the full notification, and apply online.
          </p>
          {job.applyLink ? (
            <a
              href={job.applyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-govblue hover:bg-govblue-dark text-white font-bold px-5 py-2.5 rounded-xl transition-all text-sm"
            >
              <ExternalLink size={15} /> Go to Official Website →
            </a>
          ) : (
            <p className="text-xs text-govblue-dark/60 italic">Official apply link not yet available. Check back later.</p>
          )}
        </div>
      </div>
    </Layout>
  )
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{label}</p>
      <div className="text-sm font-medium text-gray-800 mt-0.5">{value}</div>
    </div>
  )
}
