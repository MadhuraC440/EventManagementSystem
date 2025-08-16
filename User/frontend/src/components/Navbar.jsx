import React, { useState, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { GiHamburgerMenu } from 'react-icons/gi';
import AuthContext from '../context/AuthContext'; 
import '../assets/css/Navbar.css';

const Navbar = () => {
  const [show, setShow] = useState(false);
  const { user } = useContext(AuthContext); 

  return (
    <>
      <nav>
        <div className="logo">WISHER's</div>
        <div className={show ? "navLinks showmenu" : "navLinks"}>
          <div className="links">
            <NavLink to='/' className={({ isActive }) => isActive ? "active-link nav-item" : "nav-item"}>Home</NavLink>
            <NavLink to='/services' className={({ isActive }) => isActive ? "active-link nav-item" : "nav-item"}>Services</NavLink>
            <NavLink to='/about' className={({ isActive }) => isActive ? "active-link nav-item" : "nav-item"}>About</NavLink>
            <NavLink to='/contact' className={({ isActive }) => isActive ? "active-link nav-item" : "nav-item"}>Contact</NavLink>

            {/* Conditional rendering for login/logout */}
            {user ? (
              <NavLink to='/dashboard' className="nav-item">{user.username}</NavLink>
            ) : (
              <NavLink to='/login' className="nav-item">Login</NavLink>
            )}
            
            {!user && <NavLink to='/register' className="nav-item">Register</NavLink>}
          </div>
        </div>
        <div className="hamburger" onClick={() => setShow(!show)}>
          <GiHamburgerMenu />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
