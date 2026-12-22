import type { Wish } from '../../type'
import { localDate } from '../../utils/dates'

const createdAt = Date.now()

export const mockData: Wish[] = [
  {
    id: 0,
    content: '예시',
    tags: ['예시'],
    date: createdAt,
    dueDate: localDate(createdAt),
    isDone: false,
  },
]
