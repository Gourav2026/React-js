import React from 'react'

const RightCardContent = () => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between '>
       <h1 className='bg-amber-50 h-12 w-12 text-2xl font-bold rounded-full flex items-center justify-center'>1</h1>
       <div>
        <p className='text-lg text-white mb-10 leading-normal'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatum ratione nihil vero, similique illo omnis?</p>
        <div className='mt-3 flex justify-between'>
          <button className='bg-blue-600 rounded-full font-medium px-8 py-3 text-white'>Satisfied</button>
          <button className='bg-blue-600 rounded-full font-medium px-4 py-3 text-white'><i class="ri-arrow-right-line"></i></button>
        </div>
       </div>
      </div>
  )
}

export default RightCardContent
