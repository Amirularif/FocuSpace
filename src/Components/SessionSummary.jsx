import React from 'react';
import '../css/SessionSummary.css';

const formatTime = (ms) => {
  const seconds = Math.floor(ms / 1000);
  if (seconds < 60) return `${seconds} sec`;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return [hours && `${hours} hr`, minutes && `${minutes} min`].filter(Boolean).join(' ');
};

const SessionSummary = ({ worked, planned, onNewSession, onShowClock }) => {
  const isComplete = worked >= planned;
  const percent = Math.floor((worked / planned) * 100);

  return (
    <div className="session-summary">
      <h2 className="clock-label" role="status">
        {isComplete ? "Time's up, nice work!" : 'Session ended early. Every bit counts!'}
      </h2>
      <p className="summary-time">{formatTime(worked)}</p>
      <p className="summary-caption">of focused work</p>
      <div className="summary-bar" aria-hidden="true">
        <span style={{ width: `${percent}%` }} />
      </div>
      <p className="summary-goal">{percent}% of your {formatTime(planned)} goal</p>
      <div className="clock-actions">
        <button className="btn-quiet" onClick={onShowClock}>Show clock</button>
        <button className="btn" onClick={onNewSession}>New session</button>
      </div>
    </div>
  );
};

export default SessionSummary;
