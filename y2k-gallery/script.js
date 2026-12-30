import * as THREE from 'three';

/* =========================================================
   1. 전시 내용: 전시관 3개 + 체험존
   포스터는 실제 포스터가 아니라, 작품의 상징을 캔버스로 직접 그려요.
   ========================================================= */
const HALLS = [
  {
    id: 'korea', name: '한국관', en: 'KOREA', neon: '#ff3d6e',
    wall: ['#fff4f8', '#ffd4e2', '#cfe6ff'], floor: ['#ffffff', '#ffa8c6'],
    pal: ['#2a1650', '#ff5f8f', '#ffd1e0', '#ffffff', '#3d8bff'],
    items: [
      ['고래사냥', '', 1984, '영화', '배창호 감독 · 안성기, 김수철, 이미숙', '꿈을 찾아 길을 떠난 대학생과 거지 왕초의 여정. 80년대 청춘 로드무비의 대표작이에요.', 'waves'],
      ['사랑이 뭐길래', 'MBC', 1991, '드라마', '김수현 극본 · 이순재, 김혜자, 최민수, 하희라', '엄한 집안과 자유로운 집안이 사돈이 되며 생기는 소동. 시청률 60%를 넘긴 국민 홈드라마예요.', 'hearts'],
      ['여명의 눈동자', 'MBC', 1991, '드라마', '송지나 극본 · 김종학 연출 · 채시라, 최재성, 박상원', '일제강점기부터 한국전쟁까지, 격동의 시대를 지나온 세 사람의 이야기.', 'eye'],
      ['서편제', '', 1993, '영화', '임권택 감독 · 김명곤, 오정해, 김규철', '떠돌이 소리꾼 가족의 한과 판소리. 한국 영화 처음으로 서울 관객 100만 명을 넘었어요.', 'mountains'],
      ['투캅스', '', 1993, '영화', '강우석 감독 · 안성기, 박중훈', '닳고 닳은 고참 형사와 원칙대로만 하는 신참의 티격태격 형사 코미디.', 'siren'],
      ['모래시계', 'SBS', 1995, '드라마', '송지나 극본 · 김종학 연출 · 최민수, 고현정, 박상원', '방영 시간이면 다들 집으로 달려가서 ‘귀가시계’라는 별명이 붙은 드라마.', 'hourglass'],
      ['첫사랑', 'KBS2', 1996, '드라마', '조소혜 극본 · 최수종, 배용준, 이승연', '두 형제와 한 여자를 둘러싼 사랑과 가족 이야기. 한국 드라마 최고 시청률 기록을 세웠어요.', 'hearts'],
      ['쉬리', '', 1999, '영화', '강제규 감독 · 한석규, 최민식, 김윤진, 송강호', '남과 북 첩보원의 사랑과 대결. ‘한국형 블록버스터’의 시작을 알린 작품.', 'fish'],
    ],
  },
  {
    id: 'china', name: '중국관', en: 'CHINA · HK · TW', neon: '#ffb800',
    wall: ['#fff4dc', '#ffd2a8', '#ff9f9f'], floor: ['#ffe9b0', '#ff7b6b'],
    pal: ['#3a0a0a', '#e8202a', '#ffb800', '#fff3d6', '#2fbf8f'],
    items: [
      ['영웅본색', '英雄本色 · 홍콩', 1986, '영화', '오우삼 감독 · 주윤발, 적룡, 장국영', '홍콩 누아르 열풍의 시작. 한국에서도 바바리코트와 입에 문 성냥개비가 유행했어요.', 'city'],
      ['서유기', '西游记 · 중국 CCTV', 1986, '드라마', '양결 연출 · 육소령동', '손오공과 삼장법사 일행의 모험을 그린 중국의 국민 드라마.', 'clouds'],
      ['붉은 수수밭', '红高粱 · 중국', 1987, '영화', '장이머우 감독 · 공리, 장원', '붉은 수수밭 양조장을 배경으로 한 강렬한 색의 데뷔작. 베를린영화제 황금곰상을 받았어요.', 'field'],
      ['천녀유혼', '倩女幽魂 · 홍콩', 1987, '영화', '정소동 감독 · 장국영, 왕조현', '순박한 서생과 아름다운 귀신의 사랑. 홍콩 판타지 멜로의 고전이에요.', 'moon'],
      ['패왕별희', '霸王别姬 · 중국·홍콩', 1993, '영화', '천카이거 감독 · 장국영, 장펑이, 공리', '경극 배우 두 사람의 50년 인생. 칸영화제 황금종려상을 받았어요.', 'mask'],
      ['포청천', '包青天 · 대만', 1993, '드라마', '진추군 주연', '이마에 초승달이 있는 공정한 판관 이야기. 한국에서도 방영되어 큰 인기를 끌었어요.', 'moon'],
      ['중경삼림', '重庆森林 · 홍콩', 1994, '영화', '왕자웨이 감독 · 임청하, 금성무, 양조위, 왕페이', '홍콩 밤거리에서 엇갈리는 두 개의 사랑. 유통기한이 적힌 파인애플 통조림이 유명해요.', 'city'],
      ['황제의 딸', '还珠格格 · 중국·대만', 1998, '드라마', '경요 원작 · 조미, 임심여', '궁에 들어간 말괄량이 소녀 소연자가 벌이는 유쾌한 궁중 소동극.', 'flowers'],
    ],
  },
  {
    id: 'usa', name: '미국관', en: 'U.S.A.', neon: '#2f6bff',
    wall: ['#eef4ff', '#bcd2ff', '#ffd3de'], floor: ['#ffffff', '#6f9bff'],
    pal: ['#0b1440', '#2f6bff', '#ff3d5e', '#ffffff', '#ffd23a'],
    items: [
      ['E.T.', '', 1982, '영화', '스티븐 스필버그 감독', '지구에 홀로 남은 외계인과 소년의 우정. 자전거가 보름달을 가로지르는 장면이 유명해요.', 'moon'],
      ['전격 Z작전', 'Knight Rider · NBC', 1982, '드라마', '데이비드 해설호프 주연', '말하는 인공지능 자동차 ‘키트’와 함께 악당을 쫓는 이야기. 한국에서도 큰 인기였어요.', 'scanner'],
      ['맥가이버', 'MacGyver · ABC', 1985, '드라마', '리처드 딘 앤더슨 주연', '총 대신 맥가이버 칼과 주변 물건으로 위기를 빠져나오는 요원.', 'grid'],
      ['백 투 더 퓨처', 'Back to the Future', 1985, '영화', '로버트 저메키스 감독 · 마이클 J. 폭스, 크리스토퍼 로이드', '타임머신 자동차를 타고 1955년으로 가 버린 고등학생의 대소동.', 'clock'],
      ['쥬라기 공원', 'Jurassic Park', 1993, '영화', '스티븐 스필버그 감독', '공룡이 되살아난 테마파크. 컴퓨터 그래픽 공룡의 시대를 열었어요.', 'leaves'],
      ['X파일', 'The X-Files · FOX', 1993, '드라마', '데이비드 듀코브니, 질리언 앤더슨', 'FBI 요원 멀더와 스컬리가 쫓는 외계인과 초자연 미스터리.', 'ufo'],
      ['프렌즈', 'Friends · NBC', 1994, '드라마', '제니퍼 애니스톤, 매튜 페리 외', '뉴욕에 사는 여섯 친구의 일상 시트콤. 단골 카페에서 수다 떠는 장면이 상징이에요.', 'hearts'],
      ['타이타닉', 'Titanic', 1997, '영화', '제임스 캐머런 감독 · 레오나르도 디캐프리오, 케이트 윈즐릿', '침몰하는 배 위의 사랑. 한국에서는 1998년에 개봉해 큰 화제가 됐어요.', 'waves'],
    ],
  },
];
const ENTRANCE = { id: 'entrance', name: '입구', neon: '#ff5fb4', wall: ['#f4ecff', '#e2d2ff', '#ffd9f0'], floor: ['#ffd6ef', '#b9a2ff'] };
const EXP = { id: 'exp', name: '체험존', en: 'EXPERIENCE', neon: '#7fd13b', wall: ['#f3ffe0', '#d2ff9a', '#dccbff'], floor: ['#dfff7a', '#a68bff'] };

// 모든 작품을 한 줄로
const ITEMS = [];
HALLS.forEach((hall) => hall.items.forEach(([title, orig, year, kind, who, desc, motif], k) => {
  ITEMS.push({ hall, k, title, orig, year, kind, who, desc, motif, index: ITEMS.length });
}));
const TOTAL = ITEMS.length;
const pad = (n) => String(n).padStart(2, '0');

/* ---------- 그림 도구 ---------- */
function rng(seed) { // 항상 같은 그림이 나오도록 씨앗이 있는 난수
  let s = (seed * 9301 + 49297) % 2147483647;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}
function heartPath(g, x, y, s) {
  g.beginPath();
  g.moveTo(x, y + s * .3);
  g.bezierCurveTo(x, y, x - s * .5, y, x - s * .5, y + s * .3);
  g.bezierCurveTo(x - s * .5, y + s * .6, x, y + s * .78, x, y + s);
  g.bezierCurveTo(x, y + s * .78, x + s * .5, y + s * .6, x + s * .5, y + s * .3);
  g.bezierCurveTo(x + s * .5, y, x, y, x, y + s * .3);
  g.closePath();
}
function sparkle(g, x, y, s, color = '#fff') {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x, y - s);
  g.quadraticCurveTo(x, y, x + s, y);
  g.quadraticCurveTo(x, y, x, y + s);
  g.quadraticCurveTo(x, y, x - s, y);
  g.quadraticCurveTo(x, y, x, y - s);
  g.fill();
}
function vgrad(g, W, H, stops, x = 0, y = 0) {
  const gr = g.createLinearGradient(0, y, 0, y + H);
  stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c));
  g.fillStyle = gr; g.fillRect(x, y, W, H);
}
function ball(g, x, y, r, c1, c2) { // 광택 있는 구슬
  const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r);
  gr.addColorStop(0, '#fff'); gr.addColorStop(.25, c1); gr.addColorStop(1, c2);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}
function neonLines(g, color, blur = 10) { g.strokeStyle = color; g.shadowColor = color; g.shadowBlur = blur; }

