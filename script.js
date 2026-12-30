(() => {
  'use strict';

  /* ================= data ================= */
  const WORKS = [];
  COLLECTIONS.forEach((c, ci) => {
    c.works = c.items.map((it, i) => {
      const [title, orig, year, region, who, desc, motif, colors] = it;
      const w = { id: `${c.key}-${i}`, col: c, ci, title, orig, year, region, who, desc, motif, colors, n: WORKS.length };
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

  /* pastel doodle palette helpers */
  const INK = '#2b2340';
  function toHsl(hex) {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map((x) => x + x).join('');
    const n = parseInt(h, 16);
    const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    let hh = 0, s = 0;
    if (mx !== mn) {
      const d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      hh *= 60;
    }
    return [hh, s, l];
  }
  // keep the hue, push saturation and lightness into a soft pastel band
  function pastel(hex, lo, hi) {
    let [h, s, l] = toHsl(hex);
    if (s < 0.12) { h = 265; s = 0.45; }
    s = Math.min(0.85, Math.max(0.5, s));
    l = lo + (hi - lo) * l;
    return `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(0)}%)`;
  }
  const sparkle = (x, y, s, fill) => `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})" d="M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12Z" fill="${fill}" stroke="${INK}" stroke-width="${(2.4 / s).toFixed(2)}" stroke-linejoin="round"/>`;

  const posterCache = new Map();
  function poster(w) {
    if (posterCache.has(w.id)) return posterCache.get(w.id);
    const [bg0, A0c, B0c] = w.colors;
    const bg = pastel(bg0, 0.8, 0.92), A = pastel(A0c, 0.62, 0.84), B = pastel(B0c, 0.55, 0.8);
    const [bh] = toHsl(bg0);
    bgTmp = bg;
    const r = rng(w.n * 7919 + 17);
    const art = (M[w.motif] || M.sun)(r, A, B, bg);
    const len = [...w.title].length;
    const size = Math.min(52, 320 / Math.max(len, 3.4));
    const sp = Array.from({ length: 5 }, () => sparkle(30 + r() * 340, 40 + r() * 380, 0.7 + r() * 0.9, r() > 0.5 ? '#fff' : '#fff6a8')).join('');
    const svg = `<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(w.title)} 상징 포스터">
      <defs>
        <linearGradient id="pg${w.n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="hsl(${((bh + 40) % 360).toFixed(0)} 70% 88%)"/></linearGradient>
        <filter id="ol${w.n}" x="-5%" y="-5%" width="110%" height="110%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="400" height="600" fill="url(#pg${w.n})"/>
      <svg x="18" y="18" width="364" height="420" viewBox="0 0 400 450" overflow="hidden"><g filter="url(#ol${w.n})">${art}</g></svg>
      <rect x="18" y="18" width="364" height="420" rx="18" fill="none" stroke="${INK}" stroke-width="4"/>
      ${sp}
      <rect x="18" y="18" width="92" height="30" rx="15" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <text x="64" y="39" text-anchor="middle" font-family="Gaegu, cursive" font-weight="700" font-size="18" fill="${INK}">${esc(String(w.y0))}</text>
      <text x="24" y="${500 + size * .28}" font-family="Bagel Fat One, sans-serif" font-size="${size}" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${esc(w.title)}</text>
      <text x="26" y="570" font-family="Gaegu, cursive" font-weight="700" font-size="19" fill="${INK}">${esc(w.region)} ♡ ${esc((w.orig || w.year).slice(0, 26))}</text>
    </svg>`;
    posterCache.set(w.id, svg);
    return svg;
  }

  /* Y2K gadget doodles for the walls */
  const DOODLE = {
    flip: (a, b) => `<rect x="62" y="12" width="76" height="86" rx="16" fill="${a}"/><rect x="76" y="26" width="48" height="46" rx="6" fill="#fff"/><path d="M86 52q14 -16 28 0" fill="none"/><rect x="62" y="100" width="76" height="92" rx="16" fill="${a}"/>${[0, 1, 2].map((i) => [0, 1, 2].map((j) => `<circle cx="${80 + j * 20}" cy="${124 + i * 20}" r="5" fill="${b}"/>`).join('')).join('')}<path d="M130 12 l10 -10"/><circle cx="150" cy="150" r="10" fill="${b}"/><path d="M138 140 q20 10 12 -10"/>`,
    cassette: (a, b) => `<rect x="14" y="44" width="172" height="112" rx="12" fill="${a}"/><rect x="30" y="58" width="140" height="44" rx="6" fill="#fff"/><path d="M40 72 h70 M40 86 h50"/><rect x="58" y="108" width="84" height="30" rx="14" fill="${b}"/><circle cx="78" cy="123" r="9" fill="#fff"/><circle cx="122" cy="123" r="9" fill="#fff"/><path d="M40 156 l10 -14 h100 l10 14"/>`,
    cdplayer: (a, b) => `<circle cx="100" cy="104" r="80" fill="${a}"/><circle cx="100" cy="104" r="54" fill="#fff"/><circle cx="100" cy="104" r="54" fill="none" stroke="${b}" stroke-width="10" opacity=".7"/><circle cx="100" cy="104" r="12" fill="${a}"/><rect x="70" y="170" width="60" height="16" rx="8" fill="${b}"/>`,
    mp3: (a, b) => `<rect x="54" y="20" width="92" height="150" rx="18" fill="${a}"/><rect x="66" y="34" width="68" height="50" rx="6" fill="#fff"/><path d="M76 50 h40 M76 64 h28"/><circle cx="100" cy="124" r="30" fill="#fff"/><circle cx="100" cy="124" r="11" fill="${b}"/><path d="M100 20 q-10 -16 -40 -8 q-30 10 -30 60 q0 40 20 70" fill="none"/><ellipse cx="50" cy="176" rx="12" ry="14" fill="#fff"/>`,
    buds: (a) => `<path d="M60 40 q-24 0 -24 26 q0 24 22 24 l4 70" fill="none"/><path d="M140 40 q24 0 24 26 q0 24 -22 24 l-4 70" fill="none"/><path d="M62 160 q38 40 76 0" fill="none"/><ellipse cx="58" cy="58" rx="20" ry="24" fill="#fff"/><ellipse cx="142" cy="58" rx="20" ry="24" fill="#fff"/><circle cx="58" cy="58" r="8" fill="${a}"/><circle cx="142" cy="58" r="8" fill="${a}"/>`,
    star: (a) => `<polygon points="100,14 124,74 188,78 138,118 154,182 100,146 46,182 62,118 12,78 76,74" fill="${a}" stroke-linejoin="round"/><path d="M84 96 q16 14 32 0"/><circle cx="82" cy="86" r="4" fill="${INK}"/><circle cx="118" cy="86" r="4" fill="${INK}"/>`,
    heart: (a) => `<path d="M100 176 C24 124 22 52 66 40 C88 34 100 54 100 66 C100 54 112 34 134 40 C178 52 176 124 100 176Z" fill="${a}"/><path d="M62 70 q10 -14 22 -12" stroke="#fff" stroke-width="8"/>`,
    butterfly: (a, b) => `<ellipse cx="62" cy="70" rx="44" ry="38" fill="${a}" transform="rotate(-20 62 70)"/><ellipse cx="138" cy="70" rx="44" ry="38" fill="${a}" transform="rotate(20 138 70)"/><ellipse cx="70" cy="136" rx="30" ry="26" fill="${b}"/><ellipse cx="130" cy="136" rx="30" ry="26" fill="${b}"/><rect x="92" y="50" width="16" height="110" rx="8" fill="${INK}"/><path d="M96 52 q-10 -26 -26 -30 M104 52 q10 -26 26 -30" fill="none"/>`,
    pager: (a, b) => `<rect x="24" y="56" width="152" height="96" rx="18" fill="${a}"/><rect x="40" y="72" width="120" height="40" rx="6" fill="#e8ffd9"/><text x="100" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="500" font-size="26" fill="${INK}" stroke="none">8282</text><circle cx="64" cy="132" r="8" fill="${b}"/><circle cx="100" cy="132" r="8" fill="${b}"/><circle cx="136" cy="132" r="8" fill="${b}"/>`,
    egg: (a, b) => `<path d="M100 18 C150 18 176 80 176 120 C176 164 142 188 100 188 C58 188 24 164 24 120 C24 80 50 18 100 18Z" fill="${a}"/><rect x="62" y="70" width="76" height="62" rx="10" fill="#e8ffd9"/><circle cx="90" cy="96" r="4" fill="${INK}"/><circle cx="110" cy="96" r="4" fill="${INK}"/><path d="M92 112 q8 6 16 0"/><circle cx="72" cy="156" r="9" fill="${b}"/><circle cx="100" cy="164" r="9" fill="${b}"/><circle cx="128" cy="156" r="9" fill="${b}"/>`,
    cd: (a, b) => `<circle cx="100" cy="100" r="84" fill="${a}"/><path d="M100 16 A84 84 0 0 1 184 100 L130 100 A30 30 0 0 0 100 70Z" fill="${b}" opacity=".8"/><circle cx="100" cy="100" r="22" fill="#fff"/><circle cx="100" cy="100" r="8" fill="none"/>`,
    sparkle: (a) => `<path d="M100 10 Q112 88 190 100 Q112 112 100 190 Q88 112 10 100 Q88 88 100 10Z" fill="${a}" stroke-linejoin="round"/>`,
  };
  const DOODLE_KEYS = Object.keys(DOODLE);
  const PASTELS = ['#ffc8dd', '#bde0fe', '#cdb4db', '#caffbf', '#fff3b0', '#ffd6a5', '#a2d2ff', '#ffafcc'];
  function doodle(key, r) {
    const a = PASTELS[Math.floor(r() * PASTELS.length)], b = PASTELS[Math.floor(r() * PASTELS.length)];
    return `<svg viewBox="-10 -10 220 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${DOODLE[key](a, b)}</g></svg>`;
  }

  /* ================= corridor ================= */
  // Camera stands near the left of a ring-shaped wall and looks along it,
  // so the wall sweeps away diagonally to the right (like a gallery rotunda).
  const R = 1900;          // ring radius
  const DX = 1250;         // ring centre sits this far to the camera's right
  const DZ = -150;         // ...and this far ahead
  const A0 = 0.8;          // angle on the ring where the current work hangs
  const GAP = 720, TITLE_GAP = 1100;
  let P = 1000;

  const world = $('#world'), viewport = $('#viewport'), stage = $('#stage');
  const slots = [];
  let s = 0;
  COLLECTIONS.forEach((c, ci) => {
    if (ci) s += TITLE_GAP - GAP;
    slots.push({ kind: 'title', col: c, ci, a: s / R });
    s += TITLE_GAP;
    c.works.forEach((w) => { slots.push({ kind: 'work', w, col: c, ci, a: s / R }); s += GAP; });
  });
  const minA = slots[0].a, maxA = slots[slots.length - 1].a;
  const slotOf = new Map(slots.filter((x) => x.kind === 'work').map((x) => [x.w.id, x]));

  // wall panels (static cylinder)
  const NP = 120, pw = 2 * R * Math.tan(Math.PI / NP) + 3, WALL_H = 1500, WALL_Y = -130;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < NP; i++) {
    const a = (i / NP) * Math.PI * 2;
    if (DZ - R * Math.cos(a) > -60) continue; // behind the camera
    const p = document.createElement('div');
    p.className = 'panel';
    p.style.width = pw + 'px';
    p.style.height = WALL_H + 'px';
    p.style.marginLeft = -pw / 2 + 'px';
    p.style.marginTop = -WALL_H / 2 + 'px';
    p.style.transform = `rotateY(${a}rad) translateZ(${-R - 8}px) translateY(${WALL_Y}px)`;
    p.style.setProperty('--sh', (0.06 * (1 - Math.cos(a - 0.4))).toFixed(3));
    frag.appendChild(p);
  }
  world.appendChild(frag);

  // wall doodles between the works
  const decos = [];
  const dr = rng(2026);
  for (let i = 0; i < slots.length - 1; i++) {
    const mid = (slots[i].a + slots[i + 1].a) / 2;
    const n = dr() > 0.45 ? 2 : 1;
    for (let k = 0; k < n; k++) {
      const top = n === 2 ? k === 0 : dr() > 0.5;
      const size = 150 + dr() * 110;
      const el = document.createElement('div');
      el.className = 'deco';
      el.style.width = el.style.height = size + 'px';
      el.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
      el.innerHTML = `<div style="transform:rotate(${(dr() * 40 - 20).toFixed(1)}deg)">${doodle(DOODLE_KEYS[Math.floor(dr() * DOODLE_KEYS.length)], dr)}</div>`;
      el.style.visibility = 'hidden';
      const d = { kind: 'deco', a: mid + (dr() - 0.5) * 0.06, y: top ? -600 - dr() * 60 : 400 + dr() * 50, z: 12, el, vis: false };
      decos.push(d);
      world.appendChild(el);
    }
  }

  slots.forEach((sl) => {
    const el = document.createElement('div');
    if (sl.kind === 'title') {
      el.className = 'wallcard';
      el.innerHTML = `<p class="kicker">${esc(sl.col.kicker)}</p><h2>${esc(sl.col.wall)}</h2>
        <p class="kr">${esc(sl.col.line)}</p><p class="count">♡ ${String(sl.col.works.length).padStart(2, '0')} WORKS ♡</p>
        <div class="wc-doodle a">${doodle(DOODLE_KEYS[sl.ci % DOODLE_KEYS.length], rng(sl.ci + 5))}</div>
        <div class="wc-doodle b">${doodle(DOODLE_KEYS[(sl.ci + 5) % DOODLE_KEYS.length], rng(sl.ci + 9))}</div>`;
      sl.y = -80; sl.z = 90;
    } else {
      el.className = 'work';
      el.style.setProperty('--tilt', ((sl.w.n * 37 % 7) - 3) * 0.8 + 'deg');
      el.innerHTML = `<div class="halo"></div><i class="tape"></i><button class="frame" data-id="${sl.w.id}" aria-label="${esc(sl.w.title)} 자세히 보기">${poster(sl.w)}</button>
        <div class="plate"><b>${esc(sl.w.title)}</b><span>${esc(sl.w.region)} · ${esc(sl.w.year)}</span></div>`;
      sl.y = -110; sl.z = 30;
    }
    el.style.visibility = 'hidden';
    sl.el = el;
    sl.vis = false;
    world.appendChild(el);
  });

  function setPerspective() {
    P = Math.max(720, Math.min(1150, innerWidth * 0.66));
    viewport.style.perspective = P + 'px';
  }
  setPerspective();
  addEventListener('resize', () => { setPerspective(); dirty = true; });

  const YAW = 0.04;
  let rot = minA - 0.5, target = minA, yaw = YAW, yawT = YAW, dirty = true;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function render() {
    // rotate about the camera, then move the ring centre into place
    world.style.transform = `translateZ(${P}px) rotateY(${yaw}rad) translate3d(${DX}px, 0, ${DZ}px)`;
    const place = (sl) => {
      const al = A0 - (sl.a - rot);               // angle on the ring
      const vis = al > -1.25 && al < 1.5;
      if (vis !== sl.vis) { sl.el.style.visibility = vis ? 'visible' : 'hidden'; sl.vis = vis; }
      if (!vis) return;
      sl.el.style.transform = `rotateY(${al}rad) translateZ(${-R + sl.z}px) translateY(${sl.y}px)`;
      sl.el.style.opacity = (al < 0.2 ? Math.max(0.55, 1 + (al - 0.2) * 0.32) : 1).toFixed(3);
    };
    slots.forEach(place);
    decos.forEach(place);
    updateHud();
  }

  let lastT = performance.now();
  function loop(now) {
    const dt = Math.min(100, (now || performance.now()) - lastT);
    lastT = now || performance.now();
    const k = 1 - Math.pow(1 - 0.075, dt / 16.7), ky = 1 - Math.pow(1 - 0.06, dt / 16.7);
    const d = target - rot, dy = yawT - yaw;
    if (Math.abs(d) > 1e-5 || Math.abs(dy) > 1e-5 || dirty) {
      rot += d * k;
      yaw += dy * ky;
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
    slots.forEach((sl, i) => { const dd = Math.abs(sl.a - target); if (dd < bd) { bd = dd; best = i; } });
    return best;
  }
  function updateHud() {
    let ci = 0;
    for (const sl of slots) if (sl.kind === 'title' && sl.a <= rot + 0.12) ci = sl.ci;
    $('.map .bar span').style.transform = `scaleX(${clamp((rot - minA) / (maxA - minA), 0, 1)})`;
    if (ci === curCol) return;
    curCol = ci;
    const c = COLLECTIONS[ci];
    hud.classList.add('swap');
    setTimeout(() => {
      hudKicker.textContent = `당신은 지나가고 있습니다 · ${c.kicker}`;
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

  function goCol(i) { target = slots.find((x) => x.kind === 'title' && x.ci === i).a; }
  function goWork(id) { const sl = slotOf.get(id); if (sl) target = sl.a; }
  function step(dir) { const i = clamp(currentIndex() + dir, 0, slots.length - 1); target = slots[i].a; }

  $('#prevBtn').onclick = () => step(-1);
  $('#nextBtn').onclick = () => step(1);
  $('#hudLink').onclick = () => { listFilter = COLLECTIONS[Math.max(curCol, 0)].key; showView('list'); };
  $('[data-home]').onclick = (e) => { e.preventDefault(); closeAll(); showView('gallery'); target = minA; };

  /* ---------- input ---------- */
  let snapTimer = 0;
  function scheduleSnap() {
    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => { target = slots[currentIndex()].a; }, 420);
  }
  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    const dlt = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    target = clamp(target + dlt * 0.0015, minA - 0.12, maxA + 0.12);
    scheduleSnap();
  }, { passive: false });

  let drag = null;
  stage.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, t0: target, moved: false };
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    yawT = YAW + (e.clientX / innerWidth - 0.5) * 0.05;
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5) { drag.moved = true; stage.classList.add('dragging'); }
    if (drag.moved) target = clamp(drag.t0 - dx * 0.0019, minA - 0.12, maxA + 0.12);
  });
  const endDrag = (e) => {
    if (!drag) return;
    const wasMoved = drag.moved;
    drag = null;
    stage.classList.remove('dragging');
    if (wasMoved) { scheduleSnap(); return; }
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

  const chipDefs = [['all', '전체'], ...COLLECTIONS.map((c) => [c.key, c.name]), ['kr', '한국 작품'], ['world', '해외 작품'], ['tv', '드라마만'], ['film', '영화만'], ['saved', '♡ 보관함']];
  function matchFilter(w, f) {
    if (f === 'all') return true;
    if (f === 'saved') return saved.has(w.id);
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
      <b>${esc(w.title)} ${saved.has(w.id) ? '<span class="heart" style="display:inline">♥</span>' : ''}</b><span>${esc(w.region)} · ${esc(w.year)}</span></button>`;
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
      (!q || [w.title, w.orig, w.year, w.region, w.who, w.col.name].join(' ').toLowerCase().includes(q)));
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

  /* ================= sparkle cursor trail ================= */
  let lastSpark = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('pointermove', (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - lastSpark < 45) return;
    lastSpark = now;
    const sp = document.createElement('span');
    sp.className = 'spark';
    sp.textContent = Math.random() > 0.3 ? '✦' : '♡';
    sp.style.left = e.clientX + 'px';
    sp.style.top = e.clientY + 'px';
    sp.style.color = PASTELS[Math.floor(Math.random() * PASTELS.length)];
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 800);
  });

  /* ================= start ================= */
  render();
  requestAnimationFrame(loop);
  const start = () => setTimeout(() => $('#veil').classList.add('gone'), 500);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
  setTimeout(start, 2500);
})();
