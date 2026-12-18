import { useEffect, useReducer } from 'react'
import { WishContext } from './useWishStore'
import { wishReducer } from './reduce'
import { mockData } from './mockData'
import { loadWishes, saveWishes } from './storage'

function initialState() {
  const wishes = loadWishes() ?? mockData
  const nextId = wishes.reduce((max, wish) => Math.max(max, wish.id), -1) + 1
  return { wishes, nextId }
}

export function WishProvider({ children }) {
  const [{ wishes }, dispatch] = useReducer(wishReducer, null, initialState)

  useEffect(() => {
    saveWishes(wishes)
  }, [wishes])

  const store = {
    wishes,
    createWish: (wish) => dispatch({ type: 'CREATE', wish: { ...wish, date: Date.now() } }),
    toggleWish: (id) => dispatch({ type: 'TOGGLE', id }),
    updateWish: (id, updates) => dispatch({ type: 'UPDATE', id, updates }),
    deleteWish: (id) => dispatch({ type: 'DELETE', id }),
  }

  return <WishContext.Provider value={store}>{children}</WishContext.Provider>
}
