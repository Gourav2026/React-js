import React from 'react'
import { Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import About from './pages/About'
import Navbar from './component/Navbar'
import Product from './pages/Product'
import NotFound from './pages/NotFound'
import Men from './pages/Men'
import Women from './pages/Women'
import Navbar2 from './component/Navbar2'

const App = () => {
  return (
    <div>
      

   <Navbar/>
   <Navbar2/>
     
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
         <Route path='/product' element={<Product/>} />
         <Route path='/product/men' element={<Men/>}/>
         <Route path='/product/women' element={<Women/>}/>
         <Route path='*' element={<NotFound/>}/>

      </Routes>

    




    </div>
  )
}

export default App
