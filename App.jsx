import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App1.css'
// import './Portfolio.css'
import HomePage from './Components/HomePage'
import mylogo from './assets/My_Logo.svg'
import gowtham from './assets/gowtham_img.jpeg'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <HomePage logo1={mylogo} gowtham1={gowtham}/>
    </div>
    </>
  )
}

export default App
