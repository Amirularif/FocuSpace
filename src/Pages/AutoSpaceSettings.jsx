import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DurationPicker, { DEFAULT_MINUTES } from '../Components/DurationPicker';
import { useSession } from '../context/SessionContext';
import { useTheme } from '../context/ThemeContext';
import { layerImages } from '../Components/Backdrop';
import '../css/Settings.css';

const AutoSpaceSettings = () => {
  const [isTimeStep, setIsTimeStep] = useState(false);
  const [duration, setDuration] = useState(DEFAULT_MINUTES);
  const { themes, themeId, setThemeId } = useTheme();
  const { startSession } = useSession();
  const navigate = useNavigate();

  const goBack = () => {
    if (isTimeStep) {
      setIsTimeStep(false);
    } else {
      navigate('/choose-space');
    }
  };

  const goNext = () => {
    if (isTimeStep) {
      startSession(duration);
      navigate('/auto-space-page');
    } else {
      setIsTimeStep(true);
    }
  };

  return (
    <div className="card-page settings-page">
      <div className="card">
        <button className="back-button" aria-label="Back" onClick={goBack}>←</button>
        <h1>FocuSpace</h1>
        {isTimeStep ? (
          <>
            <h2>How long are you planning to work?</h2>
            <DurationPicker value={duration} onChange={setDuration} />
            <p className="tip">Tips: It's about utilizing the time, 30 minutes of focus work is better than 1 hour of non focus work</p>
          </>
        ) : (
          <>
            <h2>What kind of environment do you prefer?</h2>
            <div className="environments" role="group" aria-label="Environments">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  className="environment"
                  aria-pressed={theme.id === themeId}
                  onClick={() => setThemeId(theme.id)}
                >
                  <span
                    className="environment-image"
                    style={{ backgroundImage: layerImages(theme.thumb, theme.placeholder, theme.gradient) }}
                  />
                  {theme.name}
                </button>
              ))}
            </div>
            <p className="tip">Tips: You can change this anytime with the theme button</p>
          </>
        )}
        <button className="btn next-button" onClick={goNext}>{isTimeStep ? 'Done' : 'Next'} &nbsp;→</button>
      </div>
    </div>
  );
};

export default AutoSpaceSettings;
