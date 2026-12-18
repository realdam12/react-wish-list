import { useState, useEffect } from 'react'

export function localDate(time = Date.now()) {
  const date = new Date(time)
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('-')
}

export function countdown(dueDate, today) {
  // 두 날짜를 같은 시간대의 자정으로 변환해 날짜 차이만 계산합니다.
  const days = Math.round((Date.parse(dueDate) - Date.parse(today)) / 86400000)
  if (!Number.isFinite(days)) return ''
  if (days === 0) return 'D-Day'
  return days > 0 ? 'D-' + days : 'D+' + Math.abs(days)
}

export function useToday() {
  const [today, setToday] = useState(() => localDate())
  useEffect(() => {
    let timer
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
