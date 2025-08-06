import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Mio from './Mio'
import Kasmetika from './Kasmetika'
import Natijalar from './Natijalar'
import Savat from './Savat'
import 'flowbite';
import Footer from './Footer'
export const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Mio />} />
        <Route path='/kasmetika' element={<Kasmetika />} />
        <Route path='/natijalar' element={<Natijalar />} />
        <Route path='/savat' element={<Savat />} />
      </Routes>
      <Footer/>
    </div>
  )
}
