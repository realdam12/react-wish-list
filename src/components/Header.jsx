import { useWishStore } from '../context/wish/useWishStore'
import './Header.css'

export default function Header() {
  const { wishes } = useWishStore()
  const done = wishes.filter((w) => w.isDone).length
  const percent = wishes.length ? Math.round((done / wishes.length) * 100) : 0
  return (
    <header className="Header">
      <div className="headline">
        <h1>
          <svg width="49" height="44" viewBox="0 0 56 48" aria-hidden="true">
            <g transform="rotate(-16 28 24)">
              <path
                fill="var(--blue)"
                d="M3 13Q3 8 8 8H48Q53 8 53 13V19A5 5 0 0 0 53 29V35Q53 40 48 40H8Q3 40 3 35V29A5 5 0 0 0 3 19Z"
              />
              <path stroke="white" strokeWidth="2" strokeDasharray="3 3" d="M38 8V40" />
              <path fill="#fff" d="M21 13l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" />
            </g>
          </svg>
          Wish List
        </h1>
        <span className="barcode" aria-hidden="true" />
      </div>
      <div className="progressText">
        <span>
          전체 {wishes.length}개 중 <b>{done}개 달성</b>
        </span>
        <strong>{percent}%</strong>
      </div>
      <progress max="100" value={percent} aria-label="전체 달성률" />
    </header>
  )
}
