import { useState } from 'react'
import './WishTags.css'

export default function WishTags({ tags = [], editor }) {
  const values = editor ? editor.tags : tags
  if (!editor && !values.length) return null

  return (
    <div className="WishTags">
      {values.map((tag, index) => (
        <span key={tag} className="tag-chip">
          <span># {tag}</span>
          {editor && (
            <button
              type="button"
              aria-label={tag + ' 태그 삭제'}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => editor.remove(index)}
            >
              ×
            </button>
          )}
        </span>
      ))}
      {editor && <TagInput editor={editor} />}
    </div>
  )
}

function TagInput({ editor }) {
  const [adding, setAdding] = useState(false)

  function handleKeyDown(e) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === 'Escape') {
      editor.setDraft('')
      setAdding(false)
    } else if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      editor.commit()
    } else if (e.key === 'Backspace' && !editor.draft && !e.repeat) {
      editor.remove(editor.tags.length - 1)
    }
  }

  function add() {
    if (adding) editor.commit()
    else setAdding(true)
  }

  return (
    <>
      {adding && (
        <label className="tag-chip tag-draft">
          <span>#</span>
          <span className="tag-sizer" data-value={editor.draft}>
            <input
              autoFocus
              size={1}
              aria-label="위시 태그"
              autoComplete="off"
              value={editor.draft}
              onChange={(e) => editor.setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                editor.commit()
                setAdding(false)
              }}
            />
          </span>
        </label>
      )}
      <button
        type="button"
        className="tag-add"
        aria-label="태그 추가"
        onMouseDown={(e) => e.preventDefault()}
        onClick={add}
      >
        {adding || editor.tags.length ? '+' : '+ Tag'}
      </button>
    </>
  )
}
