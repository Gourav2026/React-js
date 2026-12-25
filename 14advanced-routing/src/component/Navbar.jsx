import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <div className='nav'>
        <h3>Gourav</h3>
       <div >
          <Link className='link1' to='/'>Home</Link>
           <Link className='link2' to='/about'>About</Link>
           <Link className='link3' to='/contact'>Contact</Link>
           <Link className='link4' to='/product'>Product</Link>
        </div>
    
      </div>

  )
}

export default Navbar
