import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Hello from './Components/Hello'
import Welcome from './Components/Welcome'
import User from './Components/User'

function App() {
      

  const obj={
    name:"yaswanth",
    gender:"male",
    age:12,
    salary:2000,
    college:"Sri eshwar college of Engineering"
  };

  return (
    <>
     <div>

      <Hello/>
      <br></br>
      <Welcome/>

      <br></br>

      <User  name={obj.name} gender={obj.gender} age={obj.age} salary={obj.salary} college={obj.college}/>
     </div>
    </>
  )
}

export default App
