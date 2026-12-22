import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { WishProvider } from './context/wish/WishContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WishProvider>
      <App />
    </WishProvider>
  </StrictMode>,
)
