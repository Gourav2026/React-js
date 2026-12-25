import React from 'react'

const App = () => {

  localStorage.setItem('name', 'gourav') 
  localStorage.setItem('age','19')
  localStorage.setItem('work','45hrs')

const name=localStorage.getItem('name')
const age=localStorage.getItem('age')
const work=localStorage.getItem('work')

localStorage.removeItem('work')

console.log(name, age, work)


  return (
    <div>
      LOCAL STORAGE
    </div>
  )
}

export default App