/* ---------- 작품 상징 그림들 (p = 관 색상표) ---------- */
const MOTIFS = {
  waves(g, W, H, p, r) {
    vgrad(g, W, H, [p[1], p[2], p[3]]);
    ball(g, W * .7, H * .25, 60, '#fff6c0', p[2]);
    for (let k = 0; k < 6; k++) {
      const y0 = H * .45 + k * 50;
      g.fillStyle = [p[4], p[0], p[4], p[0], p[4], p[0]][k]; g.globalAlpha = .55 + k * .07;
      g.beginPath(); g.moveTo(0, H);
      for (let x = 0; x <= W; x += 8) g.lineTo(x, y0 + Math.sin(x / 40 + k) * 14);
      g.lineTo(W, H); g.fill();
    }
    g.globalAlpha = 1;
  },
  hearts(g, W, H, p, r) {
    vgrad(g, W, H, [p[2], p[3]]);
    for (let i = 0; i < 18; i++) {
      const s = 30 + r() * 120, x = r() * W, y = r() * H - s / 2;
      heartPath(g, x, y, s);
      const gr = g.createLinearGradient(0, y, 0, y + s);
      gr.addColorStop(0, '#fff'); gr.addColorStop(.35, i % 2 ? p[1] : p[4]); gr.addColorStop(1, p[0]);
      g.fillStyle = gr; g.globalAlpha = .9; g.fill(); g.globalAlpha = 1;
      g.fillStyle = 'rgba(255,255,255,.75)';
      g.beginPath(); g.ellipse(x - s * .22, y + s * .25, s * .08, s * .05, -.6, 0, Math.PI * 2); g.fill();
    }
  },
  eye(g, W, H, p) {
    vgrad(g, W, H, [p[0], p[1]]);
    const cx = W / 2, cy = H * .45;
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx, cy, W * .4, H * .14, 0, 0, Math.PI * 2); g.fill();
    ball(g, cx, cy, H * .12, p[4], p[0]);
    g.fillStyle = '#000'; g.beginPath(); g.arc(cx, cy, H * .05, 0, Math.PI * 2); g.fill();
    sparkle(g, cx - 18, cy - 20, 14);
    g.fillStyle = p[2]; g.globalAlpha = .5;
    for (let i = 0; i < 9; i++) g.fillRect(0, H * .72 + i * 16, W, 6);
    g.globalAlpha = 1;
  },
  mountains(g, W, H, p) {
    vgrad(g, W, H, [p[2], p[3]]);
    ball(g, W * .3, H * .22, 46, '#fff', p[1]);
    [p[4], p[1], p[0]].forEach((c, k) => {
      g.fillStyle = c; g.globalAlpha = .55 + k * .2;
      g.beginPath(); g.moveTo(0, H);
      for (let x = 0; x <= W; x += 16) g.lineTo(x, H * (.42 + k * .14) - Math.abs(Math.sin(x / (90 - k * 20) + k)) * 90);
      g.lineTo(W, H); g.fill();
    });
    g.globalAlpha = 1;
    g.strokeStyle = '#fff'; g.lineWidth = 4; g.setLineDash([10, 10]);
    g.beginPath(); g.moveTo(W * .2, H); g.bezierCurveTo(W * .6, H * .85, W * .3, H * .75, W * .6, H * .62); g.stroke(); g.setLineDash([]);
  },
  siren(g, W, H, p) {
    g.fillStyle = '#ff2d4a'; g.fillRect(0, 0, W / 2, H);
    g.fillStyle = '#2d6bff'; g.fillRect(W / 2, 0, W / 2, H);
    for (const [x, c] of [[W * .25, '#ff9aa8'], [W * .75, '#9cc0ff']]) {
      const gr = g.createRadialGradient(x, H * .4, 10, x, H * .4, 260);
      gr.addColorStop(0, '#fff'); gr.addColorStop(.25, c); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    }
    g.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 12; i++) g.fillRect(0, i * 56, W, 14);
  },
  hourglass(g, W, H, p) {
    vgrad(g, W, H, [p[0], p[1]]);
    const cx = W / 2, top = H * .18, bot = H * .8, hw = W * .26;
    g.fillStyle = 'rgba(255,255,255,.35)'; g.strokeStyle = '#fff'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(cx - hw, top); g.lineTo(cx + hw, top); g.lineTo(cx + 12, (top + bot) / 2); g.lineTo(cx + hw, bot); g.lineTo(cx - hw, bot); g.lineTo(cx - 12, (top + bot) / 2); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ffd98a';
    g.beginPath(); g.moveTo(cx - hw * .55, top + 70); g.lineTo(cx + hw * .55, top + 70); g.lineTo(cx, (top + bot) / 2 - 6); g.fill();
    g.beginPath(); g.moveTo(cx - hw + 10, bot - 4); g.lineTo(cx + hw - 10, bot - 4); g.lineTo(cx, bot - 80); g.fill();
    g.fillRect(cx - 2, (top + bot) / 2, 4, (bot - top) / 2 - 70);
    g.fillStyle = p[3]; g.fillRect(cx - hw - 20, top - 22, (hw + 20) * 2, 18); g.fillRect(cx - hw - 20, bot + 4, (hw + 20) * 2, 18);
  },
  fish(g, W, H, p, r) {
    vgrad(g, W, H, [p[4], p[0]]);
    for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(r() * W, r() * H, 3 + r() * 9, 0, Math.PI * 2); g.stroke(); }
    const cx = W * .5, cy = H * .5;
    const gr = g.createLinearGradient(cx - 150, 0, cx + 150, 0);
    gr.addColorStop(0, p[2]); gr.addColorStop(.5, '#fff'); gr.addColorStop(1, p[1]);
    g.fillStyle = gr;
    g.beginPath(); g.ellipse(cx, cy, 150, 60, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(cx + 130, cy); g.lineTo(cx + 210, cy - 60); g.lineTo(cx + 210, cy + 60); g.fill();
    g.fillStyle = '#000'; g.beginPath(); g.arc(cx - 95, cy - 12, 9, 0, Math.PI * 2); g.fill();
  },
  city(g, W, H, p, r) {
    vgrad(g, W, H, [p[0], p[1]]);
    ball(g, W * .75, H * .2, 40, '#fff', p[2]);
    for (let i = 0; i < 12; i++) {
      const bw = 40 + r() * 50, bh = 160 + r() * 300, x = i * 46 - 20;
      g.fillStyle = 'rgba(10,0,30,.85)'; g.fillRect(x, H - bh, bw, bh);
      for (let y = H - bh + 10; y < H - 10; y += 18) for (let xx = x + 6; xx < x + bw - 8; xx += 12) {
        if (r() < .45) { g.fillStyle = r() < .5 ? p[2] : p[4]; g.fillRect(xx, y, 6, 8); }
      }
    }
    neonLines(g, p[2], 14); g.lineWidth = 3;
    g.strokeRect(W * .12, H * .3, 140, 60); g.shadowBlur = 0;
  },
  clouds(g, W, H, p, r) {
    vgrad(g, W, H, [p[4], p[3]]);
    for (let i = 0; i < 9; i++) {
      const x = r() * W, y = H * .3 + r() * H * .6;
      g.fillStyle = i % 2 ? '#fff' : p[3];
      for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + k * 26 - 52, y + Math.sin(k) * 10, 26 + (k % 2) * 10, 0, Math.PI * 2); g.fill(); }
      g.strokeStyle = p[2]; g.lineWidth = 3; g.beginPath(); g.arc(x + 60, y - 6, 14, Math.PI, Math.PI * 2.6); g.stroke();
    }
    g.save(); g.translate(W * .5, H * .25); g.rotate(-.5);
    g.fillStyle = p[2]; g.fillRect(-150, -6, 300, 12); g.fillStyle = p[1]; g.fillRect(-160, -9, 26, 18); g.fillRect(134, -9, 26, 18);
    g.restore();
  },
  field(g, W, H, p, r) {
    vgrad(g, W, H, [p[2], p[1]]);
    ball(g, W * .5, H * .3, 90, '#fff2c0', p[1]);
    for (let i = 0; i < 120; i++) {
      const x = r() * W, h = 160 + r() * 260;
      g.strokeStyle = i % 3 ? p[0] : '#8a1010'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(x, H); g.quadraticCurveTo(x + 10, H - h / 2, x + (r() - .5) * 30, H - h); g.stroke();
      g.fillStyle = i % 2 ? p[1] : '#a40000'; g.beginPath(); g.ellipse(x + (r() - .5) * 30, H - h, 6, 16, 0, 0, Math.PI * 2); g.fill();
    }
  },
  moon(g, W, H, p, r) {
    vgrad(g, W, H, [p[0], p[1]]);
    for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(255,255,255,${r()})`; g.fillRect(r() * W, r() * H * .7, 2, 2); }
    const gr = g.createRadialGradient(W / 2, H * .38, 10, W / 2, H * .38, 170);
    gr.addColorStop(0, '#fffdf0'); gr.addColorStop(.75, '#ffe9a8'); gr.addColorStop(1, 'rgba(255,233,168,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(W / 2, H * .38, 170, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(20,10,50,.92)';
    g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .78);
    for (let x = 0; x <= W; x += 20) g.lineTo(x, H * .78 - Math.abs(Math.sin(x / 30)) * (20 + (x % 60)));
    g.lineTo(W, H); g.fill();
  },
  mask(g, W, H, p) {
    vgrad(g, W, H, [p[0], '#000']);
    const cx = W / 2, cy = H * .47;
    g.fillStyle = '#fff6ee'; g.beginPath(); g.ellipse(cx, cy, 150, 190, 0, 0, Math.PI * 2); g.fill();
    const blush = g.createRadialGradient(cx, cy + 10, 30, cx, cy + 10, 160);
    blush.addColorStop(0, 'rgba(255,255,255,0)'); blush.addColorStop(1, p[1]);
    g.fillStyle = blush; g.beginPath(); g.ellipse(cx, cy, 150, 190, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#111';
    for (const s of [-1, 1]) {
      g.beginPath(); g.ellipse(cx + s * 60, cy - 30, 40, 14, s * .35, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(cx + s * 20, cy - 90); g.quadraticCurveTo(cx + s * 70, cy - 110, cx + s * 110, cy - 70); g.lineWidth = 8; g.strokeStyle = '#111'; g.stroke();
    }
    g.fillStyle = p[1]; g.beginPath(); g.ellipse(cx, cy + 100, 26, 12, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = p[2]; g.beginPath(); g.moveTo(cx, cy - 190); g.lineTo(cx - 20, cy - 140); g.lineTo(cx + 20, cy - 140); g.fill();
  },
  flowers(g, W, H, p, r) {
    vgrad(g, W, H, [p[3], p[2]]);
    for (let i = 0; i < 14; i++) {
      const x = r() * W, y = r() * H, s = 30 + r() * 60;
      g.fillStyle = i % 3 ? p[1] : '#fff';
      for (let k = 0; k < 8; k++) {
        const a = k / 8 * Math.PI * 2;
        g.beginPath(); g.ellipse(x + Math.cos(a) * s * .55, y + Math.sin(a) * s * .55, s * .42, s * .2, a, 0, Math.PI * 2); g.fill();
      }
      ball(g, x, y, s * .28, '#fff36b', p[2]);
    }
  },
  scanner(g, W, H, p) {
    g.fillStyle = '#05030c'; g.fillRect(0, 0, W, H);
    neonLines(g, '#ff2030', 0); g.lineWidth = 1;
    for (let i = 0; i < 20; i++) { g.strokeStyle = 'rgba(255,40,60,.15)'; g.beginPath(); g.moveTo(0, i * 34); g.lineTo(W, i * 34); g.stroke(); }
    const y = H * .5;
    g.fillStyle = '#1a0a10'; g.fillRect(40, y - 26, W - 80, 52);
    for (let i = 0; i < 8; i++) {
      const a = 1 - Math.abs(i - 4) / 4;
      g.fillStyle = `rgba(255,${30 + a * 80},40,${.2 + a * .8})`; g.shadowColor = '#ff2030'; g.shadowBlur = 30 * a;
      g.fillRect(60 + i * 50, y - 16, 40, 32);
    }
    g.shadowBlur = 0;
    g.fillStyle = '#c0c0d0'; g.fillRect(0, H * .72, W, 6);
  },
  grid(g, W, H, p) {
    const hz = H * .5;
    vgrad(g, W, hz, [p[0], p[1]]);
    ball(g, W * .5, hz - 70, 80, p[4], p[2]);
    g.fillStyle = p[0]; g.fillRect(0, hz, W, H - hz);
    neonLines(g, p[4], 10); g.lineWidth = 2;
    for (let i = -14; i <= 14; i++) { g.beginPath(); g.moveTo(W / 2, hz); g.lineTo(W / 2 + i * 90, H); g.stroke(); }
    for (let i = 1; i < 14; i++) { const y = hz + Math.pow(i / 13, 2.2) * (H - hz); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.shadowBlur = 0;
  },
  clock(g, W, H, p) {
    vgrad(g, W, H, [p[0], p[1], p[2]]);
    const cx = W / 2, cy = H * .42, R = 140;
    ball(g, cx, cy, R, '#fff', '#c9d4ff');
    g.strokeStyle = p[0]; g.lineWidth = 6;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * R * .8, cy + Math.sin(a) * R * .8); g.lineTo(cx + Math.cos(a) * R * .92, cy + Math.sin(a) * R * .92); g.stroke(); }
    g.lineCap = 'round'; g.lineWidth = 10; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 60, cy - 60); g.stroke();
    g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx - 20, cy - 100); g.stroke();
    neonLines(g, p[4], 20); g.lineWidth = 8; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(W * .82, 0); g.lineTo(W * .66, H * .3); g.lineTo(W * .78, H * .32); g.lineTo(W * .6, H * .62); g.stroke();
    g.shadowBlur = 0;
    for (const s of [-1, 1]) { neonLines(g, p[2], 12); g.lineWidth = 6; g.beginPath(); g.moveTo(W / 2 + s * 40, H); g.lineTo(W / 2 + s * 120, H * .7); g.stroke(); }
    g.shadowBlur = 0;
  },
  leaves(g, W, H, p, r) {
    vgrad(g, W, H, ['#0d3a24', '#2a8a4a']);
    for (let i = 0; i < 26; i++) {
      const x = r() * W, y = r() * H, s = 60 + r() * 90;
      g.save(); g.translate(x, y); g.rotate(r() * Math.PI * 2);
      g.fillStyle = i % 3 ? '#3fbf5f' : p[4]; g.globalAlpha = .85;
      g.beginPath(); g.ellipse(0, 0, s, s * .32, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke();
      g.restore();
    }
    g.globalAlpha = 1;
    g.fillStyle = 'rgba(10,20,10,.75)'; // 큰 발자국
    g.beginPath(); g.ellipse(W / 2, H * .6, 70, 90, 0, 0, Math.PI * 2); g.fill();
    for (const a of [-.6, 0, .6]) { g.beginPath(); g.ellipse(W / 2 + Math.sin(a) * 110, H * .6 - Math.cos(a) * 120, 22, 50, a, 0, Math.PI * 2); g.fill(); }
  },
  ufo(g, W, H, p, r) {
    vgrad(g, W, H, ['#02040a', '#0c2a1a']);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(200,255,200,${r()})`; g.fillRect(r() * W, r() * H, 2, 2); }
    const beam = g.createLinearGradient(0, H * .35, 0, H);
    beam.addColorStop(0, 'rgba(160,255,140,.7)'); beam.addColorStop(1, 'rgba(160,255,140,0)');
    g.fillStyle = beam; g.beginPath(); g.moveTo(W / 2 - 40, H * .36); g.lineTo(W / 2 + 40, H * .36); g.lineTo(W / 2 + 180, H); g.lineTo(W / 2 - 180, H); g.fill();
    ball(g, W / 2, H * .3, 50, '#c8ffd0', '#2a6a3a');
    g.fillStyle = '#9aa0b0'; g.beginPath(); g.ellipse(W / 2, H * .34, 170, 36, 0, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#b6ff3b' : '#fff'; g.beginPath(); g.arc(W / 2 - 120 + i * 40, H * .345, 7, 0, Math.PI * 2); g.fill(); }
  },
};

