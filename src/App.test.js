import { render, screen, fireEvent, act } from '@testing-library/react';
import App from './App';
import quotes from './Data/quotes.json';

const click = (name) => fireEvent.click(screen.getByRole('button', { name }));

const openAt = (path) => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

afterEach(() => {
  jest.useRealTimers();
});

test('shows the landing page', () => {
  openAt('/');
  expect(screen.getByRole('heading', { name: 'FocuSpace' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument();
});

const start15Minutes = () => {
  openAt('/manual-space-settings');
  for (let i = 0; i < 3; i += 1) click('Less minutes');
  click(/done/i);
};

test('timer counts down, pauses, survives switching space, and finishes with a summary', () => {
  jest.useFakeTimers();
  start15Minutes();
  expect(screen.getByRole('timer')).toHaveTextContent('15:00');

  act(() => { jest.advanceTimersByTime(60 * 1000); });
  expect(screen.getByRole('timer')).toHaveTextContent('14:00');

  click('Pause');
  act(() => { jest.advanceTimersByTime(60 * 1000); });
  expect(screen.getByRole('timer')).toHaveTextContent('14:00');
  click('Resume');

  fireEvent.click(screen.getByRole('link', { name: /auto space/i }));
  expect(screen.getByRole('heading', { name: 'Auto Space' })).toBeInTheDocument();
  expect(screen.getByRole('timer')).toHaveTextContent('14:00');

  act(() => { jest.advanceTimersByTime(14 * 60 * 1000); });
  expect(screen.getByText(/time's up/i)).toBeInTheDocument();
  expect(screen.getByText('15 min')).toBeInTheDocument();
  expect(screen.getByText('100% of your 15 min goal')).toBeInTheDocument();
});

test('ending early shows focused time without pauses', () => {
  jest.useFakeTimers();
  start15Minutes();
  act(() => { jest.advanceTimersByTime(6 * 60 * 1000); });
  click('Pause');
  act(() => { jest.advanceTimersByTime(5 * 60 * 1000); });
  click('End early');

  expect(screen.getByText('6 min')).toBeInTheDocument();
  expect(screen.getByText('40% of your 15 min goal')).toBeInTheDocument();
  expect(screen.queryByRole('timer')).not.toBeInTheDocument();

  click('New session');
  click('Start timer');
  expect(screen.getByRole('timer')).toHaveTextContent('15:00');
  click('End early');
  click('Show clock');
  expect(screen.getByText("Currently it's")).toBeInTheDocument();
});

test('auto space: environment sets the theme, and solo shows the current time', () => {
  jest.useFakeTimers().setSystemTime(new Date(2027, 0, 1, 9, 5, 7));
  openAt('/auto-space-settings');
  click('Desert');
  expect(document.documentElement.dataset.theme).toBe('desert');
  click(/next/i);
  click('Solo');
  click(/done/i);
  expect(screen.getByText("Currently it's")).toBeInTheDocument();
  expect(screen.getByRole('timer')).toHaveTextContent('09:05:07');
});

test('quotes roll with the keyboard, a click and on their own', () => {
  jest.useFakeTimers();
  openAt('/auto-space-page');
  const roller = screen.getByRole('button', { name: /^quote:/i });
  const expectQuote = (quote) => expect(roller.getAttribute('aria-label')).toContain(`Quote: ${quote}`);
  expectQuote(quotes[0]);
  fireEvent.click(roller);
  expectQuote(quotes[1]);
  fireEvent.keyDown(roller, { key: 'ArrowUp' });
  fireEvent.keyDown(roller, { key: 'ArrowUp' });
  expectQuote(quotes[quotes.length - 1]);
  act(() => { jest.advanceTimersByTime(30 * 1000); });
  expectQuote(quotes[0]);
});

test('the cat wakes up as the timer runs out', () => {
  jest.useFakeTimers();
  start15Minutes();
  const expectCat = (mood) => expect(screen.getByRole('button', { name: `Pet the cat (${mood})` })).toBeInTheDocument();
  expectCat('asleep');
  act(() => { jest.advanceTimersByTime((14 * 60 + 1) * 1000); });
  expectCat('waking up');
  act(() => { jest.advanceTimersByTime(45 * 1000); });
  expectCat('awake');
  act(() => { jest.advanceTimersByTime(15 * 1000); });
  expectCat('waving');
  click('Show clock');
  expectCat('asleep');
});

test('picker cannot go below 5 minutes or above 8 hours', () => {
  openAt('/manual-space-settings');
  for (let i = 0; i < 10; i += 1) click('Less minutes');
  expect(screen.getByRole('button', { name: 'Less minutes' })).toBeDisabled();
  expect(screen.getByText('05')).toBeInTheDocument();
  for (let i = 0; i < 10; i += 1) click('More hours');
  expect(screen.getByRole('button', { name: 'More hours' })).toBeDisabled();
  expect(screen.getByText('07')).toBeInTheDocument();
});

test('theme choice is applied and remembered', () => {
  const { unmount } = openAt('/');
  click('Theme');
  click('Forest');
  expect(document.documentElement.dataset.theme).toBe('forest');
  unmount();
  delete document.documentElement.dataset.theme;
  openAt('/');
  expect(document.documentElement.dataset.theme).toBe('forest');
});
