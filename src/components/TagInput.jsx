import { useRef, useState } from 'react'
import './TagInput.css'

export default function TagInput({ editor }) {
  const input = useRef(null)
  const [focused, setFocused] = useState(false)

  const active = focused || editor.draft !== ''
  const hint = editor.tags.length ? '+' : '+ Tag'

  return (
    <div className="TagInput">
      {editor.tags.map((tag, index) => (
        <span className="tag-chip" key={tag}>
          <span># {tag}</span>
          <button
            type="button"
            aria-label={tag + ' 태그 삭제'}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.remove(index)}
          >×</button>
        </span>
      ))}

      <span className={'tag-draft' + (active ? ' tag-chip active' : '')}>
        {active && <span className="tag-hash">#</span>}
        <span className="tag-sizer" data-value={editor.draft || (active ? '' : hint)}>
          <input
            ref={input}
            type="text"
            size={1}
            aria-label="위시 태그"
            placeholder={active ? '' : hint}
            autoComplete="off"
            value={editor.draft}
            onChange={e => editor.setDraft(e.target.value)}
            onKeyDown={editor.onKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => {
              setFocused(false)
              editor.commit()
            }}
          />
        </span>
      </span>

      {active && (
        <button
          type="button"
          className="tag-plus"
          aria-label="태그 추가"
          onMouseDown={e => {
            e.preventDefault()
            editor.commit()
            input.current.focus()
          }}
        >+</button>
      )}
    </div>
  )
}
