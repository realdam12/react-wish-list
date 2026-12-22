import { useState, useEffect } from 'react'
import { localDate } from '../utils/dates'

export function useToday() {
  const [today, setToday] = useState(() => localDate())
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    function refresh() {
      clearTimeout(timer)
      setToday(localDate())
      const midnight = new Date().setHours(24, 0, 0, 0)
      timer = setTimeout(refresh, Math.max(100, midnight - Date.now()))
    }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  return today
}
