import { useState } from 'react'
import { useWishStore } from '../context/wish/useWishStore'
import WishItem from './WishItem'
import './WishList.css'

export default function WishList({ today }: { today: string }) {
  const { wishes } = useWishStore()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const query = search.trim().toLowerCase()
  const visible = wishes.filter(
    (w) => (!filter || w.tags?.includes(filter)) && w.content.toLowerCase().includes(query),
  )
  return (
    <section className="WishList">
      <h2>
        List <span>{visible.length}</span>
      </h2>
      <label className="search">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </svg>
        <input
          type="search"
          placeholder="위시 검색"
          aria-label="위시 검색"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      {filter && (
        <button
          className="clearFilter"
          onClick={() => setFilter('')}
          aria-label="태그 필터 해제"
        >
          # {filter} ×
        </button>
      )}
      <div className="wishes-wrapper">
        {visible.map((wish) => (
          <WishItem
            key={wish.id}
            wish={wish}
            filter={filter}
            onFilter={setFilter}
            today={today}
          />
        ))}
        {!visible.length && (
          <p>
            {wishes.length ? '조건에 맞는 위시가 없어요.' : '첫 번째 위시를 추가해 보세요.'}
          </p>
        )}
      </div>
    </section>
  )
}
