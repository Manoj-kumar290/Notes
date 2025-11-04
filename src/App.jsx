import { useState } from 'react'

import './App.css'

function App() {
  const[title,setTitle]=useState("")
  const [detail,setDetaail]=useState("")
  const [task,setTask]=useState("")
const submithandler=(e)=>{
  console.log("form submitted");
  const copytask=[...task];
  copytask.push({title,detail})
  setTitle('')
  setDetaail('')
}

  return (
    <div className='screen'>
      <form onSubmit={(e)=>{
        e.preventDefault()
        submithandler(e)
      }} className='form'>
<input className='input1' type='text' placeholder=' Enter Heading' value={title} onChange={(e)=>{setTitle(e.target.value)}}/>
<textarea className='input2' type='text' placeholder=' Enter your Notes Detail..' value={detail} onChange={(e)=>setDetaail(e.target.value)}/>
<button className='btn'>Submit</button>
      </form>
      <div className='second'>
<div className='sec-first'><h2>your Notes</h2></div>
<div className='sec-second'>notes detail</div>
      </div>
    </div>
  )
}

export default App
