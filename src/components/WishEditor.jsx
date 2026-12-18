import { useRef, useState } from 'react'
import { useWishStore } from '../context/wish/WishContext'
import TagInput from './TagInput'
import useTags from './useTags'
import './WishEditor.css'

const WishEditor = () => {
  const { createWish } = useWishStore()
  const [content, setContent] = useState('')
  const editor = useTags()
  const inputRef = useRef(null)

  const onSubmit = e => {
    e.preventDefault()
    if (content.trim()) {
      createWish(content.trim(), editor.value)
      setContent('')
      editor.reset()
    }
    inputRef.current.focus()
  }

  return (
    <form className="Editor" onSubmit={onSubmit}>
      <input
        ref={inputRef}
        type="text"
        aria-label="위시 내용"
        placeholder={content ? '' : '새로운 Wish...'}
        value={content}
        onChange={e => setContent(e.target.value)}
      />
      <button type="submit">+ 추가</button>
      <TagInput editor={editor} />
    </form>
  )
}

export default WishEditor
