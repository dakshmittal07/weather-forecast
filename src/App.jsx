import { useState } from 'react'
import Header from './Header/Header'
import Top from './Top/Top'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Top />
    </>
  )
}

export default App
