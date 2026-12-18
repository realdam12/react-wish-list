import { useState } from 'react'

function useTags(initialTags = []) {
  const [tags, setTags] = useState(initialTags)
  const [draft, setDraft] = useState('')

  // 붙여넣은 태그와 아직 Enter를 누르지 않은 마지막 입력도 함께 저장합니다.
  const pending = draft
    .split(',')
    .map((tag) => tag.trim().replace(/^#+/, '').trim())
    .filter(Boolean)
  const value = [...new Set([...tags, ...pending])]

  function reset(next = []) {
    setTags(next)
    setDraft('')
  }

  function remove(index) {
    setTags((prev) => prev.filter((_, i) => i !== index))
  }

  return {
    tags,
    draft,
    setDraft,
    value,
    reset,
    commit: () => reset(value),
    choose: (tag) => reset([...tags, tag]),
    remove,
  }
}

export default function useWishEditor(wish = {}) {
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
      onChange: (e) => setContent(e.target.value),
    },
    editor,
    dueDate,
    setDueDate,
    value: text ? { content: text, tags: editor.value, dueDate } : null,
    clear,
  }
}
