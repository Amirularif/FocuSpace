import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/ChooseSpace.css';

const ChooseSpace = () => {
  const navigate = useNavigate();

  return (
    <div className="card-page choose-space">
      <div className="card">
        <button className="back-button" aria-label="Back" onClick={() => navigate('/')}>←</button>
        <h1>FocuSpace</h1>
        <p>let our AI create the perfect space for you</p>
        <button className="btn" onClick={() => navigate('/auto-space-settings')}>Auto Space</button>
        <p>or</p>
        <button className="btn" onClick={() => navigate('/manual-space-settings')}>Manual Space</button>
      </div>
    </div>
  );
};

export default ChooseSpace;
