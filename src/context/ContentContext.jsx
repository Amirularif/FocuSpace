import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { fetchContent, readCachedContent } from '../lib/fetchContent';
import localContent from '../Data/localContent';

// Quotes, sounds and themes. They come from Supabase, or from the local copies
// if Supabase isn't set up or can't be reached.
const ContentContext = createContext(null);

// On a first visit, show placeholders while waiting so images aren't downloaded twice
const waitingContent = {
  ...localContent,
  themes: localContent.themes.map((theme) => ({ ...theme, image: null, thumb: null })),
};

export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(() => (supabase ? readCachedContent() || waitingContent : localContent));

  useEffect(() => {
    if (!supabase) return undefined;
    let isCurrent = true;
    fetchContent()
      .catch((error) => {
        console.warn('Using local content.', error.message);
        return localContent;
      })
      .then((result) => {
        if (isCurrent) setContent(result);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
};

export const useContent = () => useContext(ContentContext);
