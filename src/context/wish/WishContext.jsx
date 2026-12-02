import { createContext, useContext, useEffect, useReducer, useRef } from 'react'
import { mockData } from './mockData'
import { wishReducer } from './reduce'
import { loadWishes, saveWishes } from './storage'
import { createWishActions } from './useWishActions'

const WishContext = createContext(null)

export function WishProvider({ children }) {
  const [wishes, dispatch] = useReducer(
    wishReducer,
    null,
    () => loadWishes() ?? mockData
  )

  const idRef = useRef(null)

  if (idRef.current === null) {
    const maxId = wishes.reduce((max, wish) => Math.max(max, wish.id), -1)
    idRef.current = maxId + 1
  }

  useEffect(() => {
    saveWishes(wishes)
  }, [wishes])

  const actions = createWishActions(dispatch, idRef)

  return (
    <WishContext.Provider value={{ wishes, ...actions }}>
      {children}
    </WishContext.Provider>
  )
}

export function useWishStore() {
  const store = useContext(WishContext)

  if (!store) {
    throw new Error('useWishStore는 WishProvider 안에서 사용해야 합니다.')
  }

  return store
}