import React, { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPause, faPlay } from '@fortawesome/free-solid-svg-icons';
import Cat from './Cat';
import DurationPicker, { DEFAULT_MINUTES } from './DurationPicker';
import SessionSummary from './SessionSummary';
import { getRemaining, useSession } from '../context/SessionContext';

const pad = (number) => String(number).padStart(2, '0');

const playChime = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523.25, 659.25, 783.99].forEach((frequency, i) => {
      const start = ctx.currentTime + i * 0.25;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.2, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 1);
      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start(start);
      oscillator.stop(start + 1);
    });
    setTimeout(() => ctx.close(), 2500);
  } catch {
    // No audio available; the summary still shows
  }
};

// Each digit has a fixed width so the clock doesn't shift every second
const Digits = ({ parts }) => (
  <div className="time-display" role="timer">
    {parts.map((part, i) => (
      <React.Fragment key={parts.length - i}>
        {i > 0 && <span className="colon">:</span>}
        <span className={i === parts.length - 1 ? 'segment seconds' : 'segment'}>
          {part.split('').map((digit, j) => <span className="digit" key={j}>{digit}</span>)}
        </span>
      </React.Fragment>
    ))}
  </div>
);

const FocusClock = () => {
  const { session, startSession, pauseTimer, resumeTimer, restartTimer, endTimer } = useSession();
  const [, tick] = useState(0);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(DEFAULT_MINUTES);

  useEffect(() => {
    const id = setInterval(() => tick((n) => n + 1), 250);
    return () => clearInterval(id);
  }, []);

  const isTimer = session.mode === 'timer';
  const isSummary = session.mode === 'summary';
  const isPaused = isTimer && session.endsAt === null;
  const seconds = isTimer ? Math.ceil(getRemaining(session) / 1000) : null;
  const isDone = seconds === 0;

  // The cat sleeps while there is no timer, and waves once a session is over
  let catSeconds = Infinity;
  if (isTimer) catSeconds = seconds;
  if (isSummary) catSeconds = 0;
  const cat = <Cat secondsLeft={catSeconds} />;

  let parts;
  if (isTimer) {
    const hours = Math.floor(seconds / 3600);
    parts = [pad(Math.floor((seconds % 3600) / 60)), pad(seconds % 60)];
    if (hours > 0) parts.unshift(pad(hours));
  } else {
    const now = new Date();
    parts = [pad(now.getHours()), pad(now.getMinutes()), pad(now.getSeconds())];
  }

  // When time runs out, move to the summary. Chime only if the page was open at the time.
  const wasRunning = useRef(false);
  useEffect(() => {
    if (isDone) {
      if (wasRunning.current) playChime();
      endTimer();
    }
    wasRunning.current = isTimer && !isDone;
  }, [isDone, isTimer, endTimer]);

  // Show the countdown in the browser tab
  let tabTitle = 'FocuSpace';
  if (isTimer) tabTitle = `${parts.join(':')} · FocuSpace`;
  if (isSummary && session.worked >= session.planned) tabTitle = "Time's up · FocuSpace";
  useEffect(() => {
    document.title = tabTitle;
    return () => {
      document.title = 'FocuSpace';
    };
  }, [tabTitle]);

  const openPicker = () => {
    setDraft(isSummary ? session.planned / 60000 : DEFAULT_MINUTES);
    setEditing(true);
  };

  if (editing) {
    return (
      <>
        {cat}
        <div className="focus-clock">
          <h2 className="clock-label">How long are you planning to work?</h2>
          <DurationPicker value={draft} onChange={setDraft} />
          <div className="clock-actions">
            <button className="btn-quiet" onClick={() => setEditing(false)}>Cancel</button>
            <button
              className="btn"
              onClick={() => {
                startSession(draft);
                setEditing(false);
              }}
            >
              {draft === null ? 'Show clock' : 'Start timer'}
            </button>
          </div>
        </div>
      </>
    );
  }

  if (isSummary) {
    return (
      <>
        {cat}
        <SessionSummary
          worked={session.worked}
          planned={session.planned}
          onNewSession={openPicker}
          onShowClock={() => startSession(null)}
        />
      </>
    );
  }

  let label = "Currently it's";
  if (isTimer) label = isPaused ? 'Paused' : 'Time left';

  return (
    <>
      {cat}
      <div className="focus-clock">
        <h2 className="clock-label" aria-live="polite">{label}</h2>
        <Digits parts={parts} />
        <div className="clock-actions">
          {isTimer ? (
            <>
              <button className="btn" onClick={isPaused ? resumeTimer : pauseTimer}>
                <FontAwesomeIcon icon={isPaused ? faPlay : faPause} />
                {isPaused ? 'Resume' : 'Pause'}
              </button>
              <button className="btn-quiet" onClick={restartTimer}>Restart</button>
              <button className="btn-quiet" onClick={endTimer}>End early</button>
            </>
          ) : (
            <button className="btn-quiet" onClick={openPicker}>Set a timer</button>
          )}
        </div>
        {isTimer && (
          <div className="time-progress" aria-hidden="true">
            <span style={{ width: `${(1 - getRemaining(session) / session.duration) * 100}%` }} />
          </div>
        )}
      </div>
    </>
  );
};

export default FocusClock;
