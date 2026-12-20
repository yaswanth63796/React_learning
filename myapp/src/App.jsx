import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Hello from './Components/Hello'
import Welcome from './Components/Welcome'

function App() {
  

  return (
    <>
     <div>

      <Hello/>
      <br></br>
      <Welcome/>
     </div>
    </>
  )
}

export default App
