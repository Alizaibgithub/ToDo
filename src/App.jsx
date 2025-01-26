import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <nav className='flex'>
      <ul><li className=''>Home</li></ul>
      <ul><li>About</li></ul>
      <ul><li>Services</li></ul>
      <ul><li>contact</li></ul>
     </nav>
    </>
  )
}

export default App
