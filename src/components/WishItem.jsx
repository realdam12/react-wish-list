import { useState } from 'react'
import { useWishStore } from '../context/wish/useWishStore'
import useWishEditor from './useWishEditor'
import WishTags from './WishTags'
import './WishItem.css'

function toInputDate(time) {
  const date = new Date(time)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function EditWish({ wish, finish }) {
  const { updateWish } = useWishStore()
  const form = useWishEditor(wish)
  const [date, setDate] = useState(() => toInputDate(wish.date))

  function save() {
    if (!form.value || !date) return
    updateWish(wish.id, { ...form.value, date: new Date(date + 'T00:00:00').getTime() })
    finish()
  }

  return (
    <WishRow
      wish={wish}
      action="저장"
      onAction={save}
      date={
        <input
          type="date"
          className="date"
          aria-label="위시 날짜"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      }
    >
      <input className="content" {...form.fields} />
      <WishTags editor={form.editor} />
    </WishRow>
  )
}

function WishRow({ wish, action, onAction, date, children, done }) {
  const { toggleWish, deleteWish } = useWishStore()
  return (
    <div className={done ? 'WishItem isDone' : 'WishItem'}>
      <input
        type="checkbox"
        checked={wish.isDone}
        aria-label={wish.content + ' 완료'}
        onChange={() => toggleWish(wish.id)}
      />
      <div className="content-wrap">{children}</div>
      <div className="btn-wrap">
        {date}
        <button onClick={onAction}>{action}</button>
        <button onClick={() => deleteWish(wish.id)}>삭제</button>
      </div>
    </div>
  )
}

export default function WishItem(wish) {
  const [editing, setEditing] = useState(false)
  if (editing) return <EditWish wish={wish} finish={() => setEditing(false)} />

  return (
    <WishRow
      wish={wish}
      done={wish.isDone}
      action="수정"
      onAction={() => setEditing(true)}
      date={<span className="date">{new Date(wish.date).toLocaleDateString()}</span>}
    >
      <div className="content">{wish.content}</div>
      <WishTags tags={wish.tags} />
    </WishRow>
  )
}
