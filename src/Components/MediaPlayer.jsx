import React, { useState, useRef, useEffect } from 'react';
import { Howl } from 'howler';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause } from '@fortawesome/free-solid-svg-icons';
import '../css/MediaPlayer.css'; 

const MediaPlayer = ({ src, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const soundRef = useRef(null);

  const handlePlayPause = () => {
    if (isPlaying) {
      soundRef.current.pause();
    } else {
      // Only download the audio the first time it is played
      if (!soundRef.current) {
        soundRef.current = new Howl({ src: [src], volume, loop: true });
      }
      soundRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Stop the sound when leaving the page
  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
        soundRef.current = null;
      }
    };
  }, []);

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value) / 100;
    setVolume(newVolume);
    if (soundRef.current) {
      soundRef.current.volume(newVolume);
    }
  };

  const sliderStyle = () => {
    const progress = volume * 100;
    return {
      background: `linear-gradient(to right, var(--highlight) ${progress}%, var(--track) ${progress}%)`
    };
  };

  return (
    <div className="sound-player-container">
      <button
        className="sound-play-pause-button"
        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${title}`}
        onClick={handlePlayPause}
      >
        <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
      </button>
      <div className="sound-control-container">
        <p className="sound-title">{title}</p>
        <div className="sound-player-controls">
          <input className="sound-player-slider"
            type="range"
            aria-label={`${title} volume`}
            min="0"
            max="100"
            value={volume * 100}
            onChange={handleVolumeChange}
            style={sliderStyle()}
          />
          <div className="sound-player-value">{Math.round(volume * 100)}</div>
        </div>
      </div>
    </div>
  );
};

export default MediaPlayer;
