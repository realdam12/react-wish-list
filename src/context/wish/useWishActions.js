import { ACTIONS } from './actions.js'

export function createWishActions(dispatch, idRef) {
  return {
    createWish(content) {
      const text = content.trim()
      if (!text) return

      const wish = {
        id: idRef.current++,
        content: text,
        isDone: false,
        tags: [],
        date: Date.now(),
      }

      dispatch({ type: ACTIONS.CREATE, wish })
    },

    toggleWish(id) {
      dispatch({ type: ACTIONS.TOGGLE, id })
    },

    updateWish(id, updates) {
      dispatch({ type: ACTIONS.UPDATE, id, updates })
    },

    deleteWish(id) {
      dispatch({ type: ACTIONS.DELETE, id })
    },
  }
}