// 포스터 한 장: 상징 그림 + 제목 + 연도 + 디카 날짜 도장
function paintPoster(item) {
  const W = 512, H = 640;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const r = rng(item.index * 13 + 5);
  MOTIFS[item.motif](g, W, H, item.hall.pal, r);
  g.shadowBlur = 0; g.globalAlpha = 1; g.lineCap = 'butt';
  for (let k = 0; k < 2200; k++) { g.fillStyle = `rgba(${r() < .5 ? '255,255,255' : '0,0,0'},${r() * .12})`; g.fillRect(r() * W, r() * H, 2, 2); }
  const vg = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(20,0,40,.5)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);

  // 영화 / 드라마 표시
  const isTV = item.kind === '드라마';
  const badge = isTV ? 'TV DRAMA' : 'MOVIE';
  g.font = '22px "Galmuri11", sans-serif'; g.textBaseline = 'middle';
  g.fillStyle = isTV ? '#b6ff3b' : '#ff5fb4';
  g.beginPath(); g.roundRect(22, 22, g.measureText(badge).width + 56, 40, 20); g.fill();
  g.fillStyle = '#1b1340';
  sparkle(g, 42, 42, 10, '#1b1340');
  g.fillText(badge, 60, 43);

  // 제목: 크롬 느낌 글씨 (너비에 맞게 크기 조절)
  let size = 86;
  g.font = `900 ${size}px "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`;
  while (g.measureText(item.title).width > W - 60 && size > 36) { size -= 4; g.font = `900 ${size}px "Malgun Gothic", "Apple SD Gothic Neo", sans-serif`; }
  const ty = H - 120;
  const tg = g.createLinearGradient(0, ty - size / 2, 0, ty + size / 2);
  tg.addColorStop(0, '#ffffff'); tg.addColorStop(.45, '#d6dcff'); tg.addColorStop(.5, '#6a5cb0'); tg.addColorStop(.56, '#ffffff'); tg.addColorStop(1, '#ffc6ea');
  g.textAlign = 'center'; g.lineJoin = 'round';
  g.lineWidth = 10; g.strokeStyle = '#1b1340'; g.strokeText(item.title, W / 2, ty);
  g.fillStyle = tg; g.fillText(item.title, W / 2, ty);

  // 디카 날짜 도장
  g.font = 'bold 34px "Courier New", monospace'; g.textAlign = 'right';
  g.shadowColor = '#ff7a1a'; g.shadowBlur = 10; g.fillStyle = '#ffa23a';
  g.fillText(`'${String(item.year).slice(2)} ★`, W - 26, H - 40); g.shadowBlur = 0;
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  return cv;
}

/* =========================================================
   2. 화면 요소
   ========================================================= */
const $ = (id) => document.getElementById(id);
const els = {
  loader: $('loader'), loaderBar: $('loaderBar'), loaderPct: $('loaderPct'), loaderText: $('loaderText'),
  canvas: $('room'), hero: $('hero'), hint: $('hint'), enter: $('enter'),
  whereHall: $('whereHall'), whereItem: $('whereItem'), progBar: $('progBar'), minimap: $('minimap'),
  info: $('info'), infoFile: $('infoFile'), infoNum: $('infoNum'), infoTitle: $('infoTitle'), infoOrig: $('infoOrig'), infoWho: $('infoWho'), infoDesc: $('infoDesc'),
  archive: $('archive'), about: $('about'), thumbs: $('thumbs'),
  arcImg: $('arcImg'), arcHall: $('arcHall'), arcNum: $('arcNum'), arcTitle: $('arcTitle'), arcOrig: $('arcOrig'), arcWho: $('arcWho'), arcDesc: $('arcDesc'),
};
$('arcTotal').textContent = TOTAL;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const overlays = [...document.querySelectorAll('.overlay')];
const anyOverlayOpen = () => overlays.some((o) => !o.hidden);

/* ---------- 좋아요 (이 브라우저에 저장) ---------- */
const like = $('like'), likeCount = $('likeCount');
let liked = localStorage.getItem('mr-liked') === '1';
const renderLike = () => { like.setAttribute('aria-pressed', liked); likeCount.textContent = 99 + (liked ? 1 : 0); like.firstChild.textContent = liked ? '♥ ' : '♡ '; };
renderLike();
like.addEventListener('click', () => {
  liked = !liked; localStorage.setItem('mr-liked', liked ? '1' : '0'); renderLike();
  like.classList.remove('pop'); void like.offsetWidth; like.classList.add('pop');
});

/* ---------- 마우스 반짝이 ---------- */
if (!reduceMotion) {
  let last = 0;
  addEventListener('pointermove', (e) => {
    const now = performance.now();
    if (now - last < 45 || e.pointerType !== 'mouse') return;
    last = now;
    const s = document.createElement('i');
    s.className = 'spark';
    s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
    s.style.setProperty('--c', ['#ff5fb4', '#39d2ff', '#b6ff3b', '#c79bff'][Math.floor(Math.random() * 4)]);
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 700);
  });
}

/* =========================================================
   3. 굽은 길 만들기
   길은 S자로 휘어지는 곡선이고, 그 위를 거리(s)로 걸어가요.
   ========================================================= */
const ROAD_W = 8, ROAD_H = 4.4;
const ctrl = [];
for (let i = 0; i < 13; i++) ctrl.push(new THREE.Vector3(Math.sin(i * .85) * 11, 0, -i * 12));
const curve = new THREE.CatmullRomCurve3(ctrl, false, 'centripetal');
const L = curve.getLength();

