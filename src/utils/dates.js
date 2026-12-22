export function localDate(time = Date.now()) {
  const date = new Date(time)
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('-')
}

const DAY_MS = 24 * 60 * 60 * 1000

export function countdown(dueDate, today) {
  // 날짜 문자열을 UTC 자정으로 계산해 시간대와 관계없이 날짜 차이를 구합니다.
  const days = Math.round((Date.parse(dueDate) - Date.parse(today)) / DAY_MS)
  if (!Number.isFinite(days)) return ''
  if (days === 0) return 'D-Day'
  return days > 0 ? 'D-' + days : 'D+' + Math.abs(days)
}
