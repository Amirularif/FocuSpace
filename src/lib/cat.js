// The sleeping cat, from the design hand-off. Plain DOM code; Components/Cat.jsx wraps it for React.
// setTimeLeft(seconds) picks the mood: over 60 asleep, 60-16 stirring, 15-1 awake, 0 done.
const CAT_SVG = `<svg viewBox="40 40 300 220" aria-hidden="true" style="display: block; width: 100%; overflow: visible">
<g class="fc-move" style="opacity: var(--upTail)"><g class="fc-sway"><path d="M258 240C322 244 334 196 308 166" fill="none" stroke="#fff1e6" stroke-width="24" stroke-linecap="round"></path><path d="M319 192C318 182 314 173 308 166" fill="none" stroke="#f0a05c" stroke-width="24" stroke-linecap="round"></path></g></g>
<g data-c="breathe">
<g class="fc-move" style="transform: var(--bodyT); transform-origin: 180px 256px">
<path d="M92 256C76 200 112 156 180 156C248 156 284 200 268 256Z" fill="#fff1e6"></path>
<path d="M214 160C258 172 280 208 268 256H236C246 220 238 184 214 160Z" fill="#f0a05c"></path>
<path d="M92 256C88 242 87 230 90 218C100 240 130 248 180 248C230 248 262 242 270 224C272 234 271 246 268 256Z" fill="#dfc3dc" opacity=".6"></path>
</g>
</g>
<g class="fc-move" style="opacity: var(--downTail)"><path d="M280 232C274 252 236 256 186 248" fill="none" stroke="#fff1e6" stroke-width="22" stroke-linecap="round"></path><path d="M280 232C274 252 236 256 186 248" fill="none" stroke="#dfc3dc" stroke-width="22" stroke-linecap="round" opacity=".35"></path><path d="M212 251.500C204 250.500 196 249.500 186 248" fill="none" stroke="#f0a05c" stroke-width="22" stroke-linecap="round"></path></g>
<g class="fc-move" style="transform: var(--pawsT)"><ellipse cx="154" cy="249" rx="21" ry="12" fill="#fff8f1"></ellipse><ellipse cx="206" cy="249" rx="21" ry="12" fill="#fff8f1"></ellipse><path d="M148 251v6M159 251v6M200 251v6M211 251v6" stroke="#d3b0cc" stroke-width="2.500" stroke-linecap="round"></path></g>
<g class="fc-move" style="opacity: var(--arm)"><g data-c="wave"><path d="M238 210C262 202 276 180 276 154" fill="none" stroke="#fff8f1" stroke-width="25" stroke-linecap="round"></path><ellipse cx="276" cy="153" rx="6" ry="5" fill="#ff9ecf"></ellipse></g></g>
<g class="fc-move" style="transform: var(--headT); transform-origin: 180px 160px">
<path d="M122 104L118 52C118 45 125 42 130 47L164 78Z" fill="#fff1e6"></path><path d="M129 86L127 60L148 78Z" fill="#ff9ecf"></path>
<g data-c="ear"><path d="M238 104L242 52C242 45 235 42 230 47L196 78Z" fill="#f0a05c"></path><path d="M231 86L233 60L212 78Z" fill="#ff9ecf"></path></g>
<path d="M112 120C112 86 142 70 180 70C218 70 248 86 248 120C248 152 218 168 180 168C142 168 112 152 112 120Z" fill="#fff1e6"></path>
<path d="M192 70.600C226 74 248 90 248 120C248 126 247 131 245 136C226 130 200 110 192 70.600Z" fill="#f0a05c"></path>
<path d="M166 74l3 14M180 72v17M194 74l-3 14" stroke="#f0a05c" stroke-width="6" stroke-linecap="round"></path>
<ellipse cx="138" cy="138" rx="11" ry="6" fill="#ffb3d3"></ellipse><ellipse cx="222" cy="138" rx="11" ry="6" fill="#ff9ab8"></ellipse>
<g class="fc-move" style="opacity: var(--lOpen)"><g class="fc-blink"><ellipse cx="153" cy="118" rx="12" ry="14" fill="#241a4d"></ellipse><g data-look="1"><circle cx="157" cy="112" r="4.500" fill="#fff"></circle><circle cx="149" cy="123" r="2.200" fill="#fff"></circle></g></g></g>
<g class="fc-move" style="opacity: var(--rOpen); transform: var(--rLid); transform-origin: 207px 120px"><g class="fc-blink"><ellipse cx="207" cy="118" rx="12" ry="14" fill="#241a4d"></ellipse><g data-look="1"><circle cx="211" cy="112" r="4.500" fill="#fff"></circle><circle cx="203" cy="123" r="2.200" fill="#fff"></circle></g></g></g>
<path class="fc-move" d="M141 118Q153 128 165 118" fill="none" stroke="#241a4d" stroke-width="4" stroke-linecap="round" style="opacity: var(--lShut)"></path>
<path class="fc-move" d="M195 118Q207 128 219 118" fill="none" stroke="#241a4d" stroke-width="4" stroke-linecap="round" style="opacity: var(--rShut)"></path>
<ellipse class="fc-move" cx="180" cy="149" rx="9" ry="9" fill="#a3245f" style="opacity: var(--arm)"></ellipse>
<path d="M168 141Q174 149 180 141Q186 149 192 141" fill="none" stroke="#241a4d" stroke-width="3" stroke-linecap="round"></path>
<path d="M174 132h12l-6 7z" fill="#e85b9b" stroke="#e85b9b" stroke-width="2" stroke-linejoin="round"></path>
<path d="M124 134l-22-4M124 142l-21 4M236 134l22-4M236 142l21 4" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"></path>
</g>
<g class="fc-move" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" style="opacity: var(--zzz); stroke: var(--zColor, #ffe3bd)"><path class="fc-z" d="M208 148h13l-13 15h13"></path><path class="fc-z" d="M232 116h17l-17 20h17" style="animation-delay: .5s"></path><path class="fc-z" d="M262 76h22l-22 26h22" style="animation-delay: 1s"></path></g>
<g class="fc-move" style="opacity: var(--heart)"><g data-c="heartCls" fill="#ff7cc4"><path d="M92 92c-14-10-20-17-20-25a10 10 0 0 1 20-4a10 10 0 0 1 20 4c0 8-6 15-20 25z"></path><path d="M66 122c-9-6-13-11-13-16a6.500 6.500 0 0 1 13-3a6.500 6.500 0 0 1 13 3c0 5-4 10-13 16z"></path></g></g>
</svg>`;

