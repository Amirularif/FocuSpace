import React from 'react';
import '../css/DurationPicker.css';

const MIN_MINUTES = 5;
const MAX_MINUTES = 8 * 60;
export const DEFAULT_MINUTES = 30;

const Stepper = ({ label, value, step, total, onChange }) => (
  <div className="stepper">
    <button
      type="button"
      aria-label={`Less ${label}`}
      disabled={total - step < MIN_MINUTES}
      onClick={() => onChange(total - step)}
    >
      −
    </button>
    <div className="stepper-value">
      <strong>{String(value).padStart(2, '0')}</strong>
      <span>{label}</span>
    </div>
    <button
      type="button"
      aria-label={`More ${label}`}
      disabled={total + step > MAX_MINUTES}
      onClick={() => onChange(total + step)}
    >
      +
    </button>
  </div>
);

// value: number of minutes for a timer, or null for solo (no timer)
const DurationPicker = ({ value, onChange }) => {
  const isSolo = value === null;

  return (
    <div className="duration-picker">
      <div className="segmented" role="group" aria-label="Session type">
        <button
          type="button"
          aria-pressed={!isSolo}
          onClick={() => isSolo && onChange(DEFAULT_MINUTES)}
        >
          Timer
        </button>
        <button type="button" aria-pressed={isSolo} onClick={() => onChange(null)}>
          Solo
        </button>
      </div>

      {isSolo ? (
        <p className="solo-note">No timer. We'll just show the current time.</p>
      ) : (
        <div className="steppers">
          <Stepper label="hours" value={Math.floor(value / 60)} step={60} total={value} onChange={onChange} />
          <Stepper label="minutes" value={value % 60} step={5} total={value} onChange={onChange} />
        </div>
      )}
    </div>
  );
};

export default DurationPicker;
