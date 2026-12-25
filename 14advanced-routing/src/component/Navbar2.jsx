import React from 'react'
import {useNavigate} from 'react-router-dom'

const Navbar2 = () => {


let navigate= useNavigate()


  return (
    <div className='btn1'>
      <button className='btn2' onClick={()=>{
        navigate(-1)
      }} >Back</button>
      <button className='btn3' onClick={()=>{
        navigate(+1)
      }}>Next</button>

    </div>
  )
}

export default Navbar2
