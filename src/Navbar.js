// src/components/Navbar.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css'; // Optional for styling

const Navbar = () => {

  const navigate = useNavigate();

  const handleClick = () => {
    console.log("Button clicked!");
    navigate('/another-page');
  };

  return (
    <nav className="navbar">
         <div className="top-line"></div>
      <div className="navbar-brand">Rescue Tails Shelter</div>
      <ul className="navbar-menu">
        <li className="navbar-item"><a href="/">Home</a></li>
        <li className="navbar-item"><a href="/about">About</a></li>
        <li className="navbar-item"><a href="/whatwedo">What We do</a></li>
        <li className="navbar-item"><a href="/adoptapet">Adopt a pet</a></li>
        <li className="navbar-item"><a href="/help">Help</a></li>
        <li className="navbar-item"><a href="/contact">Contact</a></li>
        <button onClick={handleClick} className="button">Donate</button>
      </ul>
    </nav>
  );
};

export default Navbar;
