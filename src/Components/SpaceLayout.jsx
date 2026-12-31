import React from 'react';
import Header from './Header';
import FocusClock from './FocusClock';
import QuoteRoller from './QuoteRoller';
import { useContent } from '../context/ContentContext';
import '../css/SpacePage.css';

// Shared by Auto Space and Manual Space: nav bar, clock or timer, and quotes.
// The sound controls for each space are passed in as children.
const SpaceLayout = ({ title, children }) => {
  const { quotes } = useContent();

  return (
    <div className="space-page">
      <Header />
      <main className="space-content">
        <section className="focus-panel">
          {/* The toggle in the header shows this already; the heading is for screen readers */}
          <h1 className="visually-hidden">{title}</h1>
          <FocusClock />
          <QuoteRoller quotes={quotes} />
        </section>
        {children}
      </main>
    </div>
  );
};

export default SpaceLayout;
