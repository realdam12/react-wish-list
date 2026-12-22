import type { Wish, WishUpdate } from '../../type'

export const ACTIONS = {
  CREATE: 'CREATE',
  TOGGLE: 'TOGGLE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
} as const

export type WishAction =
  | { type: typeof ACTIONS.CREATE; wish: Omit<Wish, 'id' | 'isDone'> }
  | { type: typeof ACTIONS.TOGGLE; id: number }
  | { type: typeof ACTIONS.UPDATE; id: number; updates: WishUpdate }
  | { type: typeof ACTIONS.DELETE; id: number }
