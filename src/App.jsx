import React from 'react'
import Counter from './components/Counter'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Cart from './components/Cart'
import { Routes } from 'react-router'
import { Route } from 'react-router'
const App = () => {
  
  return (
    <div>
      <div className='bg-slate-900'>
        <Navbar/>
      </div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
      </Routes>
    </div>
  )
}

export default App
