/** 위시 하나의 저장 형태. 목표일이 없으면 빈 문자열을 사용합니다. */
export type Wish = {
  id: number
  content: string
  isDone: boolean
  tags: string[]
  date: number
  dueDate: string
}

export type WishDraft = Pick<Wish, 'content' | 'tags' | 'dueDate'>
export type WishUpdate = Partial<Omit<Wish, 'id'>>

export type WishState = {
  wishes: Wish[]
  nextId: number
}
