
import React from 'react'
import { Link } from 'react-router-dom'
import Container from '../Container'

const Home = () => {
  return (
    <>
      <h1 className='bg-emerald-600 text-white text-2xl h-[100px] text-center'>
        Home Page
      </h1>

      <Container>
        <div className="flex justify-center items-center gap-8 py-10">
          <Link to="/">Home</Link>
          <Link to="/product">Product</Link>
        </div>
      </Container>
    </>
  )
}

export default Home
