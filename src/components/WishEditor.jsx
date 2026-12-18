import { useRef } from 'react'
import { useWishStore } from '../context/wish/useWishStore'
import WishTags from './WishTags'
import useWishEditor from './useWishEditor'
import './WishEditor.css'

export default function WishEditor() {
  const { createWish } = useWishStore()
  const inputRef = useRef(null)
  const form = useWishEditor()

  function onSubmit(e) {
    e.preventDefault()
    if (form.value) {
      createWish(form.value)
      form.clear()
    }
    inputRef.current.focus()
  }

  return (
    <form className="Editor" onSubmit={onSubmit}>
      <input ref={inputRef} {...form.fields} placeholder="새로운 Wish..." />
      <button type="submit">+ 추가</button>
      <WishTags editor={form.editor} />
    </form>
  )
}
