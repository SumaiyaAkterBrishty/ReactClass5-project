
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Rootlayout from './Components/Layout/Rootlayout'
import Home from './Components/Pages/Home'
import About from './Components/Pages/About'
import Product from './Components/Pages/Product'

function App() {


  return (
   <>
   <Routes>
    <Route path='/' element={<Rootlayout/>} >
    <Route index element={<Home />} />
    <Route path='/about' element={<About/>} />
    <Route path='/product' element={<Product/>} />

    </Route>
   </Routes>
   </>
  )
}

export default App
