import React from 'react'
import Section1 from './components/Section1/section1'
import Section2 from './components/section2/section2'


const App = () => {

const users=[
  {
    img:'https://images.pexels.com/photos/36713413/pexels-photo-36713413.jpeg?cs=srgb&dl=pexels-silverkblack-36713413.jpg&fm=jpg'
  },
  {
    img:'https://img.magnific.com/free-photo/close-up-smiley-woman-working-laptop_23-2149300651.jpg?semt=ais_test_b&w=740&q=80'
  },
  {
    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmFmezRmZ5JiRHV-te-z7o9GQ5LGpbzcL5XK8xFMvLAa3IC_BK7LKx2kI&s=10'
  },
  {
    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbVPbSMoIrPzz9rgpn_n3lOndtMGknnSqVHozi4_asEg&s=10'
  },
  {
    img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN-ZLdingG8x8f_dLM-0sjOepKq45iZLKKE8UDC42ulQ&s=10'
  }
]

  return (
    <div >
     <Section1 users={users}/>
     <Section2/>
    </div>
  )
}

export default App
