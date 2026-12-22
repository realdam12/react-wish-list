import { useState, type ChangeEvent } from 'react'
import type { WishDraft } from '../type'
import { cleanTag } from '../utils/tags'

function useTags(initialTags: string[] = []) {
  const [tags, setTags] = useState(initialTags)
  const [draft, setDraft] = useState('')

  // 붙여넣은 태그와 아직 Enter를 누르지 않은 마지막 입력도 함께 저장합니다.
  const pending = draft.split(',').map(cleanTag).filter(Boolean)
  const value = [...new Set([...tags, ...pending])]

  function reset(next: string[] = []) {
    setTags(next)
    setDraft('')
  }

  function remove(index: number) {
    setTags((prev) => prev.filter((_, i) => i !== index))
  }

  return {
    tags,
    draft,
    setDraft,
    value,
    reset,
    commit: () => reset(value),
    choose: (tag: string) => reset([...tags, tag]),
    remove,
  }
}

export type TagEditor = ReturnType<typeof useTags>
export type WishEditorForm = ReturnType<typeof useWishEditor>

export default function useWishEditor(wish: Partial<WishDraft> = {}) {
  const [content, setContent] = useState(wish.content ?? '')
  const editor = useTags(wish.tags)
  const [dueDate, setDueDate] = useState(wish.dueDate ?? '')
  const text = content.trim()

  function clear() {
    setContent('')
    editor.reset()
    setDueDate('')
  }

  return {
    fields: {
      'aria-label': '위시 내용',
      value: content,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setContent(e.target.value),
    },
    editor,
    dueDate,
    setDueDate,
    value: text ? { content: text, tags: editor.value, dueDate } : null,
    clear,
  }
}
