import { render, screen, fireEvent, act } from '@testing-library/react';
import { Howl } from 'howler';
import MediaPlayer from './MediaPlayer';

jest.mock('howler', () => ({ Howl: jest.fn() }));

let sound;
let options;
const originalFetch = global.fetch;
beforeEach(() => {
  sound = { play: jest.fn(), pause: jest.fn(), volume: jest.fn(), seek: jest.fn(), unload: jest.fn() };
  Howl.mockImplementation((howlOptions) => {
    options = howlOptions;
    return sound;
  });
  global.fetch = jest.fn(() => Promise.resolve({ arrayBuffer: () => Promise.resolve() }));
});

afterEach(() => {
  global.fetch = originalFetch;
});

const finishLoading = () => act(() => options.onload());

test('downloads ahead, but decodes only when played, and loops', () => {
  render(<MediaPlayer title="Rain" src="rain.mp3" />);
  expect(global.fetch).toHaveBeenCalledWith('rain.mp3', expect.anything());
  expect(Howl).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole('button'));
  expect(Howl).toHaveBeenCalledWith(expect.objectContaining({ src: ['rain.mp3'], loop: true }));
  expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  expect(sound.play).not.toHaveBeenCalled();
  finishLoading();
  expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'false');
  expect(sound.play).toHaveBeenCalledTimes(1);

  fireEvent.click(screen.getByRole('button'));
  expect(sound.pause).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole('button'));
  expect(Howl).toHaveBeenCalledTimes(1);
});

test('stays silent if paused while loading', () => {
  render(<MediaPlayer title="Rain" src="rain.mp3" />);
  fireEvent.click(screen.getByRole('button'));
  fireEvent.click(screen.getByRole('button'));
  finishLoading();
  expect(sound.play).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button'));
  expect(sound.play).toHaveBeenCalledTimes(1);
});

test('skips a quiet opening', () => {
  render(<MediaPlayer title="Birds" src="birds.mp3" startAt={6.4} />);
  fireEvent.click(screen.getByRole('button'));
  finishLoading();
  expect(sound.seek).toHaveBeenCalledWith(6.4);
});

test('goes back to play if the sound fails to load, and can be retried', () => {
  render(<MediaPlayer title="Rain" src="rain.mp3" />);
  fireEvent.click(screen.getByRole('button'));
  act(() => options.onloaderror());
  fireEvent.click(screen.getByRole('button', { name: 'Play Rain' }));
  expect(Howl).toHaveBeenCalledTimes(2);
});

test('stops the sound when the page is left', () => {
  const { unmount } = render(<MediaPlayer title="Rain" src="rain.mp3" />);
  fireEvent.click(screen.getByRole('button'));
  unmount();
  expect(sound.unload).toHaveBeenCalledTimes(1);
});
