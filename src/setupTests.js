// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// jsdom has no matchMedia. Reduced motion makes the quote roller turn at once.
window.matchMedia = (query) => ({ matches: query.includes('reduced-motion'), media: query });
