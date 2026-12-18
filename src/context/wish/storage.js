const STORAGE_KEY = 'wish-context-v1'

export function loadWishes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : null
  } catch {
    return null
  }
}

export function saveWishes(wishes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes))
  } catch (error) {
    console.warn('위시 목록을 브라우저에 저장할 수 없습니다.', error)
  }
}
