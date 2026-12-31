import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Briefcase, MapPin, Building2, ChevronRight, ExternalLink, Calendar, IndianRupee } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'

export default function JobsPage() {
  const [jobs, setJobs] = useState([])
  const [filtered, setFiltered] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/jobs')
      .then(r => { setJobs(r.data); setFiltered(r.data) })
      .finally(() => setLoading(false))
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (!query.trim()) { setFiltered(jobs); return }
    api.get(`/jobs/search?q=${encodeURIComponent(query)}`)
      .then(r => setFiltered(r.data))
      .catch(() => {
        const q = query.toLowerCase()
        setFiltered(jobs.filter(j =>
          j.title?.toLowerCase().includes(q) ||
          j.department?.toLowerCase().includes(q) ||
          j.location?.toLowerCase().includes(q)
        ))
      })
  }

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="section-title">Government Jobs</h1>
        <p className="text-gray-500 text-sm mt-1">Browse government job openings — click any job to view details and apply on the official website</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title, department or location..."
            className="input-field pl-9"
            value={query}
            onChange={e => {
              setQuery(e.target.value)
              if (!e.target.value) setFiltered(jobs)
            }}
          />
        </div>
        <button type="submit" className="btn-primary px-5">Search</button>
      </form>

      {!loading && (
        <p className="text-sm text-gray-500 mb-4">{filtered.length} job{filtered.length !== 1 ? 's' : ''} found</p>
      )}

      {loading ? (
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
              <div className="h-3 bg-gray-100 rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <Briefcase size={48} className="text-gray-200 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">No jobs found</p>
          <p className="text-sm text-gray-400 mt-1">Try a different search term</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(job => (
            <div key={job.id} className="card flex items-start gap-4 hover:border-govblue/30 hover:shadow-md transition-all group p-5">
              {/* Icon */}
              <div className="w-11 h-11 bg-govblue-light rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-govblue transition-all">
                <Briefcase size={18} className="text-govblue group-hover:text-white transition-colors" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <Link to={`/jobs/${job.id}`} className="font-semibold text-gray-900 group-hover:text-govblue transition-colors hover:underline">
                  {job.title}
                </Link>

                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5">
                  {job.department && (
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Building2 size={12} /> {job.department}
                    </span>
                  )}
                  {job.location && (
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <MapPin size={12} /> {job.location}
                    </span>
                  )}
                  {job.salary && (
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <IndianRupee size={12} /> ₹{Number(job.salary).toLocaleString('en-IN')}/mo
                    </span>
                  )}
                  {job.vacancies && (
                    <span className="text-xs text-gray-500">
                      {job.vacancies} Vacancies
                    </span>
                  )}
                </div>

                {job.description && (
                  <p className="text-xs text-gray-400 mt-2 line-clamp-1">{job.description}</p>
                )}

                {/* Bottom row */}
                <div className="flex flex-wrap items-center gap-3 mt-3">
                  {job.lastDate && (
                    <span className="flex items-center gap-1 text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded-md font-medium">
                      <Calendar size={11} /> Last Date: {job.lastDate}
                    </span>
                  )}
                  {job.applyLink && (
                    <a
                      href={job.applyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="flex items-center gap-1 text-xs text-govblue bg-govblue-light hover:bg-blue-100 px-2 py-1 rounded-md font-semibold transition-colors"
                    >
                      <ExternalLink size={11} /> Official Website
                    </a>
                  )}
                </div>
              </div>

              {/* Arrow */}
              <Link to={`/jobs/${job.id}`} className="flex-shrink-0 mt-1">
                <ChevronRight size={18} className="text-gray-300 group-hover:text-govblue transition-colors" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </Layout>
  )
}
