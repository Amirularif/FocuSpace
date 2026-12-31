import React, { useEffect, useRef } from 'react';
import { createCat } from '../lib/cat';
import '../css/Cat.css';

// Place it inside a position: relative card; it sits on the card's top edge
const Cat = ({ secondsLeft }) => {
  const hostRef = useRef(null);
  const catRef = useRef(null);

  useEffect(() => {
    catRef.current = createCat(hostRef.current);
    return () => catRef.current.destroy();
  }, []);

  useEffect(() => {
    catRef.current.setTimeLeft(secondsLeft);
  }, [secondsLeft]);

  return <div className="cat-perch" ref={hostRef} />;
};

export default Cat;
