import React from 'react'
import { NavLink } from 'react-router'
import "../index.css"
const Header=()=>{
 return (
    <nav className='navbar'>
        <ul className='nav-list'>
            <li>
                <NavLink className='nav-link' to='/home'>Home</NavLink>
            </li>
            <li>
                <NavLink className='nav-link' to='/about-us'>About us</NavLink>
            </li>
            <li>
                <NavLink className='nav-link' to='/contact-us'>contact-us</NavLink>
            </li>
            <li>
                <NavLink className='nav-link' to='/services'>services</NavLink>
            </li>
            <li>
                <NavLink className='nav-link' to='/Users/{param.id}'>Users</NavLink>
            </li>
            <li>
                <NavLink className="nav-link" to="/login">Login</NavLink>
            </li>
        </ul>
    </nav>
    
)
}

export default Header
