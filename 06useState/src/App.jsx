import React, {useState} from 'react'


const App = () => {

const [num, setnum]=useState(0)

function changeA(){
  setnum(num+5)
}
function changeB(){
  if(num > 1){
  setnum(num-2)
  }
}

  return (
    <div>
      <h1>{num}</h1>
      <button id='btn1' onClick={changeA}>Increase by 5</button>
      <button id='btn2' onClick={changeB}>decrease by 2</button>
    </div>
  )
}

export default App
