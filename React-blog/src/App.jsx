import React from 'react'
import LikeButton from './components/LikeButton'

const App = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', background: '#222', padding: '40px 20px' }}>
      <LikeButton />
    </div>
  )
}

export default App
