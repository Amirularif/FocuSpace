import React from 'react';
import SpaceLayout from '../Components/SpaceLayout';
import MediaPlayer from '../Components/MediaPlayer.jsx';
import { useContent } from '../context/ContentContext';
import '../css/ManualSpacePage.css';

const ManualSpacePage = () => {
  const { sounds } = useContent();

  return (
    <SpaceLayout title="Manual Space">
      <section className="sound-grid" aria-label="Sounds">
        {sounds.manual.map((sound) => (
          <MediaPlayer key={sound.title} title={sound.title} src={sound.src} startAt={sound.startAt} />
        ))}
      </section>
    </SpaceLayout>
  );
};

export default ManualSpacePage;
