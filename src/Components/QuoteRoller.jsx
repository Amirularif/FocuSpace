import React, { useEffect, useRef } from 'react';
import { createQuoteRoller } from '../lib/quoteRoller';
import '../css/QuoteRoller.css';

const QuoteRoller = ({ quotes }) => {
  const buttonRef = useRef(null);

  useEffect(() => {
    let timeoutId;
    // Move on after 30 seconds. Choosing a quote by hand restarts the wait.
    const waitForNext = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => roller.next(), 30000);
    };
    const roller = createQuoteRoller(buttonRef.current, quotes, { onChange: waitForNext });
    return () => {
      clearTimeout(timeoutId);
      roller.destroy();
    };
  }, [quotes]);

  return <button type="button" className="qr" ref={buttonRef} />;
};

export default QuoteRoller;
