import { render, screen, fireEvent } from '@testing-library/react';
import { Howl } from 'howler';
import MediaPlayer from './MediaPlayer';

jest.mock('howler', () => ({ Howl: jest.fn() }));

let sound;
beforeEach(() => {
  sound = { play: jest.fn(), pause: jest.fn(), volume: jest.fn(), unload: jest.fn() };
  Howl.mockImplementation(() => sound);
});

test('loads audio only when played, and loops it', () => {
  render(<MediaPlayer title="Rain" src="rain.mp3" />);
  expect(Howl).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole('button'));
  expect(Howl).toHaveBeenCalledWith(expect.objectContaining({ src: ['rain.mp3'], loop: true }));
  expect(sound.play).toHaveBeenCalledTimes(1);

  fireEvent.click(screen.getByRole('button'));
  expect(sound.pause).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole('button'));
  expect(Howl).toHaveBeenCalledTimes(1);
});

test('stops the sound when the page is left', () => {
  const { unmount } = render(<MediaPlayer title="Rain" src="rain.mp3" />);
  fireEvent.click(screen.getByRole('button'));
  unmount();
  expect(sound.unload).toHaveBeenCalledTimes(1);
});
