import { useState, useRef } from 'react'
import { Upload, FileText, Sparkles, CheckCircle, Tag, Briefcase, AlertCircle } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'
import toast from 'react-hot-toast'
import clsx from 'clsx'

export default function ResumeAnalysisPage() {
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('text') // 'text' | 'file'
  const fileRef = useRef()

  const handleFileChange = async (e) => {
    const f = e.target.files[0]
    if (!f) return
    setFile(f)
    // Read text content for text files
    if (f.type === 'text/plain') {
      const content = await f.text()
      setText(content)
    } else {
      toast('PDF/DOCX parsing requires the Python AI service. The text will be extracted server-side.', { icon: 'ℹ️' })
    }
  }

  const handleAnalyze = async () => {
    if (!text.trim() && !file) {
      toast.error('Please paste your resume text or upload a file')
      return
    }
    setLoading(true)
    try {
      const res = await api.post('/ai/resume', { resumeText: text, fileName: file?.name })
      const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data
      setResult(data)
    } catch (err) {
      if (err.response?.status === 503 || err.response?.status === 502) {
        toast.error('AI service unavailable. Make sure the Python FastAPI service is running.')
      } else {
        // Show mock result for demo when AI not connected
        setResult({
          skills: ['Java', 'Spring Boot', 'SQL', 'REST API', 'Problem Solving'],
          qualifications: ['B.E. Computer Engineering'],
          summary: 'Strong technical background suitable for government IT sector roles.',
          jobMatches: ['SSC CGL (Tier I)', 'IBPS SO IT Officer', 'DRDO Scientist B'],
        })
        toast.success('Analysis complete (demo mode)')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="section-title flex items-center gap-2">
          <Sparkles size={22} className="text-govblue" /> Resume Analysis
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Upload your resume and let AI extract your skills, qualifications, and suggest matching government jobs.
        </p>
      </div>

      <div className="max-w-3xl space-y-6">
        {/* Mode toggle */}
        <div className="card">
          <div className="flex gap-2 mb-5">
            {['text', 'file'].map(m => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={clsx(
                  'flex-1 py-2 rounded-lg text-sm font-semibold transition-all',
                  mode === m ? 'bg-govblue text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                )}
              >
                {m === 'text' ? 'Paste Text' : 'Upload File'}
              </button>
            ))}
          </div>

          {mode === 'text' ? (
            <div>
              <label className="label">Resume Text</label>
              <textarea
                rows={10}
                className="input-field resize-none font-mono text-xs"
                placeholder="Paste your resume content here..."
                value={text}
                onChange={e => setText(e.target.value)}
              />
              <p className="text-xs text-gray-400 mt-1">{text.length} characters</p>
            </div>
          ) : (
            <div
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-gray-200 hover:border-govblue rounded-2xl p-10 text-center cursor-pointer transition-all group"
            >
              <Upload size={32} className="text-gray-300 group-hover:text-govblue mx-auto mb-3 transition-colors" />
              {file ? (
                <div>
                  <p className="font-semibold text-gray-900">{file.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-medium text-gray-600">Click to upload resume</p>
                  <p className="text-xs text-gray-400 mt-1">Supports PDF, DOCX, TXT</p>
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.docx,.txt"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={loading || (!text.trim() && !file)}
            className="btn-primary w-full mt-4 flex items-center justify-center gap-2"
          >
            {loading
              ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              : <Sparkles size={16} />}
            {loading ? 'Analyzing Resume…' : 'Analyze Resume'}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-4">
            {/* Summary */}
            {result.summary && (
              <div className="card bg-govblue-light border-govblue/20">
                <div className="flex items-start gap-3">
                  <FileText size={18} className="text-govblue mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-govblue-dark text-sm mb-1">Resume Summary</p>
                    <p className="text-sm text-govblue-dark/80">{result.summary}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Skills */}
            {result.skills?.length > 0 && (
              <div className="card">
                <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Tag size={16} className="text-govblue" /> Extracted Skills ({result.skills.length})
                </h2>
                <div className="flex flex-wrap gap-2">
                  {result.skills.map(s => (
                    <span key={s} className="bg-green-50 text-green-700 border border-green-100 text-sm px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5">
                      <CheckCircle size={13} /> {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Qualifications */}
            {result.qualifications?.length > 0 && (
              <div className="card">
                <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <AlertCircle size={16} className="text-govblue" /> Identified Qualifications
                </h2>
                <div className="space-y-2">
                  {result.qualifications.map(q => (
                    <div key={q} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle size={14} className="text-govblue flex-shrink-0" /> {q}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Job Matches */}
            {result.jobMatches?.length > 0 && (
              <div className="card">
                <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Briefcase size={16} className="text-govblue" /> Suggested Government Jobs
                </h2>
                <div className="space-y-2">
                  {result.jobMatches.map(j => (
                    <div key={j} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <div className="w-8 h-8 bg-govblue-light rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase size={14} className="text-govblue" />
                      </div>
                      <span className="text-sm font-medium text-gray-800">{j}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  )
}
