import React from 'react'

const Card = (props) => {
  return (
   
      <div className="card">
        <div className="top">
          <img src={props.logo} alt=''/>
          <button>Save</button>
        </div>
        <div className="center">
          <h3>{props.company}<span >{props.dt}</span></h3>
          <h2>{props.pc}</h2>
          <div id='btn'>
            <button id='btn1'>{props.tg1}</button>
            <button id='btn2'>{props.tg2}</button>
          </div>
        </div>
        <div className="bottom">
          <div>
           
            <h3>{props.pt}</h3>
            <p id='loca'>{props.lc}</p>
          </div>
          
          <div id='btn3'>
            Apply Now
          </div>
        </div>
      </div>
   
  )
}

export default Card
