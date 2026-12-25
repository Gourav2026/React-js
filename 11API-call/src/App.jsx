import React from 'react'

const App = () => {

  

 async function getdata(){
   const response= await fetch('https://jsonplaceholder.typicode.com/todos/')
   console.log(response)
   const data= await response.json()
   console.log(data)


  // use axios method
  //. using use(imgthung-ing)

}

  return (
    <div>
      <button onClick={getdata}>GET DATA</button>
    </div>
  )

}

export default App
