export function localDate(time: number = Date.now()): string {
  const date = new Date(time)
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('-')
}

export function countdown(dueDate: string, today: string): string {
  // 두 날짜를 같은 시간대의 자정으로 변환해 날짜 차이만 계산합니다.
  const days = Math.round((Date.parse(dueDate) - Date.parse(today)) / 86400000)
  if (!Number.isFinite(days)) return ''
  if (days === 0) return 'D-Day'
  return days > 0 ? 'D-' + days : 'D+' + Math.abs(days)
}
