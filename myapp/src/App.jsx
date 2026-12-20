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




  const[num,setNum]=useState(0)
  let ans=0;

  

  let x=1;
  const handleadd=()=>{
      
    setNum(()=>{
      


      if(num==10){
        ans=num;
        
      }
      return num+1;
      
      
    })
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


<h1>{num}</h1>
<h1>{ans}</h1>

<button onClick={handleadd}>Add</button>

     </div>
    </>
  )
}

export default App
