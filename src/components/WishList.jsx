import { useState } from 'react'
import { useWishStore } from '../context/wish/useWishStore'
import WishItem from './WishItem'
import './WishList.css'

const WishList = () => {
  const { wishes } = useWishStore()
  const [search, setSearch] = useState('')

  const query = search.toLowerCase()
  const filteredWishes = wishes.filter((wish) => wish.content.toLowerCase().includes(query))

  return (
    <div className="WishList">
      <h4>List</h4>

      <input
        type="text"
        placeholder="검색어를 입력하세요."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="wishes-wrapper">
        {filteredWishes.map((wish) => (
          <WishItem key={wish.id} {...wish} />
        ))}
      </div>
    </div>
  )
}

export default WishList
