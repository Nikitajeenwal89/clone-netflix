import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search from '../../assets/search.png'
import bell from'../../assets/bell.png'
import profile from'../../assets/profile.png'
import caret from'../../assets/caret.webp'
import { logout } from '../../Firebase'


const Navbar = () => {
  const navRef = useRef();
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      if(window.scrollY >= 80){
        navRef.current.classList.add('nav-dark')
      }else{
        navRef.current.classList.remove('nav-dark')
      }
  })
  },[])
  return (
    <div ref={navRef} className='Navbar'>
    <div className='navbar-left'>
      <img src={logo} alt="" className='logo' />
      <ul>
        <li>Home</li>
        <li>TV Shows</li>
        <li>Movie</li>
        <li> New & Popular</li>
        <li>My List</li>
        <li>Browse By Languages</li>
      </ul>
    </div>
    <div className='navbar-right'>
      <img src={search} alt=""className='icon' />
      <p>Chidren</p>
      <img src={bell} alt="" className='icon' />
      <div className='navbar-Profile'>
        <img src={profile} alt=""  className=' profile'/>
        <img src={caret} alt="" className='profile'/>
        <div className='dropdown'>
          <p onClick={()=>{logout()}}> Sign Out of Netflix</p>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Navbar 