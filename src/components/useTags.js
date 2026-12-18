import { useRef, useState } from 'react'

const clean = s => s.trim().replace(/^#+/, '').trim()

export default function useTags() {
  const [tags, setTags] = useState([])
  const [draft, setDraft] = useState('')
  const cancelled = useRef(false)

  const pending = draft.split(',').map(clean).filter(Boolean)
  const value = [...new Set([...tags, ...pending])]

  function reset(next = []) {
    setTags(next)
    setDraft('')
  }

  function commit() {
    if (cancelled.current) {
      cancelled.current = false
      setDraft('')
      return
    }
    if (pending.length) reset(value)
    else setDraft('')
  }

  function remove(index) {
    setTags(prev => prev.filter((_, i) => i !== index))
  }

  function onKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      commit()
    } else if (e.key === 'Escape') {
      cancelled.current = true
      setDraft('')
      e.target.blur()
    } else if (e.key === 'Backspace' && !draft && !e.repeat) {
      remove(tags.length - 1)
    }
  }

  return { tags, draft, setDraft, value, reset, commit, remove, onKeyDown }
}
