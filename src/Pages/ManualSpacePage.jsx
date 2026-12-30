import React from 'react';
import SpaceLayout from '../Components/SpaceLayout';
import MediaPlayer from '../Components/MediaPlayer.jsx';
import WaterfallSound from '../Audios/waterfall.mp3';
import BirdsSound from '../Audios/birds.mp3';
import RainSound from '../Audios/rain.mp3';
import FireSound from '../Audios/fire.mp3';
import CricketsSound from '../Audios/crickets.mp3';
import CafeSound from '../Audios/cafe.mp3';
import '../css/ManualSpacePage.css';

const SOUNDS = [
  { title: 'Waterfall', src: WaterfallSound },
  { title: 'Birds', src: BirdsSound },
  { title: 'October Rain', src: RainSound },
  { title: 'Fire place', src: FireSound },
  { title: 'Crickets', src: CricketsSound },
  { title: 'Paris cafe', src: CafeSound },
];

const ManualSpacePage = () => (
  <SpaceLayout title="Manual Space">
    <section className="sound-grid" aria-label="Sounds">
      {SOUNDS.map((sound) => (
        <MediaPlayer key={sound.title} title={sound.title} src={sound.src} />
      ))}
    </section>
  </SpaceLayout>
);

export default ManualSpacePage;
