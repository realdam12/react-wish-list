import { useRef, useState } from 'react'
import { useWishStore } from '../context/wish/WishContext'
import './WishEditor.css'

const WishEditor = () => {
  const { createWish } = useWishStore()
  const [content, setContent] = useState('')
  const [tagInput, setTagInput] = useState('')
  const inputRef = useRef(null)

  const onSubmit = e => {
    e.preventDefault()

    if (!content.trim()) {
      inputRef.current.focus()
      return
    }

    const tags = tagInput
      .split(',')
      .map(tag => tag.trim().replace(/^#+/, '').trim())
      .filter(Boolean)

    createWish(content, [...new Set(tags)])

    setContent('')
    setTagInput('')
    inputRef.current.focus()
  }

  return (
    <form className='Editor' onSubmit={onSubmit}>
      <div style={{ display: 'grid', gap: '8px', flex: 1 }}>
        <input
          ref={inputRef}
          type='text'
          aria-label='위시 내용'
          placeholder='새로운 Wish...'
          value={content}
          onChange={e => setContent(e.target.value)}
        />

        <input
          type='text'
          aria-label='위시 태그'
          placeholder='태그 입력 (선택) · 예: 여행, 일본, 카페'
          value={tagInput}
          onChange={e => setTagInput(e.target.value)}
        />
      </div>

      <button type='submit'>추가</button>
    </form>
  )
}

export default WishEditor