import React from 'react'
import NavContainer from '../components/navComponents/NavContainer'
import {Outlet} from "react-router-dom"
import Footer from '../components/navComponents/Footer'


const Layout = () => {
  return (
    <div>
      <NavContainer/>
      <Outlet/>
      <Footer/>
      
    </div>
  )
}

export default Layout