// 구간 나누기: 입구 → 한국관 → 중국관 → 미국관 → 체험존
const SEG = [];
{
  const parts = [[ENTRANCE, .06], [HALLS[0], .22], [HALLS[1], .22], [HALLS[2], .22], [EXP, .28]];
  let s = 0;
  parts.forEach(([zone, f]) => { SEG.push({ zone, s0: s, s1: s + f * L }); s += f * L; });
}
const zoneAt = (s) => SEG.find((g) => s >= g.s0 && s <= g.s1) || SEG[SEG.length - 1];
const segOf = (id) => SEG.find((g) => g.zone.id === id);

const _p = new THREE.Vector3(), _t = new THREE.Vector3();
function frameAt(s) { // 거리 s 지점의 위치(p), 진행 방향(t), 오른쪽 방향(r)
  const u = Math.min(1, Math.max(0, s / L));
  const p = curve.getPointAt(u, new THREE.Vector3());
  const t = curve.getTangentAt(u, new THREE.Vector3()).setY(0).normalize();
  const r = new THREE.Vector3(-t.z, 0, t.x);
  return { p, t, r };
}

// 작품 위치: 각 관 안에서 좌우 번갈아
ITEMS.forEach((it) => {
  const seg = segOf(it.hall.id);
  const len = seg.s1 - seg.s0;
  it.s = seg.s0 + 5 + it.k * ((len - 9) / 7);
  it.side = it.k % 2 === 0 ? -1 : 1;
});

// 체험 부스 위치
const KIOSKS = [
  { id: 'pager', name: '① 삐삐 해독기', color: '#b6ff3b' },
  { id: 'booth', name: '② 스티커 사진기', color: '#ff5fb4' },
  { id: 'tv', name: '③ 브라운관 TV', color: '#39d2ff' },
  { id: 'vhs', name: '④ 비디오 되감기', color: '#c79bff' },
];
{
  const seg = segOf('exp');
  KIOSKS.forEach((k, i) => { k.s = seg.s0 + 10 + i * ((seg.s1 - seg.s0 - 16) / 3); k.side = i % 2 === 0 ? -1 : 1; });
}

/* =========================================================
   4. 3D 장면
   ========================================================= */
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: els.canvas, antialias: true });
} catch (err) {
  $('nogl').hidden = false;
}

const scene = new THREE.Scene();
scene.background = new THREE.Color('#e9ddff');
scene.fog = new THREE.Fog('#e9ddff', 16, 52);
const camera = new THREE.PerspectiveCamera(62, 1, .1, 160);

function canvasTex(cv, repeatX = 1, repeatY = 1) {
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 8;
  return t;
}
function makeCanvas(w, h, draw) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h); return cv;
}

// 크롬이 비칠 무지갯빛 환경
function buildEnvironment() {
  const cv = makeCanvas(512, 256, (g, W, H) => {
    vgrad(g, W, H, ['#ffffff', '#ffd6ef', '#c9b6ff', '#7fe3ff', '#3b2a7a', '#ffb8e6']);
    for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(i * 90 + 20, 30, 26, 60); }
  });
  const tex = canvasTex(cv);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromEquirectangular(tex).texture;
  pm.dispose();
}

// 곡선을 따라가는 띠(바닥, 벽, 천장 모두 이걸로 만들어요)
// edges: [[오른쪽으로 떨어진 거리, 높이], [...]] 두 줄
function ribbon(s0, s1, edges, material, uScale = 1, vSpan = 1) {
  const n = Math.max(2, Math.ceil((s1 - s0) * 2));
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const s = s0 + (s1 - s0) * i / n;
    const { p, r } = frameAt(s);
    edges.forEach(([off, y], k) => {
      pos.push(p.x + r.x * off, y, p.z + r.z * off);
      uv.push(s / uScale, k ? vSpan : 0);
    });
    if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  scene.add(mesh);
  return mesh;
}

function wallCanvas(zone) {
  return makeCanvas(512, 512, (g, W, H) => {
    vgrad(g, W, H, zone.wall);
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2;
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, H); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(W, i * 64); g.stroke(); }
    const r = rng(zone.id.length * 7);
    for (let i = 0; i < 10; i++) sparkle(g, r() * W, r() * H * .45, 5 + r() * 10, 'rgba(255,255,255,.95)');
    if (zone.en) { // 벽 아래쪽에 관 이름을 흐리게
      g.font = '40px "Rubik Mono One", sans-serif'; g.fillStyle = 'rgba(255,255,255,.55)'; g.textAlign = 'center';
      g.fillText(zone.en, W / 2, H - 40);
    }
  });
}

function buildRoad() {
  const half = ROAD_W / 2;
  const chrome = new THREE.MeshStandardMaterial({ color: '#ffffff', metalness: 1, roughness: .08, side: THREE.DoubleSide });
  const tubeMat = new THREE.MeshBasicMaterial({ color: '#fff6fd', side: THREE.DoubleSide });
  const ceilMat = new THREE.MeshStandardMaterial({ color: '#f6efff', roughness: 1, side: THREE.DoubleSide });

  SEG.forEach(({ zone, s0, s1 }) => {
    // 바닥: 관마다 다른 색 체크
    const floorTex = canvasTex(makeCanvas(256, 256, (g) => {
      g.fillStyle = zone.floor[0]; g.fillRect(0, 0, 256, 256);
      g.fillStyle = zone.floor[1]; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128);
    }));
    ribbon(s0, s1, [[-half, 0], [half, 0]], new THREE.MeshStandardMaterial({ map: floorTex, roughness: .25, metalness: .2, side: THREE.DoubleSide }), 2, ROAD_W / 2);
    // 양쪽 벽
    const wallMat = new THREE.MeshStandardMaterial({ map: canvasTex(wallCanvas(zone)), roughness: .85, side: THREE.DoubleSide });
    for (const side of [-1, 1]) {
      ribbon(s0, s1, [[side * half, 0], [side * half, ROAD_H]], wallMat, 6, 1);
      ribbon(s0, s1, [[side * (half - .03), .5], [side * (half - .03), .6]], chrome, 1, 1); // 크롬 띠
      // 관 색깔 네온 띠
      ribbon(s0, s1, [[side * (half - .02), ROAD_H - .35], [side * (half - .02), ROAD_H - .28]],
        new THREE.MeshBasicMaterial({ color: zone.neon, side: THREE.DoubleSide }), 1, 1);
    }
    // 천장 + 형광등
    ribbon(s0, s1, [[-half, ROAD_H], [half, ROAD_H]], ceilMat, 1, 1);
    for (const x of [-1.6, 1.6]) ribbon(s0 + .5, s1 - .5, [[x - .09, ROAD_H - .03], [x + .09, ROAD_H - .03]], tubeMat, 1, 1);
  });

  // 관 사이 문(아치)과 간판
  SEG.slice(1).forEach(({ zone, s0 }) => buildGate(zone, s0));

  // 입구 뒤 벽, 끝 벽
  capWall(0, makeCanvas(512, 512, (g, W, H) => { vgrad(g, W, H, ENTRANCE.wall); }), false);
  capWall(L, makeCanvas(1024, 560, (g, W, H) => {
    vgrad(g, W, H, ['#6b4cf0', '#ff5fb4', '#ffb347']);
    g.textAlign = 'center';
    g.font = '120px "Rubik Mono One", "Arial Black", sans-serif';
    const tg = g.createLinearGradient(0, 160, 0, 330);
    tg.addColorStop(0, '#fff'); tg.addColorStop(.48, '#c9d4ff'); tg.addColorStop(.5, '#5a4c9c'); tg.addColorStop(.55, '#fff'); tg.addColorStop(1, '#ffb8e6');
    g.fillStyle = tg; g.strokeStyle = '#2a1466'; g.lineWidth = 4;
    g.fillText('HAPPY', W / 2, 220); g.strokeText('HAPPY', W / 2, 220);
    g.fillText('2000', W / 2, 360); g.strokeText('2000', W / 2, 360);
    g.font = '34px "Galmuri11", sans-serif'; g.fillStyle = '#fff';
    g.fillText('★ 관람해 주셔서 고마워요 ★', W / 2, 450);
    const r = rng(11);
    for (let i = 0; i < 30; i++) sparkle(g, r() * W, r() * H, 6 + r() * 16);
  }), true);

  scene.add(new THREE.HemisphereLight('#ffffff', '#d7b8ff', 1.6));
  const dir = new THREE.DirectionalLight('#ffffff', 1.1);
  dir.position.set(10, 20, 6); scene.add(dir);
}

// 길 방향을 바라보도록 물체를 놓는 도우미 (facingBack: 들어오는 사람 쪽을 봄)
function placeAcross(obj, s, facingBack = true) {
  const { p, t } = frameAt(s);
  obj.position.copy(p);
  obj.rotation.y = facingBack ? Math.atan2(-t.x, -t.z) : Math.atan2(t.x, t.z);
}

function capWall(s, cv, facingBack) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_W, ROAD_H), new THREE.MeshBasicMaterial({ map: canvasTex(cv) }));
  const g = new THREE.Group(); g.add(m); m.position.y = ROAD_H / 2;
  placeAcross(g, s, facingBack);
  scene.add(g);
}

function buildGate(zone, s) {
  const g = new THREE.Group();
  const neon = new THREE.MeshStandardMaterial({ color: zone.neon, emissive: zone.neon, emissiveIntensity: .6, metalness: .3, roughness: .2 });
  for (const x of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(.3, ROAD_H, .3), neon);
    pillar.position.set(x * (ROAD_W / 2 - .2), ROAD_H / 2, 0); g.add(pillar);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(ROAD_W, .3, .3), neon);
  beam.position.y = ROAD_H - .15; g.add(beam);
  const signCv = makeCanvas(1024, 256, (c, W, H) => {
    c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(8, 8, W - 16, H - 16, 60); c.fill();
    c.lineWidth = 12; c.strokeStyle = zone.neon; c.stroke();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '900 100px "Malgun Gothic", "Apple SD Gothic Neo", sans-serif'; c.fillStyle = '#1b1340';
    c.fillText(zone.name, W / 2, H * .42);
    c.font = '38px "Rubik Mono One", sans-serif'; c.fillStyle = zone.neon;
    c.fillText(zone.en || '', W / 2, H * .78);
    sparkle(c, 90, 128, 40, zone.neon); sparkle(c, W - 90, 128, 40, zone.neon);
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .9), new THREE.MeshBasicMaterial({ map: canvasTex(signCv), transparent: true }));
  sign.position.set(0, ROAD_H - .75, .18); g.add(sign);
  placeAcross(g, s, true);
  scene.add(g);
}

