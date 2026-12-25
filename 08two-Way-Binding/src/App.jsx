import React, { useState } from 'react'

const App = () => {

  const [title, settitle]= useState('')

function Submit(e) {
  e.preventDefault();
  console.log("form submitted by ", title)
  settitle('')

}

  return (
    <div id='parents'>
      <form id='form' onSubmit={(e)=>{
        Submit(e)
      }}>
        
        <input id='input' type='text' placeholder='search name'
        value={title}
        onChange={(e)=>{
          settitle(e.target.value)
        }}
        
        ></input><br></br>
        <button id='submit' >Submit</button>
      </form>
    </div>
  )
}

export default App
