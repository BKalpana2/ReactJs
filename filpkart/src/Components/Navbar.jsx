import React from 'react'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <div>
      <nav className='nav'>
        <div className='logo'>
        <h2>Doctors App</h2>
        </div>
        <div className='Links'>
                <Link to="/">
                <button className='btns'>Home</button>
                </Link>
                <Link to="/adddoctor">
                <button className='btns'>Add Doctor</button>
                </Link>
        </div>
      </nav>
    </div>
  )
}

export default Navbar;