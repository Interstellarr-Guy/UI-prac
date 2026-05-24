import React from 'react'
import Header from './Header'
import Outlet from './Outlet'
import Footer from './Footer'

const One = () => {
  return (
    <div className="min-h-screen  flex flex-col">
  <Header />
  
    <Outlet /> 
  
  <Footer />
</div>
  )
}

export default One