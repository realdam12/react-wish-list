import { useState, type ReactNode } from 'react'
import type { Wish } from '../type'
import { useWishStore } from '../context/wish/useWishStore'
import useWishEditor from '../hooks/useWishEditor'
import WishTags from './WishTags'
import { localDate, countdown } from '../utils/dates'
import './WishItem.css'

type EditWishProps = { wish: Wish; finish: () => void }
type WishRowProps = { wish: Wish; editing?: boolean; children: ReactNode; stub: ReactNode }
type TicketDatesProps = { wish: Wish; today: string }
type WishItemProps = TicketDatesProps & { filter: string; onFilter: (tag: string) => void }

function EditWish({ wish, finish }: EditWishProps) {
  const { updateWish } = useWishStore()
  const form = useWishEditor(wish)
  const [date, setDate] = useState(() => localDate(wish.date))
  function save() {
    if (!form.value || !date) return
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
          <input
            type="date"
            className="date"
            aria-label="목표일"
            title="목표일"
            value={form.dueDate}
            onChange={(e) => form.setDueDate(e.target.value)}
          />
          <input
            type="date"
            className="date"
            aria-label="작성일"
            title="작성일"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={save}
            disabled={!form.value || !date}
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

function WishRow({ wish, editing, children, stub }: WishRowProps) {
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

function TicketDates({ wish, today }: TicketDatesProps) {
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
          <input
            type="date"
            aria-label="목표일 설정"
            value=""
            onClick={(e) => e.currentTarget.showPicker?.()}
            onChange={(e) => {
              if (e.target.value) updateWish(wish.id, { dueDate: e.target.value })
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

export default function WishItem({ wish, today, filter, onFilter }: WishItemProps) {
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
