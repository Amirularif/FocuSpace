// Used when Supabase isn't set up or can't be reached (free projects pause when unused).
import quotes from './quotes.json';
import autoSpaceMusic from '../Audios/AutoSpaceMusic.mp3';
import waterfall from '../Audios/waterfall.mp3';
import birds from '../Audios/birds.mp3';
import rain from '../Audios/rain.mp3';
import fire from '../Audios/fire.mp3';
import crickets from '../Audios/crickets.mp3';
import cafe from '../Audios/cafe.mp3';

// Images are public/backgrounds/<file>.webp and <file>-thumb.webp (made with: npm run images -- <file>)
const theme = (id, name, file, gradient) => ({
  id,
  name,
  gradient,
  image: `${process.env.PUBLIC_URL}/backgrounds/${file}.webp`,
  thumb: `${process.env.PUBLIC_URL}/backgrounds/${file}-thumb.webp`,
  // Tiny local image shown while the full one downloads
  placeholder: `${process.env.PUBLIC_URL}/backgrounds/${file}-thumb.webp`,
});

const localContent = {
  quotes,
  // startAt (seconds) skips the near-silent opening of a recording
  sounds: {
    auto: [{ title: 'FocuSpace Music', src: autoSpaceMusic }],
    manual: [
      { title: 'Waterfall', src: waterfall },
      { title: 'Birds', src: birds, startAt: 6.4 },
      { title: 'October Rain', src: rain },
      { title: 'Fire place', src: fire },
      { title: 'Crickets', src: crickets },
      { title: 'Paris cafe', src: cafe },
    ],
  },
  themes: [
    theme('cafe', 'Lo-fi Cafe', 'lofi-cafe', 'linear-gradient(160deg, #1a1440, #5b2a5e 60%, #0b2a4a)'),
    theme('desert', 'Desert', 'desert', 'linear-gradient(180deg, #f0a35e, #c8643b 55%, #5e2a1c)'),
    theme('azure', 'Azure', 'azure', 'linear-gradient(180deg, #1378dc, #8fd0f7 52%, #1c7fd0)'),
    theme('forest', 'Forest', 'forest', 'linear-gradient(180deg, #7fa98a, #2f5d43 50%, #10261b)'),
  ],
};

export default localContent;
