import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import {
  LayoutDashboard, Briefcase, FileText, CheckCircle, Bell,
  User, MessageSquare, Upload, ShieldCheck, LogOut, Menu,
  BookOpen, ChevronDown, Sparkles
} from 'lucide-react'
import clsx from 'clsx'
import useNotificationCount from '../hooks/useNotificationCount.js'

const navItems = [
  { label: 'Dashboard',         icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Government Jobs',   icon: Briefcase,       path: '/jobs' },
  { label: 'Recommended Jobs',  icon: Sparkles,        path: '/jobs/recommended' },
  { label: 'Schemes',           icon: BookOpen,        path: '/schemes' },
  { label: 'Eligibility Check', icon: CheckCircle,     path: '/eligibility' },
  { label: 'Applications',      icon: FileText,        path: '/applications' },
]

const aiItems = [
  { label: 'AI Assistant',   icon: MessageSquare, path: '/ai/chat' },
  { label: 'Resume Analysis', icon: Upload,        path: '/ai/resume' },
]

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [aiExpanded, setAiExpanded] = useState(false)
  const unread = useNotificationCount()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => {
    if (path === '/jobs') return location.pathname === '/jobs'
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={clsx(
        'fixed top-0 left-0 h-full w-64 bg-govblue-dark text-white z-30 flex flex-col transition-transform duration-300',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/10">
          <Link to="/dashboard" className="flex items-center gap-2.5" onClick={() => setSidebarOpen(false)}>
            <div className="w-9 h-9 bg-saffron rounded-lg flex items-center justify-center font-bold text-white text-sm">GC</div>
            <div>
              <p className="font-bold text-sm leading-tight">GovCareer AI</p>
              <p className="text-xs text-blue-200">Career Advisor</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map(({ label, icon: Icon, path }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setSidebarOpen(false)}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                isActive(path)
                  ? 'bg-white/20 text-white'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon size={17} />
              {label}
            </Link>
          ))}

          {/* AI section */}
          <div>
            <button
              onClick={() => setAiExpanded(!aiExpanded)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-blue-100 hover:bg-white/10 hover:text-white transition-all"
            >
              <MessageSquare size={17} />
              <span className="flex-1 text-left">AI Features</span>
              <ChevronDown size={14} className={clsx('transition-transform', aiExpanded && 'rotate-180')} />
            </button>
            {aiExpanded && (
              <div className="ml-6 mt-0.5 space-y-0.5">
                {aiItems.map(({ label, icon: Icon, path }) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setSidebarOpen(false)}
                    className={clsx(
                      'flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all',
                      isActive(path)
                        ? 'bg-white/20 text-white'
                        : 'text-blue-200 hover:bg-white/10 hover:text-white'
                    )}
                  >
                    <Icon size={14} />
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/notifications"
            onClick={() => setSidebarOpen(false)}
            className={clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
              isActive('/notifications')
                ? 'bg-white/20 text-white'
                : 'text-blue-100 hover:bg-white/10 hover:text-white'
            )}
          >
            <Bell size={17} />
            Notifications
            {unread > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center notification-dot">
                {unread}
              </span>
            )}
          </Link>
        </nav>

        {/* Bottom: profile & logout */}
        <div className="px-3 py-4 border-t border-white/10 space-y-0.5">
          <Link
            to="/profile"
            onClick={() => setSidebarOpen(false)}
            className={clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
              isActive('/profile')
                ? 'bg-white/20 text-white'
                : 'text-blue-100 hover:bg-white/10 hover:text-white'
            )}
          >
            <User size={17} />
            Profile
          </Link>
          <Link
            to="/admin"
            onClick={() => setSidebarOpen(false)}
            className={clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
              isActive('/admin')
                ? 'bg-white/20 text-white'
                : 'text-blue-100 hover:bg-white/10 hover:text-white'
            )}
          >
            <ShieldCheck size={17} />
            Admin
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-blue-100 hover:bg-red-500/20 hover:text-red-200 transition-all"
          >
            <LogOut size={17} />
            Log Out
          </button>
        </div>

        {/* User chip */}
        <div className="px-4 py-3 bg-black/20">
          <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
          <p className="text-xs text-blue-300 truncate">{user?.email}</p>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4 sticky top-0 z-10">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-1.5 rounded-md text-gray-500 hover:bg-gray-100"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <Link to="/notifications" className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-600">
            <Bell size={20} />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full notification-dot" />
            )}
          </Link>
          <Link to="/profile" className="flex items-center gap-2 hover:bg-gray-100 rounded-lg px-2.5 py-1.5 transition-all">
            <div className="w-8 h-8 rounded-full bg-govblue flex items-center justify-center text-white font-bold text-sm">
              {user?.name?.[0]?.toUpperCase() ?? 'U'}
            </div>
            <span className="text-sm font-medium text-gray-700 hidden sm:block">{user?.name}</span>
          </Link>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
