import React from 'react'

const Card = (props) => {
  return (
     <div className='card'>
        <img src={props.img} alt="" />
        <h1>{props.name}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas ducimus nostrum at. Sunt, unde totam! Corporis obcaecati a quisquam possimus.</p>
        <button id='btn'>View Profile</button>
      </div>
  )
}

export default Card
