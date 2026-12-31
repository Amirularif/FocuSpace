import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../css/Header.css';

const Header = () => (
  <header className="header">
    <Link className="logo" to="/">
      <img src={`${process.env.PUBLIC_URL}/favicon.svg`} alt="" />
      FocuSpace
    </Link>
    <nav className="segmented space-toggle" aria-label="Choose a space">
      <NavLink to="/auto-space-page">Auto<span> Space</span></NavLink>
      <NavLink to="/manual-space-page">Manual<span> Space</span></NavLink>
    </nav>
    <button className="btn donate-button">Donation</button>
  </header>
);

export default Header;
