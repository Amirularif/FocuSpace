import React, { useEffect, useState } from 'react';

// CSS shows the first image that has loaded, so later ones act as placeholders
export const layerImages = (...layers) => layers
  .filter(Boolean)
  .map((layer) => (layer.includes('gradient(') ? layer : `url("${layer}")`))
  .join(', ');

// One layer per theme, so switching is a crossfade between images that are already loaded.
// The active image downloads first, then the others quietly follow.
const Backdrop = ({ themes, themeId }) => {
  const [loadOthers, setLoadOthers] = useState(false);
  const activeImage = themes.find((theme) => theme.id === themeId).image;

  useEffect(() => {
    if (loadOthers || !activeImage) return undefined;
    const image = new Image();
    const done = () => setLoadOthers(true);
    image.onload = done;
    image.onerror = done;
    image.src = activeImage;
    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [activeImage, loadOthers]);

  return (
    <div className="backdrop">
      {themes.map((theme) => {
        const isActive = theme.id === themeId;
        return (
          <div
            key={theme.id}
            className={isActive ? 'backdrop-layer active' : 'backdrop-layer'}
            style={{
              backgroundImage: layerImages(isActive || loadOthers ? theme.image : null, theme.placeholder, theme.gradient),
            }}
          />
        );
      })}
    </div>
  );
};

export default Backdrop;
