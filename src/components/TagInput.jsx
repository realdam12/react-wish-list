import { useState } from 'react'
import './TagInput.css'

export default function TagInput({ editor }) {
  const [adding, setAdding] = useState(false)
  const active = adding || editor.draft !== ''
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

      {active ? (
        <>
          <label className="tag-chip tag-draft">
            <span className="tag-hash">#</span>
            <span className="tag-sizer" data-value={editor.draft}>
              <input
                autoFocus
                type="text"
                size={1}
                aria-label="위시 태그"
                autoComplete="off"
                value={editor.draft}
                onChange={e => editor.setDraft(e.target.value)}
                onKeyDown={editor.onKeyDown}
                onBlur={() => {
                  setAdding(false)
                  editor.commit()
                }}
              />
            </span>
          </label>
          <button
            type="button"
            className="tag-add"
            aria-label="태그 추가"
            onMouseDown={e => {
              e.preventDefault()
              editor.commit()
            }}
          >+</button>
        </>
      ) : (
        <button
          type="button"
          className="tag-add"
          aria-label="태그 추가"
          onClick={() => setAdding(true)}
        >{hint}</button>
      )}
    </div>
  )
}
