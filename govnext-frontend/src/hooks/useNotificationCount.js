import { useState, useEffect } from 'react'
import api from '../api/axios.js'

export default function useNotificationCount() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) return

    const fetchCount = async () => {
      try {
        const res = await api.get('/notifications')
        const unread = res.data.filter(n => !n.read).length
        setCount(unread)
      } catch {
        // silently ignore if not authenticated
      }
    }

    fetchCount()
    const interval = setInterval(fetchCount, 30000)
    return () => clearInterval(interval)
  }, [])

  return count
}
