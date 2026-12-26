(() => {
  const masthead = document.querySelector('.masthead');
  const lift = document.querySelector('#lift');
  const arm = document.querySelector('#arm');
  if (!masthead || !lift || !arm) return;

  const paper = '#f4f7fc';
  const wash = '#8bbaf444';
  const fine = 'stroke-width=".9" opacity=".64" fill="none"';
  const construction = 'stroke-width=".85" opacity=".48" fill="none"';
  const radians = Math.PI / 180;
  const pin = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${paper}"/>
    <circle cx="${x}" cy="${y}" r="${r * .37}" stroke-width="1.1" fill="${wash}"/>`;
  const ring = (n, radius) => Array.from({length: n}, (_, i) =>
    `<circle transform="rotate(${i * 360 / n})" cx="${radius}" r="1.4" fill="currentColor" stroke="none"/>`).join('');

  function sketch(svg, content) {
    svg.setAttribute('viewBox', '0 0 240 240');
    svg.innerHTML = `<g fill="${wash}" stroke="currentColor" stroke-width="1.6"
      stroke-linecap="round" stroke-linejoin="round">
      <path ${construction} d="M16 218H224 M10 218h2 M228 218h2"/>
      ${content}
    </g>`;
  }

  const wheel = x => `<g transform="translate(${x} 200)">
    <circle r="18" fill="${paper}"/><circle r="18"/><circle r="14" fill="${paper}" stroke-width="1"/>
    ${ring(6, 10)}${pin(0, 0, 5)}
  </g>`;
  const bar = `<rect x="-6" y="-6" width="144" height="12" rx="6" fill="${paper}"/>
    <rect x="-6" y="-6" width="144" height="12" rx="6"/>
    <path ${fine} d="M12 0h42 M78 0h42"/>`;
  const stage = `<g class="stage">
    <g class="falling">${bar}</g><g class="rising">${bar}</g>
    ${pin(0, 0, 5)}<g class="slider">${pin(0, 0, 5)}</g>
    <g class="crossing">${pin(0, 0, 5)}</g>
  </g>`;
  sketch(lift, `
    <g ${construction}>
      <path stroke-dasharray="9 4 2 4" d="M52 12V190 M12 177H229 M12 200H229"/>
      <path stroke-dasharray="4 4" d="M184 177A132 132 0 0 0 142 80"/>
      <path d="M173 111l-13 7 M168 100l-12 8 M180 123l-14 6 M182 137l-8 2"/>
      <path class="dimension"/>
    </g>
    <path d="M26 170h176v19l-9 9H35l-9-9z"/>
    <path ${fine} d="M26 185h176 M93 198v-13 M143 198v-13 M105 194l4-6m4 6 4-6m4 6 4-6m4 6 4-6"/>
    <rect x="147" y="174" width="40" height="6" rx="3" fill="${paper}"/>
    ${wheel(58)}${wheel(177)}
    <g class="platform">
      <path d="M-23-13h174v6H-23z M-16-7h160v13H-16z"/>
      <rect x="95" y="-3" width="40" height="6" rx="3" fill="${paper}"/>
      <path ${fine} d="M16 0h64"/>
    </g>
    ${stage}${stage}
    <g class="top-pins">${pin(0, 0, 5)}<g class="slider">${pin(0, 0, 5)}</g></g>`);

  const stages = [...lift.querySelectorAll('.stage')];
  const platform = lift.querySelector('.platform');
  const topPins = lift.querySelector('.top-pins');
  const dimension = lift.querySelector('.dimension');
  const move = (element, x, y, angle = 0) =>
    element.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`);

  // Fixed-length links. The right-hand pivots slide in both tracks.
  function raise(angle) {
    const span = 132 * Math.cos(angle * radians);
    const rise = 132 * Math.sin(angle * radians);
    const top = 177 - 2 * rise;
    move(platform, 52, top);
    move(topPins, 52, top);
    move(topPins.querySelector('.slider'), span, 0);
    dimension.setAttribute('d', `M14 ${top}H226 M217 ${top - 7}V184
      M213 ${top + 4}l8-8 M213 181l8-8`);
    stages.forEach((stage, i) => {
      move(stage, 52, 177 - i * rise);
      move(stage.querySelector('.falling'), 0, -rise, angle);
      move(stage.querySelector('.rising'), 0, 0, -angle);
      move(stage.querySelector('.slider'), span, 0);
      move(stage.querySelector('.crossing'), span / 2, -rise / 2);
    });
  }

  const bearing = r => `<circle r="${r}" fill="${paper}"/>
    <circle r="${r}" fill="${wash}"/>${ring(6, r - 4)}${pin(0, 0, r * .47)}`;
  const link = `<path d="M0-18l108 5v26L0 18z"/>
    <path ${fine} d="M28-7l52 2a5 5 0 0 1 0 10L28 7a7 7 0 0 1 0-14z"/>
    <path ${construction} stroke-dasharray="7 4 1 4" d="M-23 0h153"/>`;
  sketch(arm, `
    <g ${construction}>
      <path stroke-dasharray="9 4 2 4" d="M145 38V229 M89 177H220"/>
      <path stroke-dasharray="4 4" d="M46 134A108 108 0 0 1 229 109"/>
      <path d="M62 97l12 12 M80 87l4 6 M99 77l3 7 M115 66l4 15 M139 67v6 M169 68l-2 8 M206 80l-7 13"/>
    </g>
    <path d="M103 218v-8h84v8z M112 210v-8h66v8z M118 202l9-30h36l9 30z"/>
    <path ${fine} d="M121 206h48 M109 214h4 M177 214h4"/>
    <g class="shoulder">${link}</g>
    <g class="elbow">
      <path ${construction} stroke-dasharray="4 4" d="M97-48A108 108 0 0 1 105 24"/>
      ${link}
    </g>
    <g class="wrist">
      <path d="M8-8h12V8H8z M20-18h9v36h-9z"/>
      <path d="M29-15h16l11 9-3 4-11-7H29z M29 15h16l11-9-3-4-11 7H29z"/>
      <path ${fine} d="M15-8V8 M24-12v2 M24 12v-2"/>
      ${bearing(13)}
    </g>
    <g transform="translate(145 177)">${bearing(21)}</g>
    <g class="joint">${bearing(18)}</g>`);

  const shoulder = arm.querySelector('.shoulder');
  const elbow = arm.querySelector('.elbow');
  const joint = arm.querySelector('.joint');
  const wrist = arm.querySelector('.wrist');
  function reach(a, b) {
    const ex = 145 + 108 * Math.cos(a * radians);
    const ey = 177 + 108 * Math.sin(a * radians);
    move(shoulder, 145, 177, a);
    move(elbow, ex, ey, b);
    move(joint, ex, ey);
    move(wrist, ex + 108 * Math.cos(b * radians), ey + 108 * Math.sin(b * radians), b + 280);
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0;
  function draw() {
    raise(29 - 5 * y + x);
    reach(-67 + 6 * x, -164 - 6 * y);
  }
  function step() {
    x += (targetX - x) * .13;
    y += (targetY - y) * .13;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) < .002) {
      x = targetX;
      y = targetY;
      frame = 0;
    } else frame = requestAnimationFrame(step);
    draw();
  }
  function aim(dx, dy) {
    targetX = dx;
    targetY = dy;
    if (!frame) frame = requestAnimationFrame(step);
  }
  draw();
  masthead.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType === 'touch' || !lift.getClientRects().length) return;
    const rect = masthead.getBoundingClientRect();
    aim(2 * (event.clientX - rect.left) / rect.width - 1, 2 * (event.clientY - rect.top) / rect.height - 1);
  });
  masthead.addEventListener('pointerleave', () => aim(0, 0));
  reduced.addEventListener('change', () => {
    cancelAnimationFrame(frame);
    frame = x = y = targetX = targetY = 0;
    draw();
  });
})();
