import { render, screen, waitFor } from '@testing-library/react';
import { ContentProvider, useContent } from './ContentContext';
import { supabase } from '../lib/supabase';
import localContent from '../Data/localContent';

jest.mock('../lib/supabase', () => ({ supabase: { from: jest.fn(), storage: { from: jest.fn() } } }));

const TABLES = {
  quotes: [{ text: 'From the database' }],
  sounds: [
    { title: 'Lofi', space: 'auto', file_path: 'audio/lofi.mp3' },
    { title: 'Rain', space: 'manual', file_path: 'audio/rain.mp3' },
  ],
  themes: [
    { id: 'azure', name: 'Blue Sea', image_path: 'backgrounds/b.webp', thumb_path: 'backgrounds/t.webp' },
    { id: 'moon', name: 'No colors yet', image_path: 'x', thumb_path: 'x' },
  ],
};

let content;
const Probe = () => {
  content = useContent();
  return <p>{content.quotes[0]}</p>;
};

const setup = (answer) => {
  supabase.from.mockImplementation((table) => ({ select: () => ({ order: async () => answer(table) }) }));
  supabase.storage.from.mockImplementation((bucket) => ({
    getPublicUrl: (path) => ({ data: { publicUrl: `https://db.test/${bucket}/${path}` } }),
  }));
  render(<ContentProvider><Probe /></ContentProvider>);
};

beforeEach(() => localStorage.clear());

test('uses content from Supabase', async () => {
  setup((table) => ({ data: TABLES[table], error: null }));
  await screen.findByText('From the database');
  expect(content.sounds.manual).toEqual([{ title: 'Rain', src: 'https://db.test/media/audio/rain.mp3' }]);
  expect(content.sounds.auto).toHaveLength(1);
  expect(content.themes).toHaveLength(1);
  expect(content.themes[0]).toMatchObject({ id: 'azure', name: 'Blue Sea', image: 'https://db.test/media/backgrounds/b.webp' });
});

test('starts from the last answer, then picks up changes', async () => {
  localStorage.setItem('focuspace-content', JSON.stringify({ ...TABLES, quotes: [{ text: 'From last visit' }] }));
  setup((table) => ({ data: TABLES[table], error: null }));
  expect(screen.getByText('From last visit')).toBeInTheDocument();
  expect(content.themes[0].image).toBe('https://db.test/media/backgrounds/b.webp');
  await screen.findByText('From the database');
});

test.each([
  ['cannot be reached', () => ({ data: null, error: { message: 'offline' } })],
  ['is empty', () => ({ data: [], error: null })],
])('falls back to local content when Supabase %s', async (_, answer) => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  setup(answer);
  expect(content.themes[0].image).toBeNull();
  await waitFor(() => expect(content).toBe(localContent));
  warn.mockRestore();
});
