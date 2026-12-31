import { useState, useEffect } from 'react'
import { Bell, CheckCheck, Circle } from 'lucide-react'
import Layout from '../../components/Layout.jsx'
import api from '../../api/axios.js'
import toast from 'react-hot-toast'
import clsx from 'clsx'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/notifications')
      .then(r => setNotifications(r.data))
      .finally(() => setLoading(false))
  }, [])

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`)
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
    } catch {
      toast.error('Could not mark as read')
    }
  }

  const markAllRead = async () => {
    const unread = notifications.filter(n => !n.read)
    if (unread.length === 0) return
    try {
      await Promise.all(unread.map(n => api.put(`/notifications/${n.id}/read`)))
      setNotifications(prev => prev.map(n => ({ ...n, read: true })))
      toast.success('All notifications marked as read')
    } catch {
      toast.error('Failed to mark all as read')
    }
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Notifications</h1>
          <p className="text-gray-500 text-sm mt-1">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-2 text-sm font-medium text-govblue hover:text-govblue-dark transition-colors"
          >
            <CheckCheck size={16} /> Mark all read
          </button>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-4 animate-pulse h-16" />
          ))}
        </div>
      ) : notifications.length === 0 ? (
        <div className="card text-center py-16">
          <Bell size={52} className="text-gray-200 mx-auto mb-4" />
          <p className="text-gray-500 font-semibold">No notifications yet</p>
          <p className="text-sm text-gray-400 mt-1">You'll receive alerts about job deadlines and application updates here</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map(n => (
            <div
              key={n.id}
              className={clsx(
                'flex items-start gap-4 p-4 rounded-2xl border transition-all',
                n.read
                  ? 'bg-white border-gray-100'
                  : 'bg-blue-50 border-govblue/20'
              )}
            >
              <div className={clsx('mt-1 flex-shrink-0', n.read ? 'text-gray-300' : 'text-govblue')}>
                {n.read
                  ? <Circle size={8} fill="currentColor" />
                  : <Circle size={8} fill="currentColor" className="notification-dot" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={clsx('text-sm leading-snug', n.read ? 'text-gray-500' : 'text-gray-900 font-medium')}>
                  {n.message}
                </p>
                {n.createdAt && (
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(n.createdAt).toLocaleString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </p>
                )}
              </div>
              {!n.read && (
                <button
                  onClick={() => markRead(n.id)}
                  className="text-xs text-govblue hover:underline flex-shrink-0 font-medium"
                >
                  Mark read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </Layout>
  )
}
