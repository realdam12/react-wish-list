import { useState } from 'react'
import { useWishStore } from '../context/wish/useWishStore'
import useWishEditor from '../hooks/useWishEditor'
import WishTags from './WishTags'
import { DateInput } from './DueDate'
import { localDate, countdown } from '../utils/dates'
import './WishItem.css'

function EditWish({ wish, finish }) {
  const { updateWish } = useWishStore()
  const form = useWishEditor(wish)
  const [date, setDate] = useState(() => localDate(wish.date))
  const canSave = Boolean(form.value && date)

  function save() {
    if (!canSave) return
    updateWish(wish.id, {
      ...form.value,
      date: date === localDate(wish.date) ? wish.date : new Date(date + 'T00:00:00').getTime(),
    })
    finish()
  }
  return (
    <WishRow
      wish={wish}
      editing
      stub={
        <>
          <DateInput
            label="목표일"
            title="목표일"
            value={form.dueDate}
            onChange={form.setDueDate}
          />
          <DateInput label="작성일" title="작성일" value={date} onChange={setDate} />
          <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={save}
            disabled={!canSave}
          >
            저장
          </button>
          <button onMouseDown={(e) => e.preventDefault()} onClick={finish}>
            취소
          </button>
        </>
      }
    >
      <input className="content" {...form.fields} />
      <WishTags editor={form.editor} />
    </WishRow>
  )
}

function WishRow({ wish, editing, children, stub }) {
  const { toggleWish } = useWishStore()
  return (
    <article className={'WishItem' + (editing ? ' editing' : wish.isDone ? ' isDone' : '')}>
      {!editing && (
        <input
          type="checkbox"
          checked={wish.isDone}
          aria-label={wish.content + ' 완료'}
          onChange={() => toggleWish(wish.id)}
        />
      )}
      <div className="content-wrap">{children}</div>
      <div className="btn-wrap">{stub}</div>
    </article>
  )
}

function TicketDates({ wish, today }) {
  const { updateWish } = useWishStore()
  const created = localDate(wish.date)
  const day = wish.dueDate && countdown(wish.dueDate, today)
  const displayedDate = day ? wish.dueDate : created
  return (
    <div className="ticketDate">
      {wish.isDone || day ? (
        <strong>{wish.isDone ? '달성 완료' : day}</strong>
      ) : (
        <label className="setGoal">
          목표일 설정
          <DateInput
            overlay
            label="목표일 설정"
            value=""
            onChange={(dueDate) => {
              if (dueDate) updateWish(wish.id, { dueDate })
            }}
          />
        </label>
      )}
      <time dateTime={displayedDate} title={day ? '목표일' : '작성일'}>
        {displayedDate.replaceAll('-', '.')}
      </time>
    </div>
  )
}

export default function WishItem({ wish, today, filter, onFilter }) {
  const [editing, setEditing] = useState(false)
  const { deleteWish } = useWishStore()
  if (editing) return <EditWish wish={wish} finish={() => setEditing(false)} />
  return (
    <WishRow
      wish={wish}
      stub={
        <>
          <TicketDates wish={wish} today={today} />
          <button onClick={() => setEditing(true)}>수정</button>
          <button onClick={() => deleteWish(wish.id)}>삭제</button>
        </>
      }
    >
      <span className="serial">NO. {String(Number(wish.id) + 1).padStart(4, '0')}</span>
      <div className="content">{wish.content}</div>
      <WishTags tags={filter ? [filter] : wish.tags} filter={filter} onFilter={onFilter} />
    </WishRow>
  )
}
