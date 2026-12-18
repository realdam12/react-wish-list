const STORAGE_KEY = 'wish-list-local-v1'
const PREVIOUS_TAB_KEY = 'wish-list-session-v1'

export function loadWishes() {
  try {
    // 최초 전환 시에만 현재 탭의 v12 목록을 이어받습니다. 빈 배열도 저장된 목록입니다.
    const data = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(PREVIOUS_TAB_KEY)
    const wishes = JSON.parse(data)
    return Array.isArray(wishes) ? wishes : null
  } catch {
    return null
  }
}

export function saveWishes(wishes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes))
  } catch (error) {
    console.warn('브라우저에 위시 목록을 저장할 수 없습니다.', error)
  }
}
