import type { WishState } from '../../type'
import { ACTIONS, type WishAction } from './actions'

export function wishReducer(state: WishState, action: WishAction): WishState {
  const { wishes, nextId } = state

  switch (action.type) {
    case ACTIONS.CREATE: {
      const wish = { ...action.wish, id: nextId, isDone: false }
      return { wishes: [wish, ...wishes], nextId: nextId + 1 }
    }

    case ACTIONS.UPDATE:
    case ACTIONS.TOGGLE:
      return {
        ...state,
        wishes: wishes.map((wish) => {
          if (wish.id !== action.id) return wish
          const changes =
            action.type === ACTIONS.TOGGLE ? { isDone: !wish.isDone } : action.updates
          return { ...wish, ...changes }
        }),
      }

    case ACTIONS.DELETE:
      return { ...state, wishes: wishes.filter((wish) => wish.id !== action.id) }

    default:
      return state
  }
}
