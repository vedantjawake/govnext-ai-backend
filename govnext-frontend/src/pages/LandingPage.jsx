import { Link } from 'react-router-dom'
import { Briefcase, CheckCircle, MessageSquare, Upload, Bell, ShieldCheck, ArrowRight, Star, Users, Award } from 'lucide-react'

const features = [
  { icon: Briefcase, title: 'Government Job Discovery', desc: 'Browse thousands of central and state government job notifications in one place.' },
  { icon: CheckCircle, title: 'Rule-Based Eligibility Check', desc: 'Automatically compare your profile against recruitment rules — qualification, age, category, and more.' },
  { icon: MessageSquare, title: 'AI Career Assistant', desc: 'Get instant answers to government career queries from our intelligent AI chatbot.' },
  { icon: Upload, title: 'Resume Analysis', desc: 'Upload your resume and let AI extract your skills and suggest matching government jobs.' },
  { icon: Bell, title: 'Deadline Reminders', desc: 'Never miss an application deadline with smart notifications and reminders.' },
  { icon: ShieldCheck, title: 'Secure & Reliable', desc: 'JWT-secured platform with role-based access and encrypted credentials.' },
]

const stats = [
  { label: 'Government Jobs', value: '500+', icon: Briefcase },
  { label: 'Active Users', value: '10K+', icon: Users },
  { label: 'Schemes Covered', value: '200+', icon: Award },
  { label: 'Accuracy Rate', value: '98%', icon: Star },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-govblue rounded-lg flex items-center justify-center font-bold text-white text-sm">GC</div>
            <div>
              <p className="font-bold text-govblue-dark text-sm leading-tight">GovCareer AI</p>
              <p className="text-xs text-gray-400 leading-tight">Personal Government Career Advisor</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-govblue px-4 py-2 rounded-lg hover:bg-gray-50 transition-all">
              Sign In
            </Link>
            <Link to="/register" className="btn-primary text-sm py-2 px-5">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-govblue-dark via-govblue to-blue-600 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 bg-saffron rounded-full animate-pulse" />
            AI-Powered Government Career Guidance
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Your Personal<br />
            <span className="text-saffron">Government Career</span><br />
            Advisor
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover suitable government jobs, check eligibility automatically, get AI-powered recommendations, and manage your applications — all in one secure platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="inline-flex items-center justify-center gap-2 bg-saffron hover:bg-orange-500 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-orange-500/30 text-base">
              Start For Free <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-3.5 rounded-xl transition-all backdrop-blur-sm text-base">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-govblue-dark py-10 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="text-center">
              <div className="flex justify-center mb-2">
                <Icon size={20} className="text-saffron" />
              </div>
              <p className="text-3xl font-extrabold text-white">{value}</p>
              <p className="text-sm text-blue-200 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Everything You Need</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              GovCareer AI brings together job discovery, eligibility checking, AI assistance, and application management in a single platform.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-11 h-11 bg-govblue-light rounded-xl flex items-center justify-center mb-4">
                  <Icon size={20} className="text-govblue" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-500">Three simple steps to find your ideal government career</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create Your Profile', desc: 'Register and fill in your educational qualifications, skills, age, and category.' },
              { step: '02', title: 'Check Eligibility', desc: 'Our rule-based engine instantly compares your profile against government job requirements.' },
              { step: '03', title: 'Get Recommendations', desc: 'Receive personalized job recommendations and apply with confidence.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="w-14 h-14 bg-govblue text-white rounded-2xl flex items-center justify-center text-xl font-extrabold mx-auto mb-4">
                  {step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-govblue-dark to-govblue py-16 px-4 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Find Your Government Career?</h2>
        <p className="text-blue-200 mb-8 text-lg">Join thousands of students and graduates already using GovCareer AI.</p>
        <Link to="/register" className="inline-flex items-center gap-2 bg-saffron hover:bg-orange-500 text-white font-bold px-8 py-3.5 rounded-xl transition-all text-base shadow-lg">
          Create Free Account <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center text-sm">
        <p>© 2026 GovCareer AI – Personal Government Career Advisor. Built with React.js + Spring Boot + FastAPI.</p>
        <p className="mt-1 text-xs text-gray-600">P. R. Pote Patil College of Engineering & Management, Amravati</p>
      </footer>
    </div>
  )
}
