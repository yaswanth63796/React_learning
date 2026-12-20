import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Hello from './Components/Hello'
import Welcome from './Components/Welcome'
import User from './Components/User'

function App() {
      

  /*
  const obj={
    name:"yaswanth",
    gender:"male",
    age:12,
    salary:2000,
    college:"Sri eshwar college of Engineering"
  };
  */


  let x=1;
  const handleadd=()=>{
    x=x+1;
    console.log(x);
  }

  return (
    <>
     <div>
{
  /*
      <Hello/>
      <br></br>
      <Welcome/>

      <br></br>

      <User {...obj}/>
      */
}


<h1>{x}</h1>

<button onClick={handleadd}>Add</button>

     </div>
    </>
  )
}

export default App
