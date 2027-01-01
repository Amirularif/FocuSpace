import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import ThemePicker from './ThemePicker';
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
    <div className="header-actions">
      <ThemePicker />
      {/* <button className="donate-button">Donation</button> */}
    </div>
  </header>
);

export default Header;
