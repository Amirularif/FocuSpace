// The quote roller, from the design hand-off. Plain DOM code; Components/QuoteRoller.jsx wraps it for React.
// Drag, scroll, click or arrow keys. Neighbouring quotes show only while it turns.
export function createQuoteRoller(button, quotes, { onChange } = {}) {
  const n = quotes.length, ANGLE = 62, PULL = 56; /* degrees between quotes; pixels dragged per quote */
  button.textContent = '';
  const items = quotes.map((text) => {
    const el = document.createElement('span'); el.className = 'qr-item'; el.textContent = text; button.append(el); return el;
  });
  const dial = document.createElement('span'); dial.className = 'qr-dial'; dial.setAttribute('aria-hidden', 'true'); button.append(dial);
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pos = 0, target = 0, frame, snapTimer, drag = null, dragged = false, speed = 0;

  function paint() {
    items.forEach((el, i) => {
      const d = (((i - pos + n / 2) % n) + n) % n - n / 2;
      el.style.opacity = Math.max(0, 1 - Math.abs(d) * 1.05);
      el.style.transform = 'translateZ(-52px) rotateX(' + (-d * ANGLE).toFixed(2) + 'deg) translateZ(52px)';
    });
    dial.style.backgroundPositionY = (-pos * 32).toFixed(1) + 'px';
  }
  function settle() {
    paint();
    const i = ((pos % n) + n) % n;
    button.setAttribute('aria-label', 'Quote: ' + quotes[i] + '. Drag, scroll or press for another');
    if (onChange) onChange(quotes[i], i);
  }
  function roll() {
    cancelAnimationFrame(frame);
    if (calm.matches) { pos = target = Math.round(target); settle(); return; }
    const step = () => {
      pos += (target - pos) * 0.16;
      if (Math.abs(target - pos) < 0.002) { pos = target; if (Number.isInteger(pos)) settle(); else paint(); return; }
      paint(); frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }
  function turn(by) { target = Math.round(target) + by; roll(); }

  const on = {
    click() { if (dragged) { dragged = false; return; } turn(1); },
    keydown(e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); turn(1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); turn(-1); }
    },
    wheel(e) {
      e.preventDefault(); target += Math.max(-0.5, Math.min(0.5, e.deltaY / 160)); roll();
      clearTimeout(snapTimer); snapTimer = setTimeout(() => { target = Math.round(target); roll(); }, 130);
    },
    pointerdown(e) { drag = { y: e.clientY, from: pos, last: e.clientY, t: e.timeStamp }; dragged = false; speed = 0; },
    pointermove(e) {
      if (!drag) return;
      if (!e.buttons) { drag = null; return; } /* released outside the button */
      const dy = e.clientY - drag.y;
      if (!dragged && Math.abs(dy) < 5) return;
      if (!dragged) { dragged = true; cancelAnimationFrame(frame); button.setPointerCapture(e.pointerId); }
      const dt = Math.max(1, e.timeStamp - drag.t);
      speed = 0.7 * speed + 0.3 * ((drag.last - e.clientY) / PULL / dt);
      drag.last = e.clientY; drag.t = e.timeStamp;
      pos = target = drag.from - dy / PULL; paint();
    },
    pointerup() { if (!drag) return; drag = null; if (dragged) { target = Math.round(pos + speed * 160); roll(); } }
  };
  on.pointercancel = on.pointerup;
  for (const type in on) button.addEventListener(type, on[type], { passive: false });
  settle();
  return {
    next: () => turn(1), previous: () => turn(-1),
    destroy() { cancelAnimationFrame(frame); clearTimeout(snapTimer); for (const type in on) button.removeEventListener(type, on[type]); button.textContent = ''; }
  };
}
