import React from 'react'
import { link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
      <nav>
<link  to='/'>
      
        <li>Home</li>
        </link>
        <link to='/signUp'>
        <li>signUp</li>
        </link>
        <link to='/login'>
        <li>login</li>
        </link>
        <li>About</li>
        <link  to='/about'>
        </link>
        <li>Contact</li>
        </nav>
    </div>
  )
}

export default NavBar