import React from 'react'
import RightCardContent from './RightCardContent'

const RigthCard = (props) => {
  return (
    <div className='h-full shrink-0  overflow-hidden relative w-80 rounded-4xl '>
      <img className='h-full object-cover w-full ' src={props.img} alt=''></img>
      <RightCardContent/>
    
       
        
      
    </div>
  )
}

export default RigthCard
