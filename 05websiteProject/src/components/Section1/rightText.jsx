import React from 'react'
import RigthCard from './rigthCard'

const RightText = (props) => {
  return (
    <div className='h-full w-2/3 flex flex-nowrap overflow-x-auto gap-7 p-6'>

     {props.users.map(function(ele){
      return <RigthCard img={ele.img}/>
     })}
    </div>
  )
}

export default RightText
