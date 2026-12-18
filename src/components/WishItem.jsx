import { useState } from 'react'
import { useWishStore } from '../context/wish/WishContext'
import TagInput from './TagInput'
import useTags from './useTags'
import WishTag from './WishTag'
import './WishItem.css'

const toInputDate = time => {
  const date = new Date(time)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${date.getFullYear()}-${month}-${day}`
}

const WishItem = ({ id, isDone, content, date, tags = [] }) => {
  const { toggleWish, updateWish, deleteWish } = useWishStore()

  const [isEdit, setIsEdit] = useState(false)
  const [editContent, setEditContent] = useState(content)
  const [editDate, setEditDate] = useState(toInputDate(date))
  const editor = useTags()

  const onClickUpdate = () => {
    if (!isEdit) {
      setEditContent(content)
      setEditDate(toInputDate(date))
      editor.reset(tags)
      setIsEdit(true)
      return
    }

    if (!editContent.trim() || !editDate) return

    updateWish(id, {
      content: editContent.trim(),
      date: new Date(`${editDate}T00:00:00`).getTime(),
      tags: editor.value,
    })

    setIsEdit(false)
  }

  return (
    <div className={`WishItem ${isDone && !isEdit ? 'isDone' : ''}`}>
      <input
        type='checkbox'
        checked={isDone}
        onChange={() => toggleWish(id)}
      />

      <div className='main-wrap'>
        <div className='content-wrap'>
          {isEdit ? (
            <>
              <input
                type='text'
                className='content'
                aria-label='위시 내용'
                value={editContent}
                onChange={e => setEditContent(e.target.value)}
              />
              <TagInput editor={editor} />
            </>
          ) : (
            <>
              <div className='content'>{content}</div>
              <WishTag tags={tags} />
            </>
          )}
        </div>
      </div>

      <div className='btn-wrap'>
        {isEdit ? (
          <input
            type='date'
            className='date'
            aria-label='위시 날짜'
            value={editDate}
            onChange={e => setEditDate(e.target.value)}
          />
        ) : (
          <span className='date'>{new Date(date).toLocaleDateString()}</span>
        )}

        <button className='updateBtn' onClick={onClickUpdate}>
          {isEdit ? '저장' : '수정'}
        </button>
        <button className='deleteBtn' onClick={() => deleteWish(id)}>
          삭제
        </button>
      </div>
    </div>
  )
}

export default WishItem