import DueDate from './DueDate'
import { useRef, type FormEvent } from 'react'
import { useWishStore } from '../context/wish/useWishStore'
import WishTags from './WishTags'
import useWishEditor from '../hooks/useWishEditor'
import './WishEditor.css'

export default function WishEditor({ today }: { today: string }) {
  const { createWish } = useWishStore()
  const inputRef = useRef<HTMLInputElement>(null)
  const form = useWishEditor()

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (form.value) {
      createWish(form.value)
      form.clear()
    }
    inputRef.current?.focus()
  }

  return (
    <form className="Editor" onSubmit={onSubmit}>
      <input ref={inputRef} {...form.fields} placeholder="새로운 Wish..." />
      <button type="submit">
        <span aria-hidden="true">+</span> 추가
      </button>
      <div className="entryTools">
        <WishTags editor={form.editor} />
        <DueDate form={form} today={today} />
      </div>
    </form>
  )
}
