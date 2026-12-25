import React from 'react'
import { Link } from 'react-router-dom'

const Product = () => {
  return (
    <div>
      <div className='link5'>
        <Link className='link6' to='/product/men' >Men</Link>
        <Link className='link7' to='/product/women' >Women</Link>
      </div>
      <h1>This is Product page</h1>
    </div>
  )
}

export default Product
