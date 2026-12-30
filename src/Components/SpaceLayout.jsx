import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import Header from './Header';
import FocusClock from './FocusClock';
import quotes from '../Data/quotes.json';
import '../css/SpacePage.css';

// Shared by Auto Space and Manual Space: nav bar, clock or timer, and quotes.
// The sound controls for each space are passed in as children.
const SpaceLayout = ({ title, children }) => {
  const [quoteIndex, setQuoteIndex] = useState(0);

  const showQuote = (step) => setQuoteIndex((index) => (index + step + quotes.length) % quotes.length);

  // Move on after 30 seconds. Choosing a quote by hand restarts the wait.
  useEffect(() => {
    const id = setTimeout(() => showQuote(1), 30000);
    return () => clearTimeout(id);
  }, [quoteIndex]);

  return (
    <div className="space-page">
      <Header />
      <main className="space-content">
        <section className="focus-panel">
          <h1 className="space-title">{title}</h1>
          <FocusClock />
          <div className="quote">
            <p className="quote-display" key={quoteIndex}>{quotes[quoteIndex]}</p>
            <div className="quote-buttons">
              <button aria-label="Previous quote" onClick={() => showQuote(-1)}>
                <FontAwesomeIcon icon={faChevronUp} />
              </button>
              <button aria-label="Next quote" onClick={() => showQuote(1)}>
                <FontAwesomeIcon icon={faChevronDown} />
              </button>
            </div>
          </div>
        </section>
        {children}
      </main>
    </div>
  );
};

export default SpaceLayout;
