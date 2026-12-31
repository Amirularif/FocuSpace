import React, { useState, useRef, useEffect } from 'react';
import { Howl } from 'howler';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faSpinner } from '@fortawesome/free-solid-svg-icons';
import '../css/MediaPlayer.css'; 

// startAt skips a quiet opening, in seconds
const MediaPlayer = ({ src, title, startAt }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const soundRef = useRef(null);
  const wantsPlayRef = useRef(false);

  // Download the file ahead of time, so play starts quickly. It waits in the browser's cache
  // and is only decoded when played, because decoded audio takes a lot of memory.
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;
    const controller = new AbortController();
    fetch(src, { signal: controller.signal, priority: 'low' })
      .then((response) => response.arrayBuffer())
      .catch(() => {}); // Pressing play tries again
    return () => controller.abort();
  }, [src]);

  const loadSound = () => {
    setIsLoading(true);
    const sound = new Howl({
      src: [src],
      volume,
      loop: true,
      onload: () => {
        setIsLoading(false);
        if (startAt) sound.seek(startAt);
        // It may have been paused again while loading
        if (wantsPlayRef.current) sound.play();
      },
      onloaderror: () => {
        if (soundRef.current !== sound) return;
        soundRef.current = null;
        wantsPlayRef.current = false;
        setIsLoading(false);
        setIsPlaying(false);
      },
    });
    soundRef.current = sound;
  };

  const handlePlayPause = () => {
    wantsPlayRef.current = !isPlaying;
    setIsPlaying(!isPlaying);
    if (!soundRef.current) {
      loadSound();
    } else if (!isLoading) {
      if (isPlaying) soundRef.current.pause();
      else soundRef.current.play();
    }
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
      background: `linear-gradient(to right, ${isPlaying ? 'var(--highlight)' : 'var(--fill-idle)'} ${progress}%, var(--track) ${progress}%)`
    };
  };

  let icon = faPlay;
  if (isPlaying) icon = isLoading ? faSpinner : faPause;

  return (
    <div className="sound-player-container">
      <button
        className={isPlaying ? 'sound-play-pause-button playing' : 'sound-play-pause-button'}
        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${title}`}
        aria-busy={isPlaying && isLoading}
        onClick={handlePlayPause}
      >
        <FontAwesomeIcon icon={icon} spin={icon === faSpinner} />
      </button>
      <div className="sound-control-container">
        <div className="sound-player-heading">
          <p className="sound-title">{title}</p>
          <div className="sound-player-value">{Math.round(volume * 100)}</div>
        </div>
        <input className="sound-player-slider"
          type="range"
          aria-label={`${title} volume`}
          min="0"
          max="100"
          value={volume * 100}
          onChange={handleVolumeChange}
          style={sliderStyle()}
        />
      </div>
    </div>
  );
};

export default MediaPlayer;