// 액자: 아이맥처럼 반투명한 색 플라스틱
const FRAME_COLORS = ['#00a3c4', '#ff7a1a', '#8a4fd8', '#7fd13b', '#ff3d6e', '#3ad6c4'];
const frames = [];
const pickables = [];
function wallMount(s, side, inset, y) { // 벽에 붙는 위치와 안쪽 방향
  const { p, r } = frameAt(s);
  const pos = p.clone().addScaledVector(r, side * (ROAD_W / 2 - inset)); pos.y = y;
  const inward = r.clone().multiplyScalar(-side);
  return { pos, inward };
}
function buildFrames(posters) {
  const frameGeo = new THREE.BoxGeometry(1.75, 2.15, .14);
  const photoGeo = new THREE.PlaneGeometry(1.42, 1.775);
  const innerGeo = new THREE.PlaneGeometry(1.56, 1.93);
  ITEMS.forEach((it, i) => {
    const { pos, inward } = wallMount(it.s, it.side, .1, 1.95);
    const group = new THREE.Group();
    group.position.copy(pos);
    group.lookAt(pos.clone().add(inward));

    group.add(new THREE.Mesh(frameGeo, new THREE.MeshPhysicalMaterial({
      color: FRAME_COLORS[i % FRAME_COLORS.length], transparent: true, opacity: .82,
      roughness: .12, metalness: 0, clearcoat: 1, clearcoatRoughness: .05,
    })));
    const inner = new THREE.Mesh(innerGeo, new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    inner.position.z = .072; group.add(inner);
    const photo = new THREE.Mesh(photoGeo, new THREE.MeshBasicMaterial({ map: canvasTex(posters[i]) }));
    photo.position.z = .075; photo.userData = { type: 'item', index: i };
    group.add(photo); pickables.push(photo);

    const label = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .26), new THREE.MeshBasicMaterial({
      map: canvasTex(makeCanvas(480, 104, (g, W, H) => {
        g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(2, 2, W - 4, H - 4, 24); g.fill();
        g.strokeStyle = it.hall.neon; g.lineWidth = 5; g.stroke();
        g.fillStyle = '#1b1340'; g.font = '32px "Galmuri11", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(`${it.title} · ${it.year}`, W / 2, H / 2 + 2);
      })), transparent: true,
    }));
    label.position.set(0, -1.36, .03); group.add(label);

    scene.add(group);
    frames.push({ group, inward, hover: 0 });
  });
}

/* ---------- 체험 부스 (3D) ---------- */
let tvTex = null, tvCv = null;
function buildKiosks() {
  const plastic = (c, o = 1) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .2, clearcoat: 1, transparent: o < 1, opacity: o });
  KIOSKS.forEach((k) => {
    const { pos, inward } = wallMount(k.s, k.side, 1.3, 0);
    const g = new THREE.Group();
    // 길 안쪽과 들어오는 사람 쪽 사이를 비스듬히 바라보게
    const back = frameAt(k.s).t.multiplyScalar(-1.1);
    g.position.copy(pos); g.lookAt(pos.clone().add(inward).add(back));
    const tag = (m) => { m.traverse((o) => { if (o.isMesh) { o.userData = { type: 'kiosk', id: k.id }; pickables.push(o); } }); return m; };

    // 받침대
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(.75, .85, .9, 32), plastic('#ffffff', .9));
    stand.position.y = .45; g.add(tag(stand));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.8, .04, 12, 48), new THREE.MeshBasicMaterial({ color: k.color }));
    ring.rotation.x = Math.PI / 2; ring.position.y = .9; g.add(ring);

    const obj = new THREE.Group(); obj.position.y = .9; g.add(obj);
    if (k.id === 'pager') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, .7, .3), plastic('#b6ff3b', .85));
      body.position.y = .5; body.rotation.x = -.25; obj.add(body);
      const lcd = new THREE.Mesh(new THREE.PlaneGeometry(.8, .3), new THREE.MeshBasicMaterial({ map: canvasTex(makeCanvas(256, 96, (c, W, H) => {
        c.fillStyle = '#a9c48a'; c.fillRect(0, 0, W, H); c.fillStyle = '#1d2b12'; c.font = 'bold 64px "Courier New", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('8282', W / 2, H / 2 + 4);
      })) }));
      lcd.position.set(0, .08, .151); body.add(lcd);
    } else if (k.id === 'booth') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.9, 1.1), plastic('#ff8cc8', .9));
      box.position.y = .95; obj.add(box);
      const curtain = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.3), new THREE.MeshBasicMaterial({ map: canvasTex(makeCanvas(128, 192, (c, W, H) => {
        for (let x = 0; x < W; x += 16) { c.fillStyle = x % 32 ? '#ffffff' : '#ffd1ec'; c.fillRect(x, 0, 16, H); }
        c.fillStyle = '#ff3d9e'; c.font = '28px sans-serif'; c.textAlign = 'center'; c.fillText('♥ ♥', W / 2, 40);
      })) }));
      curtain.position.set(0, .85, .551); obj.add(curtain);
    } else if (k.id === 'tv') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.05, 1), plastic('#d9d2e9'));
      box.position.y = .55; obj.add(box);
      tvCv = makeCanvas(160, 120, () => {}); tvTex = canvasTex(tvCv);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(.95, .72), new THREE.MeshBasicMaterial({ map: tvTex }));
      screen.position.set(-.1, .58, .501); obj.add(screen);
      for (const a of [-.5, .5]) {
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .8), new THREE.MeshStandardMaterial({ color: '#fff', metalness: 1, roughness: .1 }));
        ant.position.set(a * .4, 1.35, 0); ant.rotation.z = -a * .8; obj.add(ant);
      }
    } else if (k.id === 'vhs') {
      const tape = new THREE.Mesh(new THREE.BoxGeometry(1.5, .9, .25), plastic('#2b2540'));
      tape.position.y = .55; tape.rotation.x = -.15; obj.add(tape);
      const label = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .7), new THREE.MeshBasicMaterial({ map: canvasTex(makeCanvas(260, 140, (c, W, H) => {
        c.fillStyle = '#fffbe8'; c.fillRect(0, 0, W, 44); c.fillStyle = '#ff5fb4'; c.fillRect(0, 0, 12, 44);
        c.fillStyle = '#1b1340'; c.font = '22px "Galmuri11", sans-serif'; c.fillText('BE KIND, REWIND', 22, 30);
        c.fillStyle = 'rgba(200,190,255,.3)'; c.fillRect(30, 60, 200, 60);
        c.fillStyle = '#3a2a20'; c.beginPath(); c.arc(80, 90, 26, 0, 7); c.arc(180, 90, 18, 0, 7); c.fill();
      })), transparent: true }));
      label.position.z = .126; tape.add(label);
    }
    tag(obj);

    // 이름표
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .45), new THREE.MeshBasicMaterial({ map: canvasTex(makeCanvas(640, 160, (c, W, H) => {
      c.fillStyle = k.color; c.beginPath(); c.roundRect(4, 4, W - 8, H - 8, 50); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 8; c.stroke();
      c.fillStyle = '#1b1340'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '50px "Galmuri11", sans-serif'; c.fillText(k.name, W / 2, H * .42);
      c.font = '26px "Galmuri11", sans-serif'; c.fillText('클릭해서 체험하기!', W / 2, H * .78);
    })), transparent: true }));
    sign.position.y = 3.05; g.add(tag(sign));

    scene.add(g);
    k.group = g; k.obj = obj; k.inward = inward;
  });
}

// 천장에 떠 있는 크롬 장식들
/* ---------- 입구 문: 처음엔 닫혀 있다가 양쪽으로 열려요 ---------- */
const DOOR_S = 6.5;
const doors = { open: 0, target: 0, hinges: [] };
function buildDoors() {
  // 두 문짝에 걸쳐 그려지는 큰 그림 하나를 반씩 나눠 붙여요
  const art = makeCanvas(1024, 560, (g, W, H) => {
    vgrad(g, W, H, ['#efe4ff', '#c9b6ff', '#ffc6e6']);
    g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 2;
    for (let x = 0; x <= W; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y <= H; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    // 동그란 유리창
    for (const x of [W * .25, W * .75]) {
      const gr = g.createRadialGradient(x - 20, 130, 10, x, 150, 80);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(.5, '#9ff0ff'); gr.addColorStop(1, '#6b4cf0');
      g.fillStyle = gr; g.beginPath(); g.arc(x, 150, 74, 0, Math.PI * 2); g.fill();
      g.lineWidth = 10; g.strokeStyle = '#ffffff'; g.stroke();
    }
    // 가운데 이름
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '64px "Rubik Mono One", "Arial Black", sans-serif';
    const tg = g.createLinearGradient(0, 270, 0, 380);
    tg.addColorStop(0, '#fff'); tg.addColorStop(.47, '#c9d4ff'); tg.addColorStop(.5, '#5a4c9c'); tg.addColorStop(.56, '#fff'); tg.addColorStop(1, '#ffb8e6');
    g.lineWidth = 8; g.strokeStyle = '#2a1466'; g.lineJoin = 'round';
    for (const [t, y] of [['MILLENNIUM', 300], ['ROOM', 372]]) { g.strokeText(t, W / 2, y); g.fillStyle = tg; g.fillText(t, W / 2, y); }
    g.font = '30px "Galmuri11", sans-serif'; g.fillStyle = '#5a37e6';
    g.fillText('★ 80·90 명작 전시관 ★', W / 2, 440);
    // 하트 손잡이
    for (const x of [W / 2 - 34, W / 2 + 34]) { heartPath(g, x, 470, 40); g.fillStyle = '#ff5fb4'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke(); }
    // 가운데 틈
    g.fillStyle = 'rgba(90,55,200,.55)'; g.fillRect(W / 2 - 2, 0, 4, H);
    const r = rng(77);
    for (let i = 0; i < 24; i++) sparkle(g, r() * W, r() * H, 5 + r() * 12);
  });

  const frame = new THREE.Group();
  placeAcross(frame, DOOR_S, true);   // 문 앞면(+z)이 들어오는 사람을 봐요
  const half = ROAD_W / 2;
  const plastic = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .15, clearcoat: 1 });
  [-1, 1].forEach((side) => {
    const tex = canvasTex(art, .5, 1);
    tex.offset.x = side < 0 ? 0 : .5;
    const hinge = new THREE.Group();
    hinge.position.x = side * half;                    // 벽 쪽 경첩
    const panel = new THREE.Mesh(new THREE.BoxGeometry(half, ROAD_H, .12), [
      plastic, plastic, plastic, plastic,
      new THREE.MeshStandardMaterial({ map: tex, roughness: .35, metalness: .1 }),
      plastic,
    ]);
    panel.position.set(-side * half / 2, ROAD_H / 2, 0);
    hinge.add(panel);
    hinge.userData.side = side;
    frame.add(hinge);
    doors.hinges.push(hinge);
  });
  scene.add(frame);
}
function updateDoors(k) {
  doors.open += (doors.target - doors.open) * k * .55;
  // 왼쪽 문은 +, 오른쪽 문은 - 방향으로 돌아서 안쪽(멀어지는 쪽)으로 열려요
  doors.hinges.forEach((h) => { h.rotation.y = -h.userData.side * doors.open * 1.65; });
}