export function createCat(host) {
  host.innerHTML = '<button type="button" class="fc-cat">' + CAT_SVG + '</button>';
  const button = host.firstElementChild, svg = button.firstElementChild;
  const part = (name) => svg.querySelector('[data-c="' + name + '"]');
  const POSES = {
    asleep:   { head: 'translate(-34px, 82px) rotate(-7deg)', body: 'translate(12px, 0px) scale(1.16, .82)', paws: 'translate(-32px, 2px)', says: 'asleep' },
    stirring: { head: 'translate(-18px, 52px) rotate(5deg)',  body: 'translate(6px, 0px) scale(1.08, .92)',  paws: 'translate(-16px, 1px)', says: 'waking up' },
    awake:    { head: 'translate(0px, 0px) rotate(0deg)',     body: 'translate(0px, 0px) scale(.94, 1.04)',  paws: 'translate(0px, 0px)',   says: 'awake' },
    done:     { head: 'translate(-4px, -4px) rotate(-5deg)',  body: 'translate(0px, 0px) scale(.94, 1.06)',  paws: 'translate(0px, 0px)',   says: 'waving' }
  };
  let mood = 'asleep', petted = false, timer;

  function draw() {
    const pose = POSES[mood], up = mood === 'awake' || mood === 'done';
    const peek = mood === 'stirring' || (mood === 'asleep' && petted);
    const vars = {
      headT: pose.head, bodyT: pose.body, pawsT: pose.paws,
      upTail: up ? 1 : 0, downTail: up ? 0 : 1, arm: mood === 'done' ? 1 : 0,
      lOpen: up ? 1 : 0, lShut: up ? 0 : 1, rOpen: up || peek ? 1 : 0, rShut: up || peek ? 0 : 1,
      rLid: peek ? 'scaleY(.5)' : 'scaleY(1)', zzz: mood === 'asleep' && !petted ? 1 : 0, heart: petted ? 1 : 0
    };
    for (const k in vars) svg.style.setProperty('--' + k, vars[k]);
    part('breathe').classList.toggle('fc-breathe', mood === 'asleep');
    part('ear').classList.toggle('fc-ear', peek);
    part('wave').classList.toggle('fc-wave', mood === 'done');
    part('heartCls').classList.toggle('fc-heart', petted);
    button.setAttribute('aria-label', 'Pet the cat (' + pose.says + ')');
  }
  function follow(e) {
    const r = svg.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.4);
    const far = Math.hypot(dx, dy) || 1, k = Math.min(1, far / 220) / far * 4;
    svg.querySelectorAll('[data-look]').forEach((g) => g.setAttribute('transform', 'translate(' + (dx * k).toFixed(1) + ' ' + (dy * k).toFixed(1) + ')'));
  }
  function setMood(next) { if (POSES[next] && next !== mood) { mood = next; draw(); } }
  function pet() { clearTimeout(timer); petted = true; draw(); timer = setTimeout(() => { petted = false; draw(); }, 1500); }

  button.addEventListener('click', pet);
  window.addEventListener('pointermove', follow);
  draw();
  return {
    setMood, pet,
    setTimeLeft: (s) => setMood(s <= 0 ? 'done' : s <= 15 ? 'awake' : s <= 60 ? 'stirring' : 'asleep'),
    destroy() { clearTimeout(timer); window.removeEventListener('pointermove', follow); host.innerHTML = ''; }
  };
}
