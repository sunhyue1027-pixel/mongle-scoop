(() => {
  'use strict';

  /* ================= data ================= */
  const WORKS = [];
  COLLECTIONS.forEach((c, ci) => {
    c.works = c.items.map((it, i) => {
      const [title, orig, year, region, who, desc, motif, colors, genre = '', award = ''] = it;
      const w = { id: `${c.key}-${i}`, col: c, ci, title, orig, year, region, who, desc, motif, colors, genre, award, n: WORKS.length };
      w.kr = region.startsWith('한국');
      w.y0 = parseInt(year.match(/\d{4}/)[0], 10);
      WORKS.push(w);
      return w;
    });
  });

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  /* ================= posters ================= */
  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function lum(hex) {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map((x) => x + x).join('');
    const n = parseInt(h, 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  const M = {
    sun: (r, A, B) => `<circle cx="200" cy="230" r="120" fill="${A}"/><rect y="290" width="400" height="160" fill="${B}"/>
      ${[0, 1, 2, 3].map((i) => `<rect y="${300 + i * 26}" width="400" height="${6 + i * 3}" fill="${A}" opacity=".35"/>`).join('')}`,
    moon: (r, A, B) => `${Array.from({ length: 40 }, () => `<circle cx="${r() * 400}" cy="${r() * 330}" r="${r() * 1.8 + .4}" fill="${A}" opacity="${r() * .7 + .3}"/>`).join('')}
      <circle cx="${150 + r() * 100}" cy="170" r="96" fill="${A}"/>
      <path d="M0 360 Q100 ${300 + r() * 30} 200 345 T400 330 V450 H0Z" fill="${B}"/>`,
    waves: (r, A, B) => Array.from({ length: 8 }, (_, i) => {
      const y = 90 + i * 46, amp = 18 + r() * 14;
      return `<path d="M-20 ${y} Q50 ${y - amp} 120 ${y} T260 ${y} T400 ${y} T540 ${y} V460 H-20Z" fill="${i % 2 ? A : B}" opacity="${0.55 + i * .06}"/>`;
    }).join(''),
    heart: (r, A, B) => `<path d="M200 380 C60 290 70 150 150 140 C185 136 200 165 200 180 C200 165 215 136 250 140 C330 150 340 290 200 380Z" fill="${A}"/>
      <path d="M300 120 c-20 -16 -18 -40 0 -40 c8 0 10 8 10 10 c0 -2 2 -10 10 -10 c18 0 20 24 -20 40z" fill="${B}"/>`,
    city: (r, A, B) => {
      let s = '', x = 0;
      while (x < 400) {
        const w = 34 + r() * 50, h = 120 + r() * 230;
        s += `<rect x="${x}" y="${440 - h}" width="${w}" height="${h}" fill="${B}"/>`;
        for (let wy = 440 - h + 14; wy < 430; wy += 22) for (let wx = x + 8; wx < x + w - 10; wx += 14) if (r() > .55) s += `<rect x="${wx}" y="${wy}" width="6" height="9" fill="${A}"/>`;
        x += w + 4;
      }
      return `<circle cx="${80 + r() * 240}" cy="110" r="44" fill="${A}" opacity=".9"/>${s}`;
    },
    figure: (r, A, B) => Array.from({ length: 5 }, (_, i) => {
      const x = 50 + i * 75 + (r() - .5) * 20, h = 150 + r() * 70, c = i % 2 ? A : B;
      return `<circle cx="${x}" cy="${430 - h - 22}" r="20" fill="${c}"/><rect x="${x - 22}" y="${430 - h}" width="44" height="${h}" rx="20" fill="${c}"/>`;
    }).join('') + `<rect y="428" width="400" height="22" fill="${B}"/>`,
    road: (r, A, B) => `<circle cx="200" cy="200" r="90" fill="${A}"/><rect y="230" width="400" height="220" fill="${B}" opacity=".85"/>
      <path d="M170 230 L230 230 L360 450 L40 450Z" fill="${B}"/>
      ${[0, 1, 2, 3, 4].map((i) => { const t = i / 5, y = 240 + t * t * 200, w = 3 + t * 12; return `<rect x="${200 - w / 2}" y="${y}" width="${w}" height="${8 + t * 26}" fill="${A}"/>`; }).join('')}`,
    stripes: (r, A, B) => `<g transform="rotate(-24 200 220)">${Array.from({ length: 14 }, (_, i) => `<rect x="-200" y="${-60 + i * 44}" width="800" height="${i % 3 === 0 ? 30 : 12}" fill="${i % 2 ? A : B}"/>`).join('')}</g>`,
    screen: (r, A, B) => `<rect x="60" y="90" width="280" height="230" rx="34" fill="${B}"/><rect x="84" y="112" width="232" height="180" rx="20" fill="${A}"/>
      ${Array.from({ length: 18 }, (_, i) => `<rect x="84" y="${114 + i * 10}" width="232" height="3" fill="#000" opacity=".12"/>`).join('')}
      <text x="104" y="160" font-family="IBM Plex Mono, monospace" font-size="18" fill="${B}">&gt; 접속중_</text>
      <rect x="150" y="320" width="100" height="30" fill="${B}"/><rect x="110" y="350" width="180" height="14" rx="6" fill="${B}"/>`,
    fish: (r, A, B) => Array.from({ length: 6 }, (_, i) => {
      const x = 60 + r() * 260, y = 70 + i * 60, s = .6 + r() * .7;
      return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="20" fill="${i === 2 ? B : A}"/><path d="M40 0 L72 -20 L72 20Z" fill="${i === 2 ? B : A}"/><circle cx="-26" cy="-4" r="3.5" fill="#000" opacity=".5"/></g>`;
    }).join(''),
    frame: (r, A, B) => `<rect x="80" y="70" width="240" height="300" fill="${B}"/><rect x="96" y="86" width="208" height="230" fill="${A}"/>
      <circle cx="200" cy="190" r="46" fill="#fff" opacity=".55"/><rect x="150" y="236" width="100" height="80" rx="40" fill="#fff" opacity=".55"/>
      ${Array.from({ length: 30 }, () => `<circle cx="${r() * 400}" cy="${r() * 440}" r="${r() * 3 + 1}" fill="#fff" opacity=".8"/>`).join('')}`,
    target: (r, A, B, bg) => [170, 135, 100, 66, 34].map((rad, i) => `<circle cx="200" cy="225" r="${rad}" fill="none" stroke="${i % 2 ? B : A}" stroke-width="${i === 4 ? 34 : 12}"/>`).join('') +
      `<rect x="196" y="20" width="8" height="410" fill="${B}"/><rect x="0" y="221" width="400" height="8" fill="${B}"/>`,
    field: (r, A, B) => `<circle cx="${110 + r() * 180}" cy="140" r="70" fill="${B}"/>` + Array.from({ length: 70 }, () => {
      const x = r() * 400, h = 120 + r() * 200;
      return `<path d="M${x} 450 Q${x + (r() - .5) * 40} ${450 - h / 2} ${x + (r() - .5) * 30} ${450 - h}" stroke="${r() > .5 ? A : B}" stroke-width="${2 + r() * 4}" fill="none" stroke-linecap="round"/>`;
    }).join(''),
    mountain: (r, A, B) => `<circle cx="300" cy="110" r="40" fill="${B}" opacity=".8"/>
      <path d="M-20 450 L120 170 L200 290 L270 200 L420 450Z" fill="${A}" opacity=".55"/>
      <path d="M-20 450 L80 280 L170 360 L290 230 L420 450Z" fill="${A}"/>
      <path d="M-20 450 L60 380 L150 420 L260 350 L420 450Z" fill="${B}"/>`,
    ball: (r, A, B) => `<circle cx="200" cy="220" r="140" fill="${A}"/>
      <path d="M60 220 H340 M200 80 V360" stroke="${B}" stroke-width="6"/>
      <path d="M110 112 Q170 220 110 328 M290 112 Q230 220 290 328" stroke="${B}" stroke-width="6" fill="none"/>
      <rect x="40" y="400" width="320" height="10" fill="${A}" opacity=".5"/>`,
    hourglass: (r, A, B) => `<rect x="110" y="60" width="180" height="16" fill="${B}"/><rect x="110" y="364" width="180" height="16" fill="${B}"/>
      <path d="M126 76 H274 L206 220 L274 364 H126 L194 220Z" fill="none" stroke="${B}" stroke-width="5"/>
      <path d="M150 110 H250 L204 205 H196Z" fill="${A}"/><path d="M200 220 L262 356 H138Z" fill="${A}"/>
      <rect x="198" y="205" width="4" height="150" fill="${A}"/>`,
    star: (r, A, B) => {
      const st = (cx, cy, R, rr) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? rr : R; return `${cx + Math.cos(a) * rad},${cy + Math.sin(a) * rad}`; }).join(' ');
      return Array.from({ length: 12 }, () => `<polygon points="${st(r() * 400, r() * 420, 8 + r() * 10, 4)}" fill="${B}" opacity=".8"/>`).join('') +
        `<polygon points="${st(200, 230, 150, 60)}" fill="${A}"/>`;
    },
    rain: (r, A, B) => `<rect y="330" width="400" height="120" fill="${B}" opacity=".35"/>` +
      Array.from({ length: 90 }, () => { const x = r() * 440, y = r() * 440; return `<path d="M${x} ${y} l-10 30" stroke="${r() > .2 ? B : A}" stroke-width="2" opacity=".8"/>`; }).join('') +
      `<path d="M120 300 Q200 190 280 300Z" fill="${A}"/><rect x="198" y="300" width="4" height="90" fill="${A}"/>
       <ellipse cx="200" cy="420" rx="120" ry="12" fill="${A}" opacity=".35"/>`,
    birds: (r, A, B) => `<circle cx="${130 + r() * 140}" cy="250" r="110" fill="${B}" opacity=".9"/>` +
      Array.from({ length: 16 }, () => { const x = r() * 380 + 10, y = r() * 380 + 30, s = 8 + r() * 18; return `<path d="M${x - s} ${y} Q${x - s / 2} ${y - s * .7} ${x} ${y} Q${x + s / 2} ${y - s * .7} ${x + s} ${y}" stroke="${A}" stroke-width="${2 + s / 9}" fill="none"/>`; }).join(''),
    palm: (r, A, B) => `<circle cx="250" cy="200" r="100" fill="${B}"/><rect y="380" width="400" height="70" fill="${A}" opacity=".6"/>
      <path d="M130 450 Q150 300 120 170" stroke="${A}" stroke-width="12" fill="none"/>
      ${[-60, -20, 20, 60, 110, 160].map((d) => `<path d="M120 170 q${Math.cos(d * Math.PI / 180) * 60} ${-30 + Math.sin(d * Math.PI / 180) * 60} ${Math.cos(d * Math.PI / 180) * 110} ${Math.sin(d * Math.PI / 180) * 80 + 30}" stroke="${A}" stroke-width="14" stroke-linecap="round" fill="none"/>`).join('')}`,
    mask: (r, A, B) => `<ellipse cx="200" cy="220" rx="120" ry="160" fill="${A}"/>
      <path d="M120 190 Q150 160 185 195 Q150 210 120 190Z M280 190 Q250 160 215 195 Q250 210 280 190Z" fill="${B}"/>
      <path d="M110 150 Q160 120 190 160 M290 150 Q240 120 210 160" stroke="${B}" stroke-width="6" fill="none"/>
      <path d="M170 300 Q200 318 230 300 Q200 290 170 300Z" fill="${B}"/>`,
    grid: (r, A, B) => `<circle cx="200" cy="200" r="110" fill="${A}"/>` +
      [0, 1, 2, 3, 4].map((i) => `<rect y="${200 + i * 18}" width="400" height="${3 + i * 2}" fill="${bgTmp}"/>`).join('') +
      `<rect y="250" width="400" height="200" fill="${B}"/>` +
      Array.from({ length: 13 }, (_, i) => `<path d="M${200 + (i - 6) * 12} 250 L${200 + (i - 6) * 90} 450" stroke="${A}" stroke-width="2"/>`).join('') +
      Array.from({ length: 7 }, (_, i) => { const y = 250 + Math.pow(i / 6, 1.8) * 200; return `<path d="M0 ${y} H400" stroke="${A}" stroke-width="2"/>`; }).join(''),
    spiral: (r, A, B) => Array.from({ length: 9 }, (_, i) => `<ellipse cx="200" cy="230" rx="${160 - i * 17}" ry="${110 - i * 11}" fill="none" stroke="${i % 2 ? A : B}" stroke-width="7" transform="rotate(${i * 9} 200 230)"/>`).join(''),
    code: (r, A, B) => Array.from({ length: 20 }, (_, c) => Array.from({ length: 22 }, (_, k) => r() > .45 ? `<rect x="${c * 20 + 4}" y="${k * 20 + 6}" width="10" height="${6 + r() * 8}" fill="${r() > .85 ? B : A}" opacity="${r() * .8 + .2}"/>` : '').join('')).join(''),
    zigzag: (r, A, B) => Array.from({ length: 16 }, (_, i) => `<rect x="${i * 25}" y="0" width="13" height="250" fill="${A}" opacity=".18"/>`).join('') +
      Array.from({ length: 7 }, (_, i) => `<path d="M0 ${270 + i * 28} ${Array.from({ length: 9 }, (_, k) => `L${k * 50 + 25} ${255 + i * 28} L${k * 50 + 50} ${270 + i * 28}`).join(' ')} V${284 + i * 28} H0Z" fill="${i % 2 ? A : B}"/>`).join(''),
    beam: (r, A, B) => `${Array.from({ length: 50 }, () => `<circle cx="${r() * 400}" cy="${r() * 440}" r="${r() * 1.6 + .3}" fill="${A}"/>`).join('')}
      <path d="M170 100 L230 100 L340 440 L60 440Z" fill="${A}" opacity=".3"/>
      <ellipse cx="200" cy="96" rx="80" ry="18" fill="${B}"/><ellipse cx="200" cy="86" rx="34" ry="18" fill="${A}"/>
      <path d="M0 410 L80 360 L140 400 L230 350 L320 395 L400 365 V450 H0Z" fill="${B}"/>`,
    rings: (r, A, B) => `<circle cx="160" cy="220" r="95" fill="none" stroke="${A}" stroke-width="22"/><circle cx="240" cy="220" r="95" fill="none" stroke="${B}" stroke-width="22"/>`,
    pulse: (r, A, B) => Array.from({ length: 9 }, (_, i) => `<path d="M0 ${40 + i * 48} H400" stroke="${B}" stroke-width="1" opacity=".18"/>`).join('') +
      `<path d="M0 240 H110 L130 200 L150 260 L172 80 L196 380 L216 220 L236 240 H400" stroke="${A}" stroke-width="7" fill="none" stroke-linejoin="round"/>`,
    snow: (r, A, B) => `<path d="M-10 360 Q120 300 220 340 T420 320 V450 H-10Z" fill="#fff" opacity=".85"/>` +
      `<rect x="150" y="210" width="10" height="130" fill="${B}"/><circle cx="155" cy="190" r="40" fill="${A}" opacity=".7"/>` +
      Array.from({ length: 80 }, () => `<circle cx="${r() * 400}" cy="${r() * 440}" r="${r() * 3 + 1}" fill="#fff" opacity="${r() * .6 + .4}"/>`).join(''),
    keys: (r, A, B) => `<rect x="20" y="230" width="360" height="200" fill="#fff"/>` +
      Array.from({ length: 10 }, (_, i) => `<rect x="${20 + i * 36}" y="230" width="35" height="200" fill="#fff" stroke="${A}" stroke-width="2"/>`).join('') +
      [0, 1, 3, 4, 5, 7, 8].map((i) => `<rect x="${44 + i * 36}" y="230" width="22" height="120" fill="${A}"/>`).join('') +
      `<circle cx="300" cy="120" r="56" fill="${B}"/>`,
    fireworks: (r, A, B) => Array.from({ length: 4 }, (_, k) => {
      const cx = 60 + r() * 280, cy = 60 + r() * 260, R = 40 + r() * 70, c = k % 2 ? A : B;
      return Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2; return `<path d="M${cx + Math.cos(a) * R * .3} ${cy + Math.sin(a) * R * .3} L${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`; }).join('');
    }).join('') + `<rect y="410" width="400" height="40" fill="#000" opacity=".4"/>`,
    scanner: (r, A, B) => `<rect y="240" width="400" height="210" fill="${B}"/>
      <path d="M40 300 Q60 250 140 245 L280 245 Q350 250 370 300 L370 340 H40Z" fill="#000"/>
      <rect x="110" y="270" width="190" height="12" rx="6" fill="${B}"/><rect x="${150 + r() * 80}" y="268" width="50" height="16" rx="8" fill="${A}"/>
      <circle cx="100" cy="345" r="26" fill="#000" stroke="${B}" stroke-width="5"/><circle cx="310" cy="345" r="26" fill="#000" stroke="${B}" stroke-width="5"/>`,
    clouds: (r, A, B) => Array.from({ length: 6 }, () => { const x = r() * 360, y = 40 + r() * 300, s = .6 + r() * .8; return `<g transform="translate(${x} ${y}) scale(${s})" fill="${B}"><circle cx="0" cy="0" r="30"/><circle cx="34" cy="-12" r="38"/><circle cx="72" cy="0" r="28"/><rect x="0" y="0" width="72" height="28"/></g>`; }).join('') +
      `<circle cx="200" cy="260" r="70" fill="${A}"/>`,
    cups: (r, A, B) => `<rect y="330" width="400" height="120" fill="${B}" opacity=".4"/>` +
      [[120, A], [270, B]].map(([x, c]) => `<path d="M${x - 55} 200 H${x + 55} L${x + 45} 330 H${x - 45}Z" fill="${c}"/><path d="M${x + 52} 230 q40 0 30 40 q-6 24 -36 26" stroke="${c}" stroke-width="12" fill="none"/>
        <path d="M${x - 20} 180 q10 -25 0 -50 M${x + 10} 180 q10 -25 0 -50" stroke="${c}" stroke-width="4" fill="none" opacity=".7"/>`).join(''),
  };
  let bgTmp = '#000';

  const posterCache = new Map();
  function poster(w) {
    if (posterCache.has(w.id)) return posterCache.get(w.id);
    const [bg, A, B] = w.colors;
    bgTmp = bg;
    const r = rng(w.n * 7919 + 17);
    const art = (M[w.motif] || M.sun)(r, A, B, bg);
    const light = lum(bg) > 0.55;
    const ink = light ? '#141414' : '#f4f1ea';
    const len = [...w.title].length;
    const size = Math.min(60, 330 / Math.max(len, 3.2));
    const svg = `<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(w.title)} 상징 포스터">
      <rect width="400" height="600" fill="${bg}"/>
      <svg x="0" y="0" width="400" height="450" viewBox="0 0 400 450" overflow="hidden">${art}</svg>
      <rect y="450" width="400" height="150" fill="${bg}"/>
      <text x="22" y="34" font-family="IBM Plex Mono, monospace" font-size="13" letter-spacing="2" fill="${ink}" opacity=".8">${esc(w.year)}</text>
      <text x="378" y="34" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="2" fill="${ink}" opacity=".7">${esc(w.region)}</text>
      ${w.award ? `<g transform="translate(330 98) rotate(-12)"><circle r="40" fill="#f2c14e" stroke="#141414" stroke-width="2"/><circle r="33" fill="none" stroke="#141414" stroke-width="1" stroke-dasharray="3 3"/>
        <text y="-6" text-anchor="middle" font-family="Black Han Sans, sans-serif" font-size="18" fill="#141414">수상작</text><text y="14" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.5" fill="#141414">AWARD</text></g>` : ''}
      <text x="22" y="${505 + size * .25}" font-family="Black Han Sans, sans-serif" font-size="${size}" fill="${ink}">${esc(w.title)}</text>
      <text x="22" y="574" font-family="IBM Plex Mono, monospace" font-size="12" fill="${ink}" opacity=".65">${esc((w.orig || w.who.split('·')[0]).trim().slice(0, 40))}</text>
    </svg>`;
    posterCache.set(w.id, svg);
    return svg;
  }

  /* ================= corridor (walk-through) ================= */
  // A straight gallery hall. The camera walks down -z; works hang on both
  // walls, come toward you and slip past behind as you scroll. Each year
  // opens with a doorway you walk through.
  const HALL_W = 1500, FLOOR_Y = 470, CEIL_Y = -700, HALL_H = FLOOR_Y - CEIL_Y;
  const SEG = 600, FAR = 7600;
  const WORK_STEP = 640, DOOR_BEFORE = 900, DOOR_AFTER = 1150, VIEW = 950, DOOR_VIEW = 1500;
  let P = 1000;

  const world = $('#world'), viewport = $('#viewport'), stage = $('#stage');
  const slots = [];
  let s = 400;
  COLLECTIONS.forEach((c, ci) => {
    if (ci) s += DOOR_BEFORE;
    slots.push({ kind: 'title', col: c, ci, z: -s, stop: s - DOOR_VIEW });
    s += DOOR_AFTER;
    c.works.forEach((w, i) => {
      const side = i % 2 ? 1 : -1;
      slots.push({ kind: 'work', w, col: c, ci, z: -s, side, stop: s - VIEW });
      s += WORK_STEP;
    });
  });
  const HALL_LEN = s + 2400;
  const stops = slots.map((x) => x.stop);
  const minC = stops[0], maxC = stops[stops.length - 1];
  const slotOf = new Map(slots.filter((x) => x.kind === 'work').map((x) => [x.w.id, x]));

  // hall surfaces in short segments so the ones behind the camera can be hidden
  const segs = [];
  const frag = document.createDocumentFragment();
  const addSeg = (cls, w, h, tf, z) => {
    const el = document.createElement('div');
    el.className = 'seg ' + cls;
    el.style.width = w + 'px';
    el.style.height = h + 'px';
    el.style.margin = `${-h / 2}px 0 0 ${-w / 2}px`;
    el.style.transform = tf;
    el.style.visibility = 'hidden';
    frag.appendChild(el);
    segs.push({ el, z, vis: false });
  };
  for (let z0 = 0; z0 > -HALL_LEN; z0 -= SEG) {
    const zc = z0 - SEG / 2, my = (FLOOR_Y + CEIL_Y) / 2;
    addSeg('floor', HALL_W + 4, SEG + 2, `translate3d(0, ${FLOOR_Y}px, ${zc}px) rotateX(90deg)`, zc);
    addSeg('ceil', HALL_W + 4, SEG + 2, `translate3d(0, ${CEIL_Y}px, ${zc}px) rotateX(-90deg)`, zc);
    addSeg('wall left', SEG + 2, HALL_H, `translate3d(${-HALL_W / 2}px, ${my}px, ${zc}px) rotateY(90deg)`, zc);
    addSeg('wall right', SEG + 2, HALL_H, `translate3d(${HALL_W / 2}px, ${my}px, ${zc}px) rotateY(-90deg)`, zc);
  }
  world.appendChild(frag);

  slots.forEach((sl) => {
    const el = document.createElement('div');
    if (sl.kind === 'title') {
      el.className = 'door';
      el.innerHTML = `<div class="lintel"><p class="kicker">${esc(sl.col.kicker)}</p><h2>${esc(sl.col.wall)}</h2>
          <p class="kr">${esc(sl.col.line)}</p><p class="count">${String(sl.col.works.length).padStart(2, '0')} WORKS</p></div>
        <div class="jamb l"></div><div class="jamb r"></div>`;
      el.style.width = HALL_W + 'px';
      el.style.height = HALL_H + 'px';
      el.style.margin = `${-HALL_H / 2}px 0 0 ${-HALL_W / 2}px`;
      el.style.transform = `translate3d(0, ${(FLOOR_Y + CEIL_Y) / 2}px, ${sl.z}px)`;
    } else {
      el.className = 'work ' + (sl.side < 0 ? 'on-left' : 'on-right');
      el.innerHTML = `<div class="halo"></div><button class="frame" data-id="${sl.w.id}" aria-label="${esc(sl.w.title)} 자세히 보기">${poster(sl.w)}</button>
        <div class="plate">${sl.w.kr ? '' : '<i class="tag">해외 명작</i>'}<b>${esc(sl.w.title)}</b><span>${esc(sl.w.region)} · ${esc(sl.w.genre)} · ${esc(sl.w.year)}</span>${sl.w.award ? `<em class="award">★ ${esc(sl.w.award)}</em>` : ''}</div>`;
      const x = sl.side * (HALL_W / 2 - 95);
      el.style.transform = `translate3d(${x}px, -90px, ${sl.z}px) rotateY(${-sl.side * 70}deg)`;
    }
    el.style.visibility = 'hidden';
    sl.el = el;
    sl.vis = false;
    world.appendChild(el);
  });

  function setPerspective() {
    P = Math.max(700, Math.min(1100, innerWidth * 0.62));
    viewport.style.perspective = P + 'px';
  }
  setPerspective();
  addEventListener('resize', () => { setPerspective(); dirty = true; });

  // camera state: cam = distance walked down the hall
  let cam = minC - 900, target = minC, dirty = true;
  let yaw = 0, yawT = 0, pitch = 0, pitchT = 0, stepPhase = 0, speed = 0, walk = 0, vel = 0;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function render() {
    // walk (0..1) eases in and out, so the steps start and settle gently
    const bob = Math.sin(stepPhase) * 6 * walk;
    const sway = Math.sin(stepPhase / 2) * 5 * walk;
    const roll = Math.sin(stepPhase / 2) * 0.2 * walk;
    world.style.transform = `translateZ(${P}px) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg) translate3d(${-sway}px, ${-bob}px, ${cam}px)`;
    for (const g of segs) {
      const rz = g.z + cam;                  // < 0 means in front of the camera
      const vis = rz - SEG / 2 < -1 && rz > -FAR;
      if (vis !== g.vis) { g.el.style.visibility = vis ? 'visible' : 'hidden'; g.vis = vis; }
    }
    for (const sl of slots) {
      const rz = sl.z + cam;
      const near = sl.kind === 'title' ? -40 : 260;
      const vis = rz < near && rz > -FAR;
      if (vis !== sl.vis) { sl.el.style.visibility = vis ? 'visible' : 'hidden'; sl.vis = vis; }
      if (!vis) continue;
      let o = rz < -FAR + 2200 ? clamp((rz + FAR) / 2200, 0, 1) : 1;   // fade in from the far end
      if (sl.kind === 'title' && rz > -900) o *= clamp(-rz / 900, 0, 1); // fade as you walk through
      sl.el.style.opacity = o.toFixed(3);
    }
    updateHud();
  }

  let lastT = performance.now();
  function loop(now) {
    const t = now || performance.now();
    const dt = Math.min(100, t - lastT);
    lastT = t;
    const moving = Math.abs(target - cam) > 0.3 || Math.abs(vel) > 0.05 || Math.abs(yawT - yaw) > 1e-3 ||
      Math.abs(pitchT - pitch) > 1e-3 || speed > 0.05 || walk > 0.002;
    if (moving || dirty) {
      // a damped spring instead of a plain chase: it gathers speed, glides
      // and eases to a stop rather than lurching off at full speed
      const n = clamp(Math.round(dt / 16.7), 1, 4);
      for (let i = 0; i < n; i++) {
        vel += (target - cam) * 0.011;
        vel *= 0.8;
        vel = clamp(vel, -150, 150);
        cam += vel;
        yaw += (yawT - yaw) * 0.06;
        pitch += (pitchT - pitch) * 0.06;
        const v = Math.abs(vel);
        speed += (v - speed) * 0.12;
        walk += (Math.min(1, speed * 0.1) - walk) * 0.06;
        stepPhase += Math.min(v, 36) * 0.017;
      }
      dirty = false;
      render();
    }
    requestAnimationFrame(loop);
  }

  /* ---------- HUD ---------- */
  const hud = $('.hud'), hudKicker = $('#hudKicker'), hudTitle = $('#hudTitle');
  let curCol = -1;
  function currentIndex() {
    let best = 0, bd = Infinity;
    stops.forEach((st, i) => { const dd = Math.abs(st - target); if (dd < bd) { bd = dd; best = i; } });
    return best;
  }
  function updateHud() {
    let ci = 0;
    for (const sl of slots) if (sl.kind === 'title' && sl.z + cam > -DOOR_VIEW - 200) ci = sl.ci;
    $('.map .bar span').style.transform = `scaleX(${clamp((cam - minC) / (maxC - minC), 0, 1)})`;
    if (ci === curCol) return;
    curCol = ci;
    const c = COLLECTIONS[ci];
    hud.classList.add('swap');
    setTimeout(() => {
      hudKicker.textContent = `당신은 걷고 있습니다 · ${c.kicker}`;
      hudTitle.textContent = c.line;
      hud.classList.remove('swap');
    }, 320);
    $$('.map button').forEach((b, i) => b.classList.toggle('on', i === ci));
    $$('#navLinks button').forEach((b, i) => b.classList.toggle('on', i === ci));
  }

  // collection nav + map
  const nav = $('#navLinks'), map = $('#map');
  COLLECTIONS.forEach((c, i) => {
    const b = document.createElement('button');
    b.textContent = c.name;
    b.onclick = () => { showView('gallery'); goCol(i); };
    nav.appendChild(b);
    const m = document.createElement('button');
    m.innerHTML = `<i></i>${String(i + 1).padStart(2, '0')} ${esc(c.name)}`;
    m.onclick = () => goCol(i);
    map.appendChild(m);
  });
  map.insertAdjacentHTML('beforeend', '<div class="bar"><span></span></div>');

  function goCol(i) { target = slots.find((x) => x.kind === 'title' && x.ci === i).stop; }
  function goWork(id) { const sl = slotOf.get(id); if (sl) target = sl.stop; }
  function nearestStop(z) {
    let best = stops[0];
    for (const st of stops) if (Math.abs(st - z) < Math.abs(best - z)) best = st;
    return best;
  }
  // after the wheel goes quiet, glide on to stand in front of the nearest work
  let snapT = 0;
  function snapSoon() { clearTimeout(snapT); snapT = setTimeout(() => { if (!drag) target = nearestStop(target); }, 240); }
  function step(dir) { const i = clamp(currentIndex() + dir, 0, stops.length - 1); target = stops[i]; }

  $('#prevBtn').onclick = () => step(-1);
  $('#nextBtn').onclick = () => step(1);
  $('#hudLink').onclick = () => { listFilter = COLLECTIONS[Math.max(curCol, 0)].key; showView('list'); };
  $('[data-home]').onclick = (e) => { e.preventDefault(); closeAll(); showView('gallery'); target = minC; };

  /* ---------- input ---------- */
  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    const dlt = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const unit = e.deltaMode === 1 ? 40 : 1;
    target = clamp(target + clamp(dlt * unit, -240, 240) * 1.4, minC - 300, maxC + 300);
    snapSoon();
  }, { passive: false });

  let drag = null;
  stage.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, t0: target, moved: false, lt: performance.now(), lp: 0, v: 0 };
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    yawT = (e.clientX / innerWidth - 0.5) * -6;
    pitchT = (e.clientY / innerHeight - 0.5) * 3;
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 6) { drag.moved = true; stage.classList.add('dragging'); }
    if (drag.moved) target = clamp(drag.t0 - (dy + dx) * 3, minC - 300, maxC + 300);
    // remember how fast the hand was moving, for the glide after release
    const now = performance.now(), p = dy + dx, dtm = Math.max(now - drag.lt, 1);
    drag.v = drag.v * 0.6 + ((p - drag.lp) / dtm) * 0.4;
    drag.lt = now;
    drag.lp = p;
  });
  const endDrag = (e) => {
    if (!drag) return;
    const wasMoved = drag.moved, fling = performance.now() - drag.lt < 90 ? drag.v : 0;
    drag = null;
    stage.classList.remove('dragging');
    if (wasMoved) {
      // carry on in the direction of the swipe, then settle in front of a work
      target = nearestStop(clamp(target - fling * 3 * 160, minC, maxC));
      return;
    }
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const fr = hit && hit.closest('.frame');
    if (fr) openDetail(fr.dataset.id);
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', () => { drag = null; stage.classList.remove('dragging'); });
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.closest('.frame')) openDetail(e.target.closest('.frame').dataset.id);
  });

  addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
    if (e.key === 'Escape') { closeAll(); return; }
    if (!$('#search').hidden) return;
    if (!$('#drawer').hidden) {
      if (e.key === 'ArrowRight') detailStep(1);
      if (e.key === 'ArrowLeft') detailStep(-1);
      return;
    }
    if (view !== 'gallery') return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') step(1);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') step(-1);
  });

  /* ================= saved ================= */
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem('rewindy2k-saved') || '[]')); } catch (_) { /* ignore */ }
  function persist() {
    try { localStorage.setItem('rewindy2k-saved', JSON.stringify([...saved])); } catch (_) { /* ignore */ }
    $('#savedCount').textContent = saved.size;
  }
  persist();
  $('#savedBtn').onclick = () => { closeAll(); listFilter = 'saved'; showView('list'); };

  /* ================= views ================= */
  let view = 'gallery', listFilter = 'all';
  function showView(v) {
    view = v;
    $$('.switch button').forEach((b) => b.classList.toggle('on', b.dataset.view === v));
    $('#list').hidden = v !== 'list';
    if (v === 'list') renderList();
  }
  $$('.switch button').forEach((b) => (b.onclick = () => { if (b.dataset.view === 'list') listFilter = 'all'; showView(b.dataset.view); }));

  const chipDefs = [['all', '전체'], ...COLLECTIONS.map((c) => [c.key, c.name]), ['kr', '한국 작품'], ['award', '★ 수상작'], ['world', '해외 작품'], ['tv', '드라마만'], ['film', '영화만'], ['saved', '♡ 보관함']];
  function matchFilter(w, f) {
    if (f === 'all') return true;
    if (f === 'saved') return saved.has(w.id);
    if (f === 'award') return !!w.award;
    if (f === 'kr') return w.region.startsWith('한국');
    if (f === 'world') return !w.region.startsWith('한국');
    if (f === 'tv') return w.region.endsWith('드라마');
    if (f === 'film') return w.region.endsWith('영화');
    return w.col.key === f;
  }
  function renderChips(box, cur, onPick) {
    box.innerHTML = chipDefs.map(([k, l]) => `<button data-k="${k}" class="${k === cur ? 'on' : ''}">${l}</button>`).join('');
    $$('button', box).forEach((b) => (b.onclick = () => onPick(b.dataset.k)));
  }
  function card(w) {
    return `<button class="card" data-id="${w.id}"><div class="thumb">${poster(w)}</div>
      <b>${esc(w.title)} ${saved.has(w.id) ? '<span class="heart" style="display:inline">♥</span>' : ''}</b><span>${esc(w.region)} · ${esc(w.genre)} · ${esc(w.year)}</span>${w.award ? `<em class="award">★ ${esc(w.award)}</em>` : ''}</button>`;
  }
  function renderList() {
    renderChips($('#listChips'), listFilter, (k) => { listFilter = k; renderList(); });
    const sort = $('#sortSel').value;
    let items = WORKS.filter((w) => matchFilter(w, listFilter));
    const grid = $('#grid');
    if (!items.length) {
      grid.innerHTML = `<p class="empty">${listFilter === 'saved' ? '아직 보관함이 비어 있어요. 포스터를 열고 ♡ 보관함에 담기를 눌러 보세요.' : '해당하는 작품이 없어요.'}</p>`;
      return;
    }
    if (sort === 'hall') {
      grid.innerHTML = COLLECTIONS.map((c) => {
        const ws = items.filter((w) => w.col === c);
        if (!ws.length) return '';
        return `<div class="group-title"><h3>${esc(c.name)}년</h3><p class="kicker">${esc(c.kicker)} · ${ws.length}편</p></div>${ws.map(card).join('')}`;
      }).join('');
    } else {
      items = items.slice().sort((a, b) => (sort === 'year' ? a.y0 - b.y0 : b.y0 - a.y0) || a.n - b.n);
      grid.innerHTML = items.map(card).join('');
    }
    $$('.card', grid).forEach((b) => (b.onclick = () => openDetail(b.dataset.id, items)));
  }
  $('#sortSel').onchange = renderList;

  /* ================= detail ================= */
  let dList = WORKS, dIndex = 0;
  function openDetail(id, list) {
    dList = list && list.length ? list : WORKS;
    dIndex = Math.max(0, dList.findIndex((w) => w.id === id));
    fillDetail();
    $('#drawer').hidden = false;
  }
  function fillDetail() {
    const w = dList[dIndex];
    $('#dPoster').innerHTML = poster(w);
    $('#dKicker').textContent = `${w.region} · ${w.col.name}년의 방`;
    $('#dTitle').textContent = w.title;
    $('#dOrig').textContent = w.orig || '';
    $('#dOrig').hidden = !w.orig;
    $('#dYear').textContent = w.year;
    $('#dWho').textContent = w.who;
    $('#dDesc').textContent = w.desc;
    $('#dGenre').textContent = w.genre;
    $('#dAward').textContent = w.award;
    $('#dAwardRow').hidden = !w.award;
    $('#dCount').textContent = `${String(dIndex + 1).padStart(2, '0')} / ${String(dList.length).padStart(2, '0')}`;
    $('#dSave').textContent = saved.has(w.id) ? '♥ 보관함에 담김' : '♡ 보관함에 담기';
  }
  function detailStep(d) { dIndex = (dIndex + d + dList.length) % dList.length; fillDetail(); }
  $('#dPrev').onclick = () => detailStep(-1);
  $('#dNext').onclick = () => detailStep(1);
  $('#dSave').onclick = () => {
    const w = dList[dIndex];
    saved.has(w.id) ? saved.delete(w.id) : saved.add(w.id);
    persist();
    fillDetail();
    if (view === 'list') renderList();
  };
  $('#dWalk').onclick = () => { const w = dList[dIndex]; closeAll(); showView('gallery'); goWork(w.id); };
  $$('[data-close]').forEach((b) => (b.onclick = () => ($('#drawer').hidden = true)));

  /* ================= search ================= */
  let sFilter = 'all', hi = 0, sResults = [];
  function openSearch() {
    $('#search').hidden = false;
    const q = $('#q');
    q.value = '';
    runSearch();
    setTimeout(() => q.focus(), 30);
  }
  function pickChip(k) { sFilter = k; renderChips($('#searchChips'), sFilter, pickChip); runSearch(); }
  function runSearch() {
    renderChips($('#searchChips'), sFilter, pickChip);
    const q = $('#q').value.trim().toLowerCase();
    sResults = WORKS.filter((w) => matchFilter(w, sFilter) &&
      (!q || [w.title, w.orig, w.year, w.region, w.who, w.col.name, w.genre, w.award].join(' ').toLowerCase().includes(q)));
    hi = 0;
    paintResults();
  }
  function paintResults() {
    const ul = $('#results');
    if (!sResults.length) { ul.innerHTML = '<li class="none">찾는 작품이 없어요. 다른 단어로 검색해 보세요.</li>'; return; }
    ul.innerHTML = sResults.slice(0, 40).map((w, i) => `<li><button class="${i === hi ? 'hi' : ''}" data-id="${w.id}">
      <span class="mini">${poster(w)}</span><span><b>${esc(w.title)}</b><small>${esc(w.orig || w.who)}</small></span><em>${esc(w.year)}</em></button></li>`).join('');
    $$('button', ul).forEach((b) => (b.onclick = () => chooseResult(b.dataset.id)));
  }
  function chooseResult(id) {
    $('#search').hidden = true;
    showView('gallery');
    goWork(id);
    setTimeout(() => openDetail(id), 650);
  }
  $('#q').addEventListener('input', runSearch);
  $('#q').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(hi + 1, Math.min(sResults.length, 40) - 1); paintResults(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); hi = Math.max(hi - 1, 0); paintResults(); }
    if (e.key === 'Enter' && sResults[hi]) chooseResult(sResults[hi].id);
  });
  $('#searchOpen').onclick = openSearch;
  $$('[data-sclose]').forEach((b) => (b.onclick = () => ($('#search').hidden = true)));

  function closeAll() { $('#search').hidden = true; $('#drawer').hidden = true; }

  /* ================= theme ================= */
  const root = document.documentElement;
  try { if (localStorage.getItem('rewindy2k-theme') === 'dark') root.dataset.theme = 'dark'; } catch (_) { /* ignore */ }
  $('#themeBtn').onclick = () => {
    const dark = root.dataset.theme !== 'dark';
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    try { localStorage.setItem('rewindy2k-theme', dark ? 'dark' : 'light'); } catch (_) { /* ignore */ }
  };

  /* ================= start ================= */
  // #1999 style links open that year's room; #1999-3 stands in front of its 3rd work
  function fromHash() {
    const m = location.hash.match(/^#(\d{4})(?:-(\d+))?$/);
    if (!m) return;
    const ci = COLLECTIONS.findIndex((c) => c.name === m[1]);
    if (ci < 0) return;
    const c = COLLECTIONS[ci], n = m[2] ? parseInt(m[2], 10) - 1 : -1;
    if (n >= 0 && c.works[n]) goWork(c.works[n].id); else goCol(ci);
    cam = target - 600;
  }
  fromHash();
  addEventListener('hashchange', fromHash);
  render();
  requestAnimationFrame(loop);
  const start = () => setTimeout(() => $('#veil').classList.add('gone'), 500);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
  setTimeout(start, 2500);
})();
