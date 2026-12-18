import { createContext, useContext } from 'react'

export const WishContext = createContext(null)

export function useWishStore() {
  const store = useContext(WishContext)
  if (!store) throw new Error('useWishStore는 WishProvider 안에서 사용해야 합니다.')
  return store
}
