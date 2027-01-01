import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/MainPage.css';

const MainPage = () => {
  const navigate = useNavigate();

  // Hidden until accounts are ready
  // const handleSignUpClick = () => {
  // };

  return (
    <div className="card-page main-page">
      {/* <button className="btn signup-button" onClick={handleSignUpClick}>Sign Up</button> */}
      <div className="card">
        <p className="welcome">Welcome to</p>
        <h1>FocuSpace</h1>
        <p className="tagline">A space for you to focus</p>
        <button className="btn" onClick={() => navigate('/choose-space')}>Get Started &nbsp;→</button>
      </div>
    </div>
  );
};

export default MainPage;