const floaters = [];
function buildFloaters() {
  const chrome = new THREE.MeshStandardMaterial({ color: '#ffffff', metalness: 1, roughness: .06 });
  const pinkChrome = new THREE.MeshStandardMaterial({ color: '#ffb8e6', metalness: 1, roughness: .1 });
  const starShape = new THREE.Shape();
  for (let k = 0; k < 10; k++) {
    const a = k / 10 * Math.PI * 2 + Math.PI / 2, r = k % 2 ? .16 : .38;
    k ? starShape.lineTo(Math.cos(a) * r, Math.sin(a) * r) : starShape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const starGeo = new THREE.ExtrudeGeometry(starShape, { depth: .1, bevelEnabled: true, bevelThickness: .05, bevelSize: .04, bevelSegments: 3 });
  starGeo.center();
  const geos = [starGeo, new THREE.TorusGeometry(.3, .1, 20, 48), new THREE.SphereGeometry(.28, 32, 16), new THREE.TorusKnotGeometry(.22, .07, 90, 12)];
  const count = Math.floor(L / 5);
  for (let i = 0; i < count; i++) {
    const s = 3 + i * 5;
    const { p, r } = frameAt(s);
    const m = new THREE.Mesh(geos[i % geos.length], i % 3 ? chrome : pinkChrome);
    m.position.copy(p).addScaledVector(r, (i % 2 ? 1 : -1) * (.5 + (i % 3) * .4));
    m.position.y = 3.2 + (i % 4) * .15;
    m.userData.phase = i * 1.3; m.userData.y = m.position.y;
    scene.add(m); floaters.push(m);
  }

  // 떠다니는 반짝이 가루
  const n = 900, pos = new Float32Array(n * 3), rr = rng(42);
  for (let i = 0; i < n; i++) {
    const { p, r } = frameAt(rr() * L);
    const off = (rr() - .5) * ROAD_W * .9;
    pos[i * 3] = p.x + r.x * off; pos[i * 3 + 1] = rr() * ROAD_H; pos[i * 3 + 2] = p.z + r.z * off;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dot = canvasTex(makeCanvas(64, 64, (g) => sparkle(g, 32, 32, 30)));
  const dust = new THREE.Points(geo, new THREE.PointsMaterial({ size: .12, map: dot, transparent: true, depthWrite: false }));
  scene.add(dust); scene.userData.dust = dust;
}

/* =========================================================
   5. 미니맵
   ========================================================= */
const mm = { pts: [], scale: 1, ox: 0, oy: 0 };
function buildMinimap() {
  const c = els.minimap, g = c.getContext('2d');
  const N = 160;
  for (let i = 0; i <= N; i++) { const s = (i / N) * L; const { p } = frameAt(s); mm.pts.push({ s, x: p.x, z: p.z }); }
  const xs = mm.pts.map((q) => q.x), zs = mm.pts.map((q) => q.z);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
  mm.scale = (c.height - 40) / Math.max(maxX - minX, maxZ - minZ);
  mm.ox = (c.width - (maxX - minX) * mm.scale) / 2 - minX * mm.scale;
  mm.oy = (c.height - (maxZ - minZ) * mm.scale) / 2 - minZ * mm.scale;
  mm.base = document.createElement('canvas'); mm.base.width = c.width; mm.base.height = c.height;
  const b = mm.base.getContext('2d');
  b.lineCap = 'round'; b.lineJoin = 'round';
  SEG.forEach(({ zone, s0, s1 }) => {
    b.strokeStyle = zone.neon; b.lineWidth = 16; b.shadowColor = zone.neon; b.shadowBlur = 10;
    b.beginPath();
    mm.pts.filter((q) => q.s >= s0 - 1 && q.s <= s1 + 1).forEach((q, i) => { const [x, y] = mmXY(q.x, q.z); i ? b.lineTo(x, y) : b.moveTo(x, y); });
    b.stroke();
  });
  b.shadowBlur = 0;
}
const mmXY = (x, z) => [x * mm.scale + mm.ox, z * mm.scale + mm.oy];
function drawMinimap(s) {
  const c = els.minimap, g = c.getContext('2d');
  g.clearRect(0, 0, c.width, c.height);
  g.drawImage(mm.base, 0, 0);
  const { p, t } = frameAt(s);
  const [x, y] = mmXY(p.x, p.z);
  g.save(); g.translate(x, y); g.rotate(Math.atan2(t.z, t.x) + Math.PI / 2 - state.yaw);
  g.fillStyle = '#fff'; g.strokeStyle = '#1b1340'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(0, -18); g.lineTo(12, 12); g.lineTo(-12, 12); g.closePath(); g.fill(); g.stroke();
  g.restore();
}
els.minimap.addEventListener('click', (e) => {
  const rect = els.minimap.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width * els.minimap.width;
  const y = (e.clientY - rect.top) / rect.height * els.minimap.height;
  let best = mm.pts[0], bd = Infinity;
  mm.pts.forEach((q) => { const [qx, qy] = mmXY(q.x, q.z); const d = (qx - x) ** 2 + (qy - y) ** 2; if (d < bd) { bd = d; best = q; } });
  goTo(best.s);
});

/* =========================================================
   6. 걸어다니기 / 작품 다가가기
   ========================================================= */
const S_MIN = 2, S_MAX = L - 3.5;
const state = {
  s: S_MIN, targetS: S_MIN, yaw: 0, targetYaw: 0,
  focus: -1,           // 지금 보고 있는 작품 번호 (-1: 돌아다니는 중)
  pos: new THREE.Vector3(), look: new THREE.Vector3(),
  started: false,
};
const clampS = (s) => Math.min(S_MAX, Math.max(S_MIN, s));

function startWalking() {
  if (state.started) return;
  state.started = true;
  doors.target = 1;
  els.hero.classList.add('gone');
}
function goTo(s) {
  unfocus(); startWalking();
  state.targetS = clampS(s); state.targetYaw = 0;
}

function focusOn(i) {
  if (i < 0 || i >= TOTAL) return;
  startWalking();
  state.focus = i; escapePush = 0;
  const it = ITEMS[i];
  els.infoFile.textContent = `${it.kind === '영화' ? 'MOVIE' : 'TV'}_${it.year}.avi`;
  els.infoNum.innerHTML = `<span class="hall-tag" style="background:${it.hall.neon}">${it.hall.name}</span>${it.year} · ${it.kind} · ${pad(it.k + 1)} / 08`;
  els.infoTitle.textContent = it.title;
  els.infoOrig.textContent = it.orig;
  els.infoOrig.hidden = !it.orig;
  els.infoWho.textContent = it.who;
  els.infoDesc.textContent = it.desc;
  els.info.hidden = false;
  els.hint.classList.add('gone');
  state.targetS = clampS(it.s - 2.2);
  state.targetYaw = 0;
}
function unfocus() {
  if (state.focus < 0) return;
  state.focus = -1;
  els.info.hidden = true;
}
$('infoClose').addEventListener('click', unfocus);
$('infoPrev').addEventListener('click', () => focusOn((state.focus - 1 + TOTAL) % TOTAL));
$('infoNext').addEventListener('click', () => focusOn((state.focus + 1) % TOTAL));
els.enter.addEventListener('click', () => goTo(segOf('korea').s0 + 2));

/* ---------- 입력: 휠, 드래그, 키보드 ---------- */
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let drag = null, hovered = -1, escapePush = 0;

function moveBy(ds) {
  if (anyOverlayOpen()) return;
  if (state.focus >= 0) { // 작품을 보는 중엔 충분히 밀어야 빠져나와요
    escapePush += Math.abs(ds);
    if (escapePush < 3) return;
    unfocus();
  }
  startWalking();
  state.targetS = clampS(state.targetS + ds);
}

els.canvas.addEventListener('wheel', (e) => { e.preventDefault(); moveBy(e.deltaY * .02); }, { passive: false });
els.canvas.addEventListener('pointerdown', (e) => {
  drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false, id: e.pointerId };
  els.canvas.setPointerCapture(e.pointerId);
});
els.canvas.addEventListener('pointermove', (e) => {
  if (drag && drag.id === e.pointerId) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) {
      drag.moved = true; els.canvas.classList.add('dragging');
      if (state.focus < 0) state.targetYaw = Math.max(-1.2, Math.min(1.2, state.targetYaw + dx * .004));
      moveBy(-dy * .05);
    }
    return;
  }
  const hit = pick(e);
  els.canvas.classList.toggle('pointing', !!hit);
  hovered = hit && hit.type === 'item' ? hit.index : -1;
  hoveredKiosk = hit && hit.type === 'kiosk' ? hit.id : null;
});
let hoveredKiosk = null;
els.canvas.addEventListener('pointerup', (e) => {
  if (!drag) return;
  const wasClick = !drag.moved;
  drag = null; els.canvas.classList.remove('dragging');
  if (!wasClick) return;
  const hit = pick(e);
  if (hit && hit.type === 'item') hit.index === state.focus ? unfocus() : focusOn(hit.index);
  else if (hit && hit.type === 'kiosk') openKiosk(hit.id);
  else unfocus();
});
els.canvas.addEventListener('pointercancel', () => { drag = null; els.canvas.classList.remove('dragging'); });

function pick(e) {
  if (!renderer) return null;
  const rect = els.canvas.getBoundingClientRect();
  pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(pickables, false);
  return hits.length && hits[0].distance < 16 ? hits[0].object.userData : null;
}

addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { anyOverlayOpen() ? closeOverlays() : unfocus(); return; }
  if (anyOverlayOpen()) {
    if (!els.archive.hidden && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) showArchive(arcIndex + (e.key === 'ArrowLeft' ? -1 : 1));
    return;
  }
  if (state.focus >= 0 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    focusOn((state.focus + (e.key === 'ArrowLeft' ? -1 : 1) + TOTAL) % TOTAL); return;
  }
  if (e.key === 'ArrowUp' || e.key === 'w') moveBy(2);
  if (e.key === 'ArrowDown' || e.key === 's') moveBy(-2);
  if (e.key === 'ArrowLeft' || e.key === 'a') state.targetYaw = Math.min(1.2, state.targetYaw + .2);
  if (e.key === 'ArrowRight' || e.key === 'd') state.targetYaw = Math.max(-1.2, state.targetYaw - .2);
});

/* ---------- 매 프레임 ---------- */
const clock = new THREE.Clock();
const wantPos = new THREE.Vector3(), wantLook = new THREE.Vector3();
let lastLabel = '', tvFrame = 0;

