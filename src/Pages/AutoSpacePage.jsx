import React from 'react';
import SpaceLayout from '../Components/SpaceLayout';
import MediaPlayer from '../Components/MediaPlayer.jsx';
import { useContent } from '../context/ContentContext';
import '../css/AutoSpacePage.css';

const AutoSpacePage = () => {
  const { sounds } = useContent();

  return (
    <SpaceLayout title="Auto Space">
      <section className="auto-player" aria-label="Music">
        {sounds.auto.map((sound) => (
          <MediaPlayer key={sound.title} title={sound.title} src={sound.src} startAt={sound.startAt} />
        ))}
        <p className="tip">Tips: Adjust the sound as you like ◡̈</p>
      </section>
    </SpaceLayout>
  );
};

export default AutoSpacePage;
