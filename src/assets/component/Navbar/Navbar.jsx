import React from 'react'
import './Navbar.css'

export const Navbar = () => {
  return (
    <header className="navbar">

      <div >
        <img src='public\logo-image.png'   className="logo" />
      </div>

      <nav>
        <ul className="nav-links">
          <li>About</li>
          <li>Division</li>
          <li>Team</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}
