import React from 'react';
import SpaceLayout from '../Components/SpaceLayout';
import MediaPlayer from '../Components/MediaPlayer.jsx';
import autoSpaceMusic from '../Audios/AutoSpaceMusic.mp3';
import '../css/AutoSpacePage.css';

const AutoSpacePage = () => (
  <SpaceLayout title="Auto Space">
    <section className="auto-player" aria-label="Music">
      <MediaPlayer title="FocuSpace Music" src={autoSpaceMusic} />
      <p className="tip">Tips: Adjust the sound as you like ◡̈</p>
    </section>
  </SpaceLayout>
);

export default AutoSpacePage;
