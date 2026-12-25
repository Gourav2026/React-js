import React from 'react'

const App = () => {

function Submit(e) {
  e.preventDefault();
  console.log("form submitted")

}

  return (
    <div id='parents'>
      <form id='form' onSubmit={Submit}>
        <input id='input' type='text' placeholder='search name'></input><br></br>
        <button id='submit' >Submit</button>
      </form>
    </div>
  )
}

export default App
