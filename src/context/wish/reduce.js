import { ACTIONS } from './actions.js'

export function wishReducer(wishes, action) {
  switch (action.type) {
    case ACTIONS.CREATE:
      return [action.wish, ...wishes]

    case ACTIONS.TOGGLE:
      return wishes.map(wish =>
        wish.id === action.id
          ? { ...wish, isDone: !wish.isDone }
          : wish
      )

    case ACTIONS.UPDATE:
      return wishes.map(wish =>
        wish.id === action.id
          ? { ...wish, ...action.updates }
          : wish
      )

    case ACTIONS.DELETE:
      return wishes.filter(wish => wish.id !== action.id)

    default:
      return wishes
  }
}