function tick() {
  const dt = Math.min(clock.getDelta(), .05);
  const t = clock.elapsedTime;
  const k = reduceMotion ? 1 : 1 - Math.pow(.0015, dt);   // 부드럽게 따라가는 정도

  updateDoors(k);
  // 문이 충분히 열리기 전에는 문 앞에서 기다려요
  const limit = doors.open < .8 ? DOOR_S - 1.2 : S_MAX;
  state.s += (Math.min(state.targetS, limit) - state.s) * k;
  state.yaw += (state.targetYaw - state.yaw) * k;

  if (state.focus >= 0) {
    const f = frames[state.focus];
    const c = f.group.position;
    wantPos.copy(c).addScaledVector(f.inward, 2.4); wantPos.y = 1.9;
    wantLook.copy(c);
  } else {
    const { p, t: tan } = frameAt(state.s);
    const bob = reduceMotion ? 0 : Math.sin(t * 1.6) * .02;
    wantPos.set(p.x, 1.65 + bob, p.z);
    const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
    const dx = tan.x * cy + tan.z * sy, dz = -tan.x * sy + tan.z * cy; // 진행 방향을 고개만큼 돌림
    wantLook.set(p.x + dx * 5, 1.6, p.z + dz * 5);
  }
  if (!state.pos.lengthSq()) { state.pos.copy(wantPos); state.look.copy(wantLook); }
  state.pos.lerp(wantPos, k);
  state.look.lerp(wantLook, k);
  camera.position.copy(state.pos);
  camera.lookAt(state.look);

  // 액자가 마우스에 살짝 반응
  frames.forEach((f, i) => {
    const want = i === hovered || i === state.focus ? 1 : 0;
    f.hover += (want - f.hover) * Math.min(1, dt * 10);
    f.group.scale.setScalar(1 + f.hover * .04);
  });

  if (!reduceMotion) {
    floaters.forEach((m) => {
      m.rotation.y = t * .6 + m.userData.phase;
      m.rotation.x = Math.sin(t * .5 + m.userData.phase) * .4;
      m.position.y = m.userData.y + Math.sin(t * 1.2 + m.userData.phase) * .12;
    });
    scene.userData.dust.position.y = Math.sin(t * .3) * .15;
    KIOSKS.forEach((kk, i) => {
      kk.obj.rotation.y = Math.sin(t * .8 + i) * .25 + (hoveredKiosk === kk.id ? Math.sin(t * 8) * .05 : 0);
    });
  }

  // 체험존 TV 화면: 가까이 있을 때만 지지직
  if (tvCv && state.s > segOf('exp').s0 - 10 && (tvFrame++ % 3 === 0)) {
    drawStatic(tvCv.getContext('2d'), tvCv.width, tvCv.height, t);
    tvTex.needsUpdate = true;
  }

  // 위치 표시
  const zone = zoneAt(state.s).zone;
  let label = '';
  if (state.focus >= 0) label = `${ITEMS[state.focus].title} (${ITEMS[state.focus].year})`;
  else if (zone.items) {
    const near = ITEMS.filter((it) => it.hall === zone).reduce((a, b) => (Math.abs(b.s - state.s - 2.2) < Math.abs(a.s - state.s - 2.2) ? b : a));
    label = `${pad(near.k + 1)} / 08 · ${near.title}`;
  } else label = zone.id === 'exp' ? '부스를 클릭해서 체험해 보세요' : '어서 오세요!';
  const key = zone.name + label;
  if (key !== lastLabel) {
    lastLabel = key;
    els.whereHall.textContent = zone.name;
    els.whereHall.style.color = zone.neon === '#ffb800' ? '#c98a00' : zone.neon;
    els.whereItem.textContent = label;
    menuBtns.forEach((b) => b.classList.toggle('on', b.dataset.go === zone.id));
  }
  els.progBar.style.width = `${((state.s - S_MIN) / (S_MAX - S_MIN)) * 100}%`;
  drawMinimap(state.s);
  if (state.started && state.s > S_MIN + 4) els.hint.classList.add('gone');

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w < h ? 78 : 62;   // 세로 화면에선 시야를 넓게
  camera.updateProjectionMatrix();
}

/* =========================================================
   7. 메뉴 / 아카이브 / 소개
   ========================================================= */
let posterURLs = [];
let arcIndex = 0;
const menuBtns = [...document.querySelectorAll('.menu button')];

function closeOverlays() {
  overlays.forEach((o) => { o.hidden = true; });
  stopCamera(); stopTV(); stopRewind();
}
function openOverlay(el) { closeOverlays(); unfocus(); el.hidden = false; el.querySelector('.x')?.focus(); }

function showArchive(i) {
  arcIndex = (i + TOTAL) % TOTAL;
  const it = ITEMS[arcIndex];
  els.arcImg.src = posterURLs[arcIndex];
  els.arcImg.alt = `${it.title} 상징 그림`;
  els.arcHall.textContent = `${it.hall.name} · ${it.year} · ${it.kind}`;
  els.arcNum.textContent = pad(arcIndex + 1);
  els.arcTitle.textContent = it.title;
  els.arcOrig.textContent = it.orig; els.arcOrig.hidden = !it.orig;
  els.arcWho.textContent = it.who;
  els.arcDesc.textContent = it.desc;
  els.thumbs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-current', Number(b.dataset.i) === arcIndex));
}
function buildThumbs() {
  els.thumbs.innerHTML = '';
  HALLS.forEach((hall) => {
    const box = document.createElement('div');
    box.className = 'thumb-group'; box.style.setProperty('--c', hall.neon);
    box.innerHTML = `<h3>${hall.name} <small>${hall.en}</small></h3>`;
    const ul = document.createElement('ul'); ul.className = 'thumbs';
    ITEMS.filter((it) => it.hall === hall).forEach((it) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.i = it.index; b.setAttribute('aria-label', `${it.title} (${it.year})`);
      const img = document.createElement('img'); img.src = posterURLs[it.index]; img.alt = '';
      b.appendChild(img);
      b.addEventListener('click', () => showArchive(it.index));
      li.appendChild(b); ul.appendChild(li);
    });
    box.appendChild(ul); els.thumbs.appendChild(box);
  });
}
$('arcPrev').addEventListener('click', () => showArchive(arcIndex - 1));
$('arcNext').addEventListener('click', () => showArchive(arcIndex + 1));
$('arcGo').addEventListener('click', () => { closeOverlays(); if (renderer) focusOn(arcIndex); });

menuBtns.forEach((b) => b.addEventListener('click', () => {
  const go = b.dataset.go;
  if (go === 'archive') {
    const start = state.focus >= 0 ? state.focus : 0;
    openOverlay(els.archive); showArchive(start);
  } else if (go === 'about') openOverlay(els.about);
  else { closeOverlays(); goTo(segOf(go).s0 + 2); }
}));
document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeOverlays));
overlays.forEach((o) => o.addEventListener('click', (e) => { if (e.target === o) closeOverlays(); }));
$('logo').addEventListener('click', (e) => {
  e.preventDefault(); closeOverlays(); unfocus();
  state.targetS = S_MIN; state.targetYaw = 0;
  state.started = false; doors.target = 0; els.hero.classList.remove('gone'); els.hint.classList.remove('gone');
});

/* =========================================================
   8. 체험존
   ========================================================= */
function openKiosk(id) {
  const k = KIOSKS.find((q) => q.id === id);
  state.targetS = clampS(k.s - 2.5);
  openOverlay($('xp-' + id));
  if (id === 'tv') startTV();
  if (id === 'vhs' && !vhs.title) newTape();
}

/* ---------- ① 삐삐 해독기 ---------- */
const PAGER_CODES = [
  ['8282', '빨리빨리! 급한 일이야'],
  ['1004', '너는 나의 천사'],
  ['486', '사랑해 (글자 획 수 4·8·6)'],
  ['1010235', '열렬히 사모해'],
];
const pagerLcd = $('pagerLcd'), pagerMsg = $('pagerMsg'), pagerEl = $('pager');
let pagerInput = '';
$('codeList').innerHTML = PAGER_CODES.map(([c, m]) => `<li><b>${c}</b> ${m.split(' (')[0]}</li>`).join('');
['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].forEach((key) => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = key === '#' ? '전송' : key === '*' ? '지움' : key;
  b.dataset.key = key;
  if (key === '#') b.className = 'send';
  b.addEventListener('click', () => pagerKey(key));
  $('keypad').appendChild(b);
});
function pagerKey(key) {
  if (key === '*') { pagerInput = ''; pagerLcd.textContent = '- - - -'; pagerMsg.textContent = '지웠어요. 다시 눌러 보세요.'; return; }
  if (key === '#') {
    if (!pagerInput) { pagerMsg.textContent = '숫자를 먼저 눌러 주세요.'; return; }
    const hit = PAGER_CODES.find(([c]) => c === pagerInput);
    pagerEl.classList.remove('buzz'); void pagerEl.offsetWidth; pagerEl.classList.add('buzz');
    if (hit) pagerMsg.innerHTML = `삐삐삐! <b>${hit[0]}</b> = “${hit[1]}”`;
    else if (pagerInput.length >= 7) pagerMsg.textContent = '삐삐삐! 전화번호가 왔어요. 공중전화로 달려가세요 ☎';
    else pagerMsg.textContent = '처음 보는 암호예요… 친구만 아는 암호일지도?';
    pagerInput = '';
    return;
  }
  if (pagerInput.length >= 12) return;
  pagerInput += key;
  pagerLcd.textContent = pagerInput;
  pagerMsg.innerHTML = '다 눌렀으면 <b>#</b> 으로 보내요.';
}

