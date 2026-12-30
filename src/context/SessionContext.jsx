import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

// A session is one of (times in milliseconds):
// { mode: 'solo' } shows the current time
// { mode: 'timer', duration, endsAt, remaining } counts down; endsAt is null while paused
// { mode: 'summary', worked, planned } is shown once a timer ends; worked excludes pauses
// It is shared so it survives switching between Auto and Manual Space, and a page refresh.
const STORAGE_KEY = 'focuspace-session';
const SOLO = { mode: 'solo' };
const MINUTE = 60 * 1000;
const SessionContext = createContext(null);

const readSession = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    const isValid = saved && (saved.mode === 'timer' ? saved.duration > 0 : saved.mode === 'summary' && saved.planned > 0);
    return isValid ? saved : SOLO;
  } catch {
    return SOLO;
  }
};

const newTimer = (duration) => ({
  mode: 'timer',
  duration,
  endsAt: Date.now() + duration,
  remaining: duration,
});

export const getRemaining = (session) =>
  session.endsAt === null
    ? session.remaining
    : Math.min(session.duration, Math.max(0, session.endsAt - Date.now()));

export const SessionProvider = ({ children }) => {
  const [session, setSession] = useState(readSession);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Storage can be blocked; the timer still works until a refresh
    }
  }, [session]);

  const endTimer = useCallback(() => {
    setSession((s) => (s.mode === 'timer'
      ? { mode: 'summary', worked: s.duration - getRemaining(s), planned: s.duration }
      : s));
  }, []);

  const value = {
    session,
    // minutes: a number starts a timer, null means solo
    startSession: (minutes) => setSession(minutes ? newTimer(minutes * MINUTE) : SOLO),
    pauseTimer: () => setSession((s) => ({ ...s, remaining: getRemaining(s), endsAt: null })),
    resumeTimer: () => setSession((s) => ({ ...s, endsAt: Date.now() + s.remaining })),
    restartTimer: () => setSession((s) => newTimer(s.duration)),
    endTimer,
  };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

export const useSession = () => useContext(SessionContext);
