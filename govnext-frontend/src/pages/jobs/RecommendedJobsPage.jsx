import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles, Briefcase, MapPin, Building2, ExternalLink,
  Calendar, IndianRupee, ChevronRight, UserCheck, AlertCircle
} from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'

export default function RecommendedJobsPage() {
  const [jobs, setJobs] = useState([])
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [profileIncomplete, setProfileIncomplete] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, jobsRes] = await Promise.all([
          api.get('/users/me'),
          api.get('/users/me/recommended-jobs'),
        ])
        setProfile(profileRes.data)
        setJobs(jobsRes.data)

        const p = profileRes.data
        if (!p.dob && !p.category && !p.state) setProfileIncomplete(true)
      } catch {
        // fallback — load all jobs
        try {
          const r = await api.get('/jobs')
          setJobs(r.data)
          setProfileIncomplete(true)
        } catch {}
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const age = profile?.dob
    ? Math.floor((Date.now() - new Date(profile.dob)) / (1000 * 60 * 60 * 24 * 365.25))
    : null

  return (
    <Layout>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={20} className="text-govblue" />
          <h1 className="section-title">Recommended Jobs For You</h1>
        </div>
        <p className="text-gray-500 text-sm">
          Jobs matched to your profile — {jobs.length} result{jobs.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Profile summary chip */}
      {profile && !profileIncomplete && (
        <div className="mb-5 flex flex-wrap gap-2 items-center">
          <span className="flex items-center gap-1.5 bg-govblue-light text-govblue text-xs font-semibold px-3 py-1.5 rounded-full">
            <UserCheck size={12} /> {profile.name}
          </span>
          {age && (
            <span className="text-xs bg-blue-50 text-blue-700 font-medium px-3 py-1.5 rounded-full">
              Age: {age} yrs
            </span>
          )}
          {profile.category && (
            <span className="text-xs bg-purple-50 text-purple-700 font-medium px-3 py-1.5 rounded-full">
              {profile.category}
            </span>
          )}
          {profile.state && (
            <span className="text-xs bg-green-50 text-green-700 font-medium px-3 py-1.5 rounded-full">
              <MapPin size={10} className="inline mr-1" />{profile.state}
            </span>
          )}
          {profile.experience && (
            <span className="text-xs bg-orange-50 text-orange-700 font-medium px-3 py-1.5 rounded-full">
              {profile.experience}
            </span>
          )}
        </div>
      )}

      {/* Incomplete profile warning */}
      {profileIncomplete && (
        <div className="mb-5 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle size={17} className="text-amber-500 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-amber-800 text-sm">Profile incomplete — showing all jobs</p>
            <p className="text-xs text-amber-700 mt-0.5">
              Add your date of birth, category, and state to get personalised recommendations.
            </p>
          </div>
          <Link to="/profile" className="text-xs font-bold text-amber-700 border border-amber-300 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-lg transition-all whitespace-nowrap">
            Complete Profile
          </Link>
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse h-24" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="card text-center py-16">
          <Briefcase size={48} className="text-gray-200 mx-auto mb-4" />
          <p className="text-gray-500 font-semibold">No matching jobs found</p>
          <p className="text-sm text-gray-400 mt-1 mb-5">Try updating your profile with more details</p>
          <div className="flex justify-center gap-3">
            <Link to="/profile" className="btn-primary">Update Profile</Link>
            <Link to="/jobs" className="btn-secondary">Browse All Jobs</Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map(job => (
            <div key={job.id} className="card hover:border-govblue/30 hover:shadow-md transition-all group flex items-start gap-4 p-5">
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
                    <span className="text-xs text-gray-500">{job.vacancies} Vacancies</span>
                  )}
                </div>

                {/* Eligibility snippet */}
                {job.eligibility && (
                  <p className="text-xs text-gray-400 mt-1.5 line-clamp-1">{job.eligibility}</p>
                )}

                {/* Action row */}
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
                      className="flex items-center gap-1 text-xs text-white bg-govblue hover:bg-govblue-dark px-3 py-1.5 rounded-lg font-semibold transition-colors shadow-sm"
                    >
                      <ExternalLink size={11} /> Apply on Official Website
                    </a>
                  )}
                  <Link
                    to={`/jobs/${job.id}`}
                    className="flex items-center gap-1 text-xs text-govblue font-medium hover:underline"
                  >
                    View Details <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Browse all link */}
      {!loading && jobs.length > 0 && (
        <div className="mt-6 text-center">
          <Link to="/jobs" className="text-sm text-govblue font-medium hover:underline">
            Browse all government jobs →
          </Link>
        </div>
      )}
    </Layout>
  )
}