/* ---------- ② 스티커 사진기 ---------- */
const cam = $('cam'), strip = $('strip'), saveStrip = $('saveStrip');
let camStream = null, boothFrame = 'heart', shooting = false;
$('framePick').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  boothFrame = b.dataset.frame;
  $('framePick').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
});
$('camOn').addEventListener('click', async () => {
  if (camStream) { stopCamera(); return; }
  try {
    camStream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 }, audio: false });
    cam.srcObject = camStream; await cam.play();
    $('camOff').hidden = true; $('camOn').textContent = '카메라 끄기';
  } catch (err) {
    $('camOff').innerHTML = '카메라를 켤 수 없어요.<br>카메라 없이 찍으면 스마일 친구가 대신 찍혀요 :)';
  }
});
function stopCamera() {
  if (camStream) camStream.getTracks().forEach((tr) => tr.stop());
  camStream = null; cam.srcObject = null;
  $('camOff').hidden = false; $('camOn').textContent = '카메라 켜기';
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function grabShot(n) { // 한 컷 (320×240)
  const c = makeCanvas(320, 240, () => {});
  const g = c.getContext('2d');
  if (camStream && cam.videoWidth) {
    g.save(); g.translate(320, 0); g.scale(-1, 1); g.drawImage(cam, 0, 0, 320, 240); g.restore();
  } else { // 카메라가 없으면 스마일 친구
    vgrad(g, 320, 240, ['#ffd1ec', '#c79bff']);
    const faces = [[.2, .3], [-.2, .2], [.1, -.3], [0, 0]][n];
    ball(g, 160 + faces[0] * 60, 130, 70, '#fff36b', '#ffb800');
    g.fillStyle = '#2a1a00';
    g.beginPath(); g.arc(135 + faces[0] * 60, 115, 8, 0, 7); g.arc(185 + faces[0] * 60, 115, 8, 0, 7); g.fill();
    g.lineWidth = 6; g.strokeStyle = '#2a1a00'; g.beginPath(); g.arc(160 + faces[0] * 60, 135, 34, .2 * Math.PI, .8 * Math.PI); g.stroke();
  }
  return c;
}
function decorate(g, W, H) { // 프레임 꾸미기
  const r = rng(Date.now() % 1000);
  if (boothFrame === 'heart') {
    vgrad(g, W, H, ['#ffd1ec', '#ff8cc8']);
  } else if (boothFrame === 'star') {
    vgrad(g, W, H, ['#1b1340', '#6b4cf0']);
  } else {
    vgrad(g, W, H, ['#9ff0ff', '#b6ff3b']);
  }
  return r;
}
function stickers(g, W, H, r) {
  for (let i = 0; i < 16; i++) {
    const x = r() * W, y = r() * H, s = 10 + r() * 18;
    if (boothFrame === 'heart') { heartPath(g, x, y, s * 1.6); g.fillStyle = i % 2 ? '#ff3d9e' : '#fff'; g.fill(); }
    else if (boothFrame === 'star') sparkle(g, x, y, s, i % 2 ? '#fff36b' : '#fff');
    else { g.strokeStyle = i % 2 ? '#6b4cf0' : '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, s * .7, 0, 7); g.stroke(); }
  }
}
$('shoot').addEventListener('click', async () => {
  if (shooting) return;
  shooting = true; saveStrip.hidden = true;
  const shots = [];
  const count = $('boothCount'), flash = $('flash');
  for (let n = 0; n < 4; n++) {
    for (let c = 3; c > 0; c--) { count.textContent = c; await wait(reduceMotion ? 200 : 600); }
    count.textContent = '';
    flash.classList.remove('on'); void flash.offsetWidth; flash.classList.add('on');
    shots.push(grabShot(n));
    await wait(300);
  }
  // 2×2 스티커 사진 만들기
  const g = strip.getContext('2d'), W = strip.width, H = strip.height;
  const r = decorate(g, W, H);
  shots.forEach((s, n) => {
    const x = 24 + (n % 2) * 222, y = 80 + Math.floor(n / 2) * 230;
    g.fillStyle = '#fff'; g.fillRect(x - 6, y - 6, 216, 166);
    g.drawImage(s, x, y, 204, 154);
  });
  stickers(g, W, H, r);
  g.textAlign = 'center';
  g.font = '34px "Rubik Mono One", sans-serif'; g.fillStyle = '#fff'; g.strokeStyle = '#1b1340'; g.lineWidth = 5;
  g.strokeText('BEST FRIENDS', W / 2, 54); g.fillText('BEST FRIENDS', W / 2, 54);
  g.font = '26px "Galmuri11", sans-serif'; g.fillStyle = '#1b1340';
  g.fillText('♥ 우정 영원히 ♥', W / 2, H - 80);
  g.font = 'bold 30px "Courier New", monospace'; g.fillStyle = '#ff7a1a'; g.shadowColor = '#ff7a1a'; g.shadowBlur = 8;
  g.fillText("'00 01 01", W / 2, H - 34); g.shadowBlur = 0;
  saveStrip.href = strip.toDataURL('image/png');
  saveStrip.hidden = false;
  shooting = false;
});

/* ---------- ③ 브라운관 TV ---------- */
const tvScreen = $('tvScreen'), tvCtx = tvScreen.getContext('2d');
const CHANNELS = [
  { name: '지지직…', draw: (g, W, H, t) => drawStatic(g, W, H, t) },
  { name: '화면 조정 시간', draw: drawBars },
  { name: '한국관 명작 극장', hall: HALLS[0] },
  { name: '중국관 명작 극장', hall: HALLS[1] },
  { name: '미국관 명작 극장', hall: HALLS[2] },
];
let tvCh = 2, tvRAF = 0, tvSwitchT = 0, tvKnobDeg = 0, posterImgs = [];
function drawStatic(g, W, H) {
  const img = g.createImageData(W, H);
  for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0);
}
function drawBars(g, W, H) {
  ['#c0c0c0', '#c0c000', '#00c0c0', '#00c000', '#c000c0', '#c00000', '#0000c0'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * W / 7, 0, W / 7 + 1, H * .7); });
  vgrad(g, W, H * .3, ['#111', '#333'], 0, H * .7);
  g.fillStyle = '#fff'; g.font = '22px "Galmuri11", sans-serif'; g.textAlign = 'center'; g.fillText('지금은 화면 조정 시간입니다', W / 2, H * .87);
}
function drawProgram(g, W, H, t, hall) {
  const list = ITEMS.filter((it) => it.hall === hall);
  const it = list[Math.floor(t / 2.5) % list.length];
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const img = posterImgs[it.index];
  if (img) g.drawImage(img, (W - H * .8) / 2, 0, H * .8, H);
  g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, H - 54, W, 54);
  g.fillStyle = '#fff'; g.font = '20px "Galmuri11", sans-serif'; g.textAlign = 'left';
  g.fillText(`▶ ${it.title} (${it.year})`, 14, H - 22);
  g.fillStyle = '#b6ff3b'; g.textAlign = 'right'; g.font = 'bold 26px "Courier New", monospace';
  g.fillText(`CH ${tvCh}`, W - 14, 34);
}
function tvLoop() {
  const t = performance.now() / 1000;
  const W = tvScreen.width, H = tvScreen.height;
  if (t - tvSwitchT < .35) drawStatic(tvCtx, W, H);          // 채널 바뀔 때 잠깐 지지직
  else {
    const ch = CHANNELS[tvCh];
    ch.hall ? drawProgram(tvCtx, W, H, t, ch.hall) : ch.draw(tvCtx, W, H, t);
  }
  tvCtx.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < H; y += 3) tvCtx.fillRect(0, y, W, 1);
  tvRAF = requestAnimationFrame(tvLoop);
}
function startTV() { cancelAnimationFrame(tvRAF); tvSwitchT = performance.now() / 1000; tvLoop(); updateTVLabel(); }
function stopTV() { cancelAnimationFrame(tvRAF); tvRAF = 0; }
function updateTVLabel() { $('tvCh').textContent = `CH ${tvCh}`; $('tvGuide').textContent = `지금 채널: ${CHANNELS[tvCh].name}`; }
$('tvKnob').addEventListener('click', () => {
  tvCh = (tvCh + 1) % CHANNELS.length;
  tvKnobDeg += 72; $('tvKnob').style.transform = `rotate(${tvKnobDeg}deg)`;
  tvSwitchT = performance.now() / 1000; updateTVLabel();
});

/* ---------- ④ 비디오 되감기 ---------- */
const vhs = { title: '', p: 0, holding: false, raf: 0 };
const vhsBar = $('vhsBar'), vhsMsg = $('vhsMsg'), reelL = $('reelL'), reelR = $('reelR');
function newTape() {
  const it = ITEMS[Math.floor(Math.random() * TOTAL)];
  vhs.title = it.title; vhs.p = 0;
  $('vhsLabel').textContent = `📼 ${it.title} (${it.year})`;
  renderTape();
}
function renderTape() {
  vhsBar.style.width = vhs.p + '%';
  // 되감을수록 왼쪽 릴에 테이프가 감겨요
  reelL.style.setProperty('--size', 34 + vhs.p * .44 + 'px');
  reelR.style.setProperty('--size', 78 - vhs.p * .44 + 'px');
  if (vhs.p >= 100) { vhsMsg.textContent = 'BE KIND, REWIND ✓ 반납 완료!'; vhsMsg.classList.add('done'); }
  else { vhsMsg.textContent = `되감기 ${Math.floor(vhs.p)}%`; vhsMsg.classList.remove('done'); }
}
function rewindLoop() {
  if (!vhs.holding) return;
  vhs.p = Math.min(100, vhs.p + .7);
  renderTape();
  if (vhs.p >= 100) { stopRewind(); return; }
  vhs.raf = requestAnimationFrame(rewindLoop);
}
function startRewind() {
  if (vhs.p >= 100) return;
  vhs.holding = true; reelL.classList.add('spin'); reelR.classList.add('spin');
  cancelAnimationFrame(vhs.raf); rewindLoop();
}
function stopRewind() {
  vhs.holding = false; cancelAnimationFrame(vhs.raf);
  reelL.classList.remove('spin'); reelR.classList.remove('spin');
}
const holdBtn = $('vhsHold');
holdBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); startRewind(); });
['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => holdBtn.addEventListener(ev, stopRewind));
holdBtn.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); startRewind(); } });
holdBtn.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') stopRewind(); });
$('vhsNew').addEventListener('click', () => { stopRewind(); newTape(); });

/* =========================================================
   9. 시작: 포스터를 한 장씩 그리면서 로딩 막대 채우기
   ========================================================= */
const nextFrame = () => new Promise((r) => setTimeout(r, 0)); // 탭이 뒤에 있어도 로딩이 멈추지 않게
async function boot() {
  await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))]);
  const posters = [];
  for (let i = 0; i < TOTAL; i++) {
    posters.push(paintPoster(ITEMS[i]));
    const pct = Math.round(((i + 1) / TOTAL) * 85);
    els.loaderBar.style.width = pct + '%'; els.loaderPct.textContent = pct + '%';
    els.loaderText.textContent = `포스터 거는 중… ${ITEMS[i].title}`;
    await nextFrame();
  }
  posterImgs = posters;
  posterURLs = posters.map((cv) => cv.toDataURL('image/jpeg', .88));
  buildThumbs();

  if (renderer) {
    els.loaderText.textContent = '굽은 길에 조명 켜는 중…';
    await nextFrame();
    buildEnvironment(); buildRoad(); buildDoors(); buildFrames(posters); buildKiosks(); buildFloaters(); buildMinimap();
    resize(); addEventListener('resize', resize);
    requestAnimationFrame(tick);
  } else {
    els.hero.classList.add('gone'); els.hint.hidden = true; $('where').hidden = true;
    els.archive.hidden = false; showArchive(0);
  }
  els.loaderBar.style.width = '100%'; els.loaderPct.textContent = '100%';
  await nextFrame();
  setTimeout(() => els.loader.classList.add('done'), 250);
}
boot();
