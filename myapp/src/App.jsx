import { useEffect, useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Hello from './Components/Hello'
import Welcome from './Components/Welcome'
import User from './Components/User'
import { use } from 'react'

function App() {
      

  /*
  const obj={
    name:"yaswanth",
    gender:"male",
    age:12,
    salary:2000,
    college:"Sri eshwar college of Engineering"
  };
  




  const[num,setNum]=useState(100)
    const[num1,setNum1]=useState(1000)

  

    useEffect(()=>{
       ///setNum(200);
       console.log("useffect");
    },[num])

    */

    const[input,setInput]=useState("")
    console.log("getting renderend");
    const inputRef=useRef(null);


    const display=()=>{
      inputRef.current.focus();
         
    }
    
   /*
    useEffect(()=>{
      inputRef.current=input
    },[input])
    */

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
      



<h1>{num}</h1>


<button onClick={()=>setNum((curr)=>curr+1)} >Add</button>

<h1>{num1}</h1>

<button onClick={()=>setNum1((curr)=>curr+1)}>Add</button>
*/
}


<h1>Input</h1>
<input type="text" ref={inputRef} value={input} onChange={(event)=>setInput(event.target.value)}/>

<p>my name is{input}</p>
<p>my name is{inputRef.current}</p>
<button onClick={display}>show</button>




     </div>
    </>
  )
}

export default App
