import React from 'react'
import LeftText from './leftText'
import RightText from './rightText'

const Page1content = (props) => {
  return (
    <div className='py-10 px-5 flex items-center gap-10 h-[90vh]'>
      <LeftText/>
      <RightText users={props.users}/>
    </div>
  )
}

export default Page1content
