import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Products from './Data/Products'
import {BrowserRouter,Routes,Route} from 'react-router-dom'




function App() {
  

 return (
    
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path='/cart' element={<Cart />} />
    <Route path='/Products' element={<Products />} />
    <Route path='/Header' element={<Header />} />
    
    
  </Routes>
</BrowserRouter>






   

  
   
    
  )
}

export default App
