import React from 'react'
import Nav from './Nav'

const Header = () => {
  return (
    <header id="header">
        <div className="inner header_inner">
            <h1 className='logo'>React Practice</h1>
            <Nav />
        </div>

       
    </header>
  )
}

export default Header
