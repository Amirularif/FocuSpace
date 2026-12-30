import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DurationPicker, { DEFAULT_MINUTES } from '../Components/DurationPicker';
import { useSession } from '../context/SessionContext';
import '../css/Settings.css';

const ManualSpaceSettings = () => {
  const [duration, setDuration] = useState(DEFAULT_MINUTES);
  const { startSession } = useSession();
  const navigate = useNavigate();

  const handleSubmit = () => {
    startSession(duration);
    navigate('/manual-space-page');
  };

  return (
    <div className="card-page settings-page">
      <div className="card">
        <button className="back-button" aria-label="Back" onClick={() => navigate('/choose-space')}>←</button>
        <h1>FocuSpace</h1>
        <h2>How long are you planning to work?</h2>
        <DurationPicker value={duration} onChange={setDuration} />
        <p className="tip">Tips: It's about utilizing the time, 30 minutes of focus work is better than 1 hour of non focus work</p>
        <button className="btn next-button" onClick={handleSubmit}>Done &nbsp;→</button>
      </div>
    </div>
  );
};

export default ManualSpaceSettings;
