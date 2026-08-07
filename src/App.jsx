import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='flex min-h-screen items-center justify-center'>
        <h1 className='text-2xl text-purple-600'>Zium <span className='text-orange-400'> AWS </span> lesson</h1>
      </div>
    </>
  )
}

export default App
