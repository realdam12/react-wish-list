import { createContext, useContext } from 'react'
import type { Wish } from '../../type'
import type { WishActions } from './useWishActions'

export type WishStore = { wishes: Wish[] } & WishActions

export const WishContext = createContext<WishStore | null>(null)

export function useWishStore(): WishStore {
  const store = useContext(WishContext)
  if (!store) throw new Error('useWishStore는 WishProvider 안에서 사용해야 합니다.')
  return store
}
