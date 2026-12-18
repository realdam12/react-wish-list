import { useToday } from './hooks/useToday'
import './App.css'
import Header from './components/Header'
import WishEditor from './components/WishEditor'
import WishList from './components/WishList'

function App() {
  const today = useToday()
  return (
    <div className="App">
      <Header />
      <WishEditor today={today} />
      <WishList today={today} />
    </div>
  )
}

export default App
