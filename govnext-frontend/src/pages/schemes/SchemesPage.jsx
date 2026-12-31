import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Search, ChevronRight, Users, IndianRupee } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'

const categoryColors = {
  Education: 'badge-blue',
  Health: 'badge-green',
  Employment: 'badge-orange',
  Housing: 'badge-gray',
  Women: 'badge-red',
  Agriculture: 'badge-green',
}

export default function SchemesPage() {
  const [schemes, setSchemes] = useState([])
  const [filtered, setFiltered] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/schemes')
      .then(r => { setSchemes(r.data); setFiltered(r.data) })
      .finally(() => setLoading(false))
  }, [])

  const handleSearch = (e) => {
    const q = e.target.value.toLowerCase()
    setQuery(e.target.value)
    setFiltered(schemes.filter(s =>
      s.name?.toLowerCase().includes(q) ||
      s.category?.toLowerCase().includes(q) ||
      s.description?.toLowerCase().includes(q)
    ))
  }

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="section-title">Government Schemes</h1>
        <p className="text-gray-500 text-sm mt-1">Explore welfare schemes and check your eligibility</p>
      </div>

      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search schemes by name, category..."
          className="input-field pl-9"
          value={query}
          onChange={handleSearch}
        />
      </div>

      {!loading && (
        <p className="text-sm text-gray-500 mb-4">{filtered.length} scheme{filtered.length !== 1 ? 's' : ''} available</p>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse h-40" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen size={48} className="text-gray-200 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">No schemes found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(scheme => (
            <Link
              key={scheme.id}
              to={`/schemes/${scheme.id}`}
              className="card flex flex-col hover:border-govblue/30 hover:shadow-md group"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                  <BookOpen size={16} className="text-indigo-600" />
                </div>
                {scheme.category && (
                  <span className={categoryColors[scheme.category] || 'badge-gray'}>{scheme.category}</span>
                )}
              </div>
              <h3 className="font-semibold text-gray-900 group-hover:text-govblue transition-colors mb-2 line-clamp-2">{scheme.name}</h3>
              {scheme.description && (
                <p className="text-xs text-gray-500 line-clamp-2 flex-1">{scheme.description}</p>
              )}
              <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-gray-50">
                {(scheme.minAge || scheme.maxAge) && (
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Users size={11} />
                    Age: {scheme.minAge ?? '—'}–{scheme.maxAge ?? '—'}
                  </span>
                )}
                {scheme.maxIncome && (
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <IndianRupee size={11} />
                    Income ≤ ₹{Number(scheme.maxIncome).toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 text-xs text-govblue font-medium mt-3 group-hover:gap-2 transition-all">
                View Details <ChevronRight size={13} />
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* CTA to check eligibility */}
      {!loading && filtered.length > 0 && (
        <div className="mt-8 bg-govblue-light border border-govblue/20 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-govblue-dark">Want to know which schemes you qualify for?</p>
            <p className="text-sm text-govblue-dark/70 mt-0.5">Use our eligibility checker to evaluate all schemes against your profile.</p>
          </div>
          <Link to="/eligibility" className="btn-primary whitespace-nowrap">Check Eligibility</Link>
        </div>
      )}
    </Layout>
  )
}
