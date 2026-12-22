import type { TagEditor } from '../hooks/useWishEditor'
import { useId, useState, type KeyboardEvent } from 'react'
import { useWishStore } from '../context/wish/useWishStore'
import { suggestedTags } from '../utils/tags'

export default function TagInput({ editor }: { editor: TagEditor }) {
  const { wishes } = useWishStore()
  const [adding, setAdding] = useState(false)
  const [suggesting, setSuggesting] = useState(true)
  const [cursor, setCursor] = useState(-1)
  const id = useId()
  const options = adding && suggesting ? suggestedTags(wishes, editor.tags, editor.draft) : []
  const selected = options[cursor]
  function commit(tag?: string) {
    setSuggesting(false)
    if (tag) editor.choose(tag)
    else editor.commit()
    setCursor(-1)
  }
  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Escape') {
      editor.setDraft('')
      setCursor(-1)
      setAdding(false)
    } else if (options.length && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      const step = e.key === 'ArrowDown' ? 1 : -1
      const current = cursor < 0 && step < 0 ? 0 : cursor
      setCursor((current + step + options.length) % options.length)
    } else if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      commit(selected)
    } else if (e.key === 'Backspace' && !editor.draft && !e.repeat) {
      editor.remove(editor.tags.length - 1)
      setCursor(-1)
    }
  }
  return (
    <>
      {adding && (
        <div className="tag-chip tag-draft">
          <span>#</span>
          <span className="tag-sizer" data-value={editor.draft}>
            <input
              autoFocus
              size={1}
              aria-label="위시 태그"
              autoComplete="off"
              role="combobox"
              aria-expanded={!!options.length}
              aria-autocomplete="list"
              aria-controls={options.length ? id : undefined}
              aria-activedescendant={selected ? id + '-' + cursor : undefined}
              value={editor.draft}
              onChange={(e) => {
                editor.setDraft(e.target.value)
                setSuggesting(true)
                setCursor(-1)
              }}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                commit()
                setAdding(false)
              }}
            />
          </span>
          {options.length > 0 && (
            <div className="suggest" role="listbox" id={id} aria-label="기존 태그">
              {options.map((tag, i) => (
                <button
                  key={tag}
                  id={id + '-' + i}
                  role="option"
                  aria-selected={cursor === i}
                  type="button"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => commit(tag)}
                >
                  # {tag}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <button
        type="button"
        className="tag-add"
        aria-label="태그 추가"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => {
          if (adding) commit()
          else {
            setSuggesting(true)
            setAdding(true)
          }
        }}
      >
        {adding || editor.tags.length ? '+' : '+ Tag'}
      </button>
    </>
  )
}
