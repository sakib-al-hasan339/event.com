import React from 'react'
import Navbar from './pagees/Navbar'
import { Outlet } from 'react-router-dom'
import FooterPage from './pagees/FooterPage'

function App() {
  return (
    <div >
      <Navbar/>
      <Outlet/>
      <FooterPage/>
    </div>
  )
}

export default App