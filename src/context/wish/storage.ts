import type { Wish } from '../../type'

const STORAGE_KEY = 'wish-list-local-v1'
const PREVIOUS_TAB_KEY = 'wish-list-session-v1'

// 기존 데이터 중 목표일이 없는 항목도 불러옵니다.
type SavedWish = Omit<Wish, 'dueDate'> & { dueDate?: string }

function isSavedWish(value: unknown): value is SavedWish {
  if (!value || typeof value !== 'object') return false
  const wish = value as Partial<SavedWish>
  return (
    typeof wish.id === 'number' &&
    Number.isSafeInteger(wish.id) &&
    typeof wish.content === 'string' &&
    typeof wish.isDone === 'boolean' &&
    typeof wish.date === 'number' &&
    Number.isFinite(new Date(wish.date).getTime()) &&
    Array.isArray(wish.tags) &&
    wish.tags.every((tag: unknown) => typeof tag === 'string') &&
    (wish.dueDate === undefined || typeof wish.dueDate === 'string')
  )
}

export function loadWishes(): Wish[] | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(PREVIOUS_TAB_KEY)
    const wishes: unknown = JSON.parse(data ?? 'null')
    if (!Array.isArray(wishes)) return null
    return wishes.filter(isSavedWish).map((wish) => ({ ...wish, dueDate: wish.dueDate ?? '' }))
  } catch {
    return null
  }
}

export function saveWishes(wishes: Wish[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes))
  } catch (error) {
    console.warn('브라우저에 위시 목록을 저장할 수 없습니다.', error)
  }
}
