import { useState } from 'react'
import './App.css'
import Header from './assets/Components/Header/index.jsx'
import Block1 from './assets/Components/Block1/index.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Block1/>
    </>
  )
}

export default App
