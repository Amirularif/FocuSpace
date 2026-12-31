import { supabase } from './supabase';
import localContent from '../Data/localContent';

const BUCKET = 'media';
const TIMEOUT = 6000;
const CACHE_KEY = 'focuspace-content';

const fileUrl = (path) => supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;

const readTable = async (table, columns) => {
  const { data, error } = await supabase.from(table).select(columns).order('sort_order');
  if (error) throw new Error(`Could not read ${table}: ${error.message}`);
  if (data.length === 0) throw new Error(`The ${table} table is empty`);
  return data;
};

const buildContent = ({ quotes, sounds, themes }) => {
  const soundsFor = (space) => sounds
    .filter((sound) => sound.space === space)
    .map((sound) => {
      const known = localContent.sounds[space].find((item) => item.title === sound.title);
      return { title: sound.title, src: fileUrl(sound.file_path), startAt: known?.startAt };
    });

  return {
    quotes: quotes.map((quote) => quote.text),
    sounds: { auto: soundsFor('auto'), manual: soundsFor('manual') },
    // Each theme also needs colors in theme.css, so skip any this version doesn't know
    themes: themes.flatMap((row) => {
      const known = localContent.themes.find((theme) => theme.id === row.id);
      return known
        ? [{ ...known, name: row.name, image: fileUrl(row.image_path), thumb: fileUrl(row.thumb_path) }]
        : [];
    }),
  };
};

const loadAll = async () => {
  const [quotes, sounds, themes] = await Promise.all([
    readTable('quotes', 'text'),
    readTable('sounds', 'title, space, file_path'),
    readTable('themes', 'id, name, image_path, thumb_path'),
  ]);
  const rows = { quotes, sounds, themes };
  const content = buildContent(rows);
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(rows));
  } catch {
    // Storage can be blocked; the next visit just waits for Supabase again
  }
  return content;
};

// What Supabase answered last time, so returning visitors don't wait for it.
// fetchContent still runs and brings in any changes.
export const readCachedContent = () => {
  try {
    const rows = JSON.parse(localStorage.getItem(CACHE_KEY));
    return rows ? buildContent(rows) : null;
  } catch {
    return null;
  }
};

export const fetchContent = () => {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error('Supabase took too long to answer')), TIMEOUT);
  });
  return Promise.race([loadAll(), timeout]).finally(() => clearTimeout(timeoutId));
};
