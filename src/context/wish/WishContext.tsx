import { useEffect, useReducer, type ReactNode } from 'react'
import type { WishState } from '../../type'
import { WishContext, type WishStore } from './useWishStore'
import { wishReducer } from './reducer'
import { mockData } from './mockData'
import { loadWishes, saveWishes } from './storage'
import { createWishActions } from './useWishActions'

function initialState(): WishState {
  const wishes = loadWishes() ?? mockData
  const nextId = wishes.reduce((max, wish) => Math.max(max, wish.id), -1) + 1
  return { wishes, nextId }
}

export function WishProvider({ children }: { children: ReactNode }) {
  const [{ wishes }, dispatch] = useReducer(wishReducer, null, initialState)

  useEffect(() => {
    saveWishes(wishes)
  }, [wishes])

  const store: WishStore = { wishes, ...createWishActions(dispatch) }

  return <WishContext.Provider value={store}>{children}</WishContext.Provider>
}
