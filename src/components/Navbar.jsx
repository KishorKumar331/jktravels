import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="logo">
          <img src="https://plans.infinitepackages.com/jk/supportimgcollection/logohs.png" alt="hs Travels Logo" style={{ height: '70px', width: 'auto' }} />
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><a href="#destinations">Destinations</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="btn-primary nav-cta">Plan Your Honeymoon</button>
      </div>
    </nav>
  );
};

export default Navbar;
