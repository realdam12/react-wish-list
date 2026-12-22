import type { Dispatch } from 'react'
import type { WishDraft, WishUpdate } from '../../type'
import { ACTIONS, type WishAction } from './actions'

export type WishActions = {
  createWish: (wish: WishDraft) => void
  toggleWish: (id: number) => void
  updateWish: (id: number, updates: WishUpdate) => void
  deleteWish: (id: number) => void
}

export const createWishActions = (dispatch: Dispatch<WishAction>): WishActions => ({
  createWish: (wish) => {
    const content = wish.content.trim()
    if (!content) return
    dispatch({ type: ACTIONS.CREATE, wish: { ...wish, content, date: Date.now() } })
  },
  toggleWish: (id) => dispatch({ type: ACTIONS.TOGGLE, id }),
  updateWish: (id, updates) => dispatch({ type: ACTIONS.UPDATE, id, updates }),
  deleteWish: (id) => dispatch({ type: ACTIONS.DELETE, id }),
})
