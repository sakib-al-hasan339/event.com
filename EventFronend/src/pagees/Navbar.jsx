import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div className='pt-3'>
        <div className='container mx-auto  rounded-2xl text-white'>
        <div className=" navbar bg-[#155dfc] shadow-sm rounded-md">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><Link to={'/'}>Home</Link></li>
        <li><Link to={'events'}>Events</Link></li>
        <li><Link to={'about'}>About</Link></li>

      </ul>
    </div>
    <Link  to={'/'} className="text-2xl font-bold ml-3">Events</Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 text-base">
        <li>
            <NavLink to={'/'}    className={({ isActive, isPending }) => isPending ? "font-bold " : isActive ? "text-white font-bold " : " font-bold"}>Home</NavLink>
        </li>
        <li>
            <NavLink to={'events'}   className={({ isActive, isPending }) => isPending ? "font-bold " : isActive ? "text-white font-bold " : " font-bold"}>Events</NavLink>

        </li>

        <li>
            <NavLink to={'about'}   className={({ isActive, isPending }) => isPending ? "font-bold " : isActive ? "text-white font-bold " : " font-bold"}>About</NavLink>

        </li>


    </ul>
  </div>
  <div className="navbar-end">
    <Link to={'login'} className='btn'>Login</Link>
  </div>
</div>
    </div>
    </div>
  )
}

export default Navbar