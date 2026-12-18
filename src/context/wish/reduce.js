export function wishReducer(state, action) {
  const { wishes, nextId } = state

  switch (action.type) {
    case 'CREATE': {
      const { content, tags, date } = action
      const wish = { id: nextId, content, tags, date, isDone: false }
      return { wishes: [wish, ...wishes], nextId: nextId + 1 }
    }

    case 'UPDATE':
    case 'TOGGLE':
      return {
        ...state,
        wishes: wishes.map((wish) => {
          if (wish.id !== action.id) return wish
          const changes = action.type === 'TOGGLE' ? { isDone: !wish.isDone } : action.updates
          return { ...wish, ...changes }
        }),
      }

    case 'DELETE':
      return { ...state, wishes: wishes.filter((wish) => wish.id !== action.id) }

    default:
      return state
  }
}
