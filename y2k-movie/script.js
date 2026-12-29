// ===== 기분극장 99: 바탕화면 스크립트 =====

// ===== 영화 정보 =====
// 소개 글은 스포일러 없이 새로 쓴 3문장이에요. 영화 대사는 넣지 않았어요.
// 확실하지 않은 정보는 지어내지 않고 "확인 필요"라고 적었어요.
const MOVIES = [
  {
    id: 'jeopsok',
    icon: 'monitor',
    title: '접속',
    year: 1997,
    director: '장윤현',
    cast: '한석규, 전도연',
    genre: '멜로, 드라마',
    extra: { label: '관객 수', value: '확인 필요' },
    style: 'chat', // PC통신 대화방처럼 한 글자씩
    intro: [
      'PC통신 대화방에서 얼굴도 이름도 모르는 두 사람이 글자로 대화를 나누기 시작해요.',
      '라디오 PD인 남자와 마음 한구석이 허전한 여자는 모니터 너머의 짧은 문장들로 조금씩 가까워져요.',
      '전화선으로 세상과 연결되던 시절의 설렘과 망설임을 차분하게 담은 영화예요.'
    ]
  },
  {
    id: 'christmas',
    icon: 'camera',
    title: '8월의 크리스마스',
    year: 1998,
    director: '허진호',
    cast: '한석규, 심은하',
    genre: '멜로, 드라마',
    extra: { label: '촬영지', value: '전북 군산의 사진관' },
    style: 'photo', // 사진관 인화지처럼 서서히
    intro: [
      '작은 동네 사진관을 지키는 남자에게 어느 여름, 단속 사진을 맡기러 오는 주차 단속원이 찾아와요.',
      '두 사람은 사진관 안에서 짧은 대화를 주고받으며 어느새 서로를 기다리게 돼요.',
      '큰 사건 대신 일상의 작은 장면들로 마음을 전하는 조용한 영화예요.'
    ]
  },
  {
    id: 'sassy',
    icon: 'tape',
    title: '엽기적인 그녀',
    year: 2001,
    director: '곽재용',
    cast: '차태현, 전지현',
    genre: '로맨틱 코미디',
    extra: { label: '원작', value: '김호식의 인터넷 연재 글 (연재된 사이트는 확인 필요)' },
    style: 'board', // 옛날 인터넷 게시판 글처럼
    intro: [
      '평범한 대학생 견우는 지하철에서 술에 취한 낯선 여자를 돌보게 되면서 뜻밖의 인연을 시작해요.',
      '제멋대로인 그녀에게 이리저리 끌려다니는 하루하루가 웃기면서도 이상하게 따뜻하게 그려져요.',
      '인터넷에 연재되던 글을 바탕으로 만들어져 개봉 전부터 많은 사람들의 입에 오르내렸어요.'
    ]
  }
];

// 도트 그림에 쓰는 색 (지도 한 글자 = 한 색, '.'은 투명)
const PALETTE = {
  k: '#000000', // 검정 테두리
  w: '#ffffff', // 흰색
  s: '#c0c0c0', // 밝은 회색
  g: '#808080', // 어두운 회색
  d: '#404040', // 진한 회색
  e: '#f2e6c8', // 옛날 모니터 베이지
  b: '#000080', // 남색
  c: '#1084d0', // 파랑
  p: '#ff66cc', // 핑크
  y: '#ffd84a', // 노랑
  r: '#e03c3c'  // 빨강
};

// 16x16 도트 지도. 아이콘마다 한 장씩 직접 그렸어요.
const ICONS = {
  // 접속: PC통신 화면이 켜진 모니터
  monitor: [
    '................',
    '.kkkkkkkkkkkkkk.',
    '.keeeeeeeeeeeek.',
    '.kekkkkkkkkkkek.',
    '.kekbbbbbbbbkek.',
    '.kekbwwwbbbbkek.',
    '.kekbbbbbbbbkek.',
    '.kekbbwwwwbbkek.',
    '.kekbbbbbbbbkek.',
    '.kekbwwbbbpbkek.',
    '.kekkkkkkkkkkek.',
    '.keeeeeeeegeeek.',
    '.kkkkkkkkkkkkkk.',
    '....kkeeeekk....',
    '..kkeeeeeeeekk..',
    '..kkkkkkkkkkkk..'
  ],
  // 8월의 크리스마스: 사진관 필름 카메라
  camera: [
    '................',
    '................',
    '....kkkk....kk..',
    '...kddddk..kyyk.',
    '.kkkkkkkkkkkkkk.',
    '.kssssskkkssssk.',
    '.ksssskwwwksssk.',
    '.kssskwbbbwkssk.',
    '.kssskwbcbwkssk.',
    '.kssskwbbbwkssk.',
    '.ksssskwwwksssk.',
    '.kssssskkkssssk.',
    '.kkkkkkkkkkkkkk.',
    '................',
    '................',
    '................'
  ],
  // 엽기적인 그녀: 핑크 라벨 비디오테이프
  tape: [
    '................',
    '................',
    '................',
    '.kkkkkkkkkkkkkk.',
    '.kddddddddddddk.',
    '.kdppppppppppdk.',
    '.kdpwwwwwwwwpdk.',
    '.kdppppppppppdk.',
    '.kddddddddddddk.',
    '.kddkkkddkkkddk.',
    '.kdkwdwkkwdwkdk.',
    '.kddkkkddkkkddk.',
    '.kddddddddddddk.',
    '.kkkkkkkkkkkkkk.',
    '................',
    '................'
  ],
  // 기분으로 찾기: 하트를 비추는 돋보기
  mood: [
    '................',
    '....kkkkk.......',
    '...kwwwwwk......',
    '..kwwpwpwwk.....',
    '..kwpppppwk.....',
    '..kwpppppwk.....',
    '..kwwpppwwk.....',
    '..kwwwpwwwk.....',
    '...kwwwwwk......',
    '....kkkkkgk.....',
    '.........kgk....',
    '..........kgk...',
    '...........kgk..',
    '............kgk.',
    '.............kk.',
    '................'
  ],
  // 휴지통
  trash: [
    '................',
    '......kkkk......',
    '.kkkkkkkkkkkkkk.',
    '.kssssssssssssk.',
    '.kkkkkkkkkkkkkk.',
    '..kssgssgssgsk..',
    '..kssgssgssgsk..',
    '..kssgssgssgsk..',
    '..kssgssgssgsk..',
    '..kssgssgssgsk..',
    '..kssgssgssgsk..',
    '..kssgssgssgsk..',
    '..kssgssgssgsk..',
    '...kkkkkkkkkk...',
    '................',
    '................'
  ],
  // 시작 버튼: 핑크 스마일
  smile: [
    '................',
    '.....kkkkkk.....',
    '...kkppppppkk...',
    '..kppppppppppk..',
    '..kppkppppkppk..',
    '.kpppkppppkpppk.',
    '.kppppppppppppk.',
    '.kppppppppppppk.',
    '.kppkppppppkppk.',
    '.kpppkkkkkkpppk.',
    '..kppppppppppk..',
    '..kppppppppppk..',
    '...kkppppppkk...',
    '.....kkkkkk.....',
    '................',
    '................'
  ],
  // 알림 영역 스피커
  speaker: [
    '................',
    '................',
    '.......k........',
    '......kk....k...',
    '.....ksk..k..k..',
    '.kkkkksk...k.k..',
    '.kssssk..k..k.k.',
    '.kssssk..k..k.k.',
    '.kssssk..k..k.k.',
    '.kkkkksk...k.k..',
    '.....ksk..k..k..',
    '......kk....k...',
    '.......k........',
    '................',
    '................',
    '................'
  ]
};

// 도트 지도를 SVG 문자열로 바꿔요 (같은 색이 이어지면 한 칸으로 합쳐 가볍게)
function pixelSVG(map) {
  let rects = '';
  map.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let run = 1;
      while (row[x + run] === ch) run++;
      if (ch !== '.' && PALETTE[ch]) {
        rects += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${PALETTE[ch]}"/>`;
      }
      x += run;
    }
  });
  return `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

// 바탕화면 아이콘과 작업 표시줄의 작은 그림 넣기
document.querySelectorAll('.icon').forEach(btn => {
  btn.querySelector('.pic').innerHTML = pixelSVG(ICONS[btn.dataset.icon]);
});
document.querySelectorAll('.taskbar .pic[data-icon]').forEach(el => {
  el.innerHTML = pixelSVG(ICONS[el.dataset.icon]);
});

// 작은 도우미: 태그를 만들고 글자를 안전하게 넣어요
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// "확인 필요"가 들어간 값은 눈에 띄게 표시해요
function valueNode(tag, value) {
  const node = el(tag, null, value);
  if (value.includes('확인 필요')) node.classList.add('unsure');
  return node;
}

// ===== 창 내용 만들기: 영화마다 다르게 =====

// 1) 접속: PC통신 대화방. 소개 글이 한 글자씩 입력돼요.
function buildChat(m, body, status) {
  const box = el('div', 'chat');
  const head = el('div', 'head', `[대화실 07] ${m.title} (${m.year})  ·  참여자 2명`);
  const log = el('div', 'log');
  const info = el('div', 'info');
  const input = el('div', 'input');
  const hint = el('span', null, '대화 입력: _');
  const again = el('button', 'btn98', '다시 받기');
  again.type = 'button';
  input.append(hint, again);
  box.append(head, log, info, input);
  body.append(box);

  let timer = 0;
  function play() {
    clearInterval(timer);
    log.textContent = ''; info.textContent = '';
    log.append(el('div', 'sys', '*** 전화 연결 중... 띠-디디-삐 ***'));
    log.append(el('div', 'sys', `*** ${m.title} 대화실에 들어오셨습니다 ***`));
    const line = el('div', 'me');
    const typed = document.createTextNode('');
    const cursor = el('span', 'cursor');
    line.append('기분극장> ', typed, cursor);
    log.append(line);
    const text = m.intro.join('\n');
    const showInfo = () => {
      cursor.remove();
      [['감독', m.director], ['주연', m.cast], ['장르', m.genre], [m.extra.label, m.extra.value]].forEach(([k, v]) => {
        const row = el('div', null, `> ${k}: `);
        row.append(valueNode('span', v));
        info.append(row);
      });
      status.textContent = '수신 완료';
    };
    if (reduceMotion) { typed.data = text; showInfo(); return; }
    let i = 0;
    status.textContent = '수신 중...';
    timer = setInterval(() => {
      typed.data = text.slice(0, ++i);
      box.parentElement.scrollTop = box.scrollHeight;
      if (i >= text.length) { clearInterval(timer); showInfo(); }
    }, 55);
  }
  again.addEventListener('click', play);
  play();
  return () => clearInterval(timer); // 창을 닫을 때 타이핑 멈추기
}

// 직접 그린 카메라 그림 (인화지에 나타날 사진)
function cameraArt() {
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#e9dfc8"/>
    <rect y="210" width="400" height="90" fill="#c9b48c"/>
    <ellipse cx="200" cy="232" rx="140" ry="14" fill="#a8916a"/>
    <!-- 몸체 -->
    <rect x="80" y="100" width="240" height="130" rx="14" fill="#2e2a28"/>
    <rect x="80" y="128" width="240" height="74" fill="#5a4a3c"/>
    <rect x="80" y="100" width="240" height="28" rx="12" fill="#c9c4bc"/>
    <rect x="80" y="202" width="240" height="28" rx="12" fill="#c9c4bc"/>
    <!-- 위쪽 장치 -->
    <rect x="112" y="78" width="70" height="26" rx="5" fill="#c9c4bc"/>
    <rect x="250" y="84" width="34" height="18" rx="4" fill="#2e2a28"/>
    <circle cx="140" cy="91" r="7" fill="#7d7770"/>
    <rect x="232" y="108" width="54" height="16" rx="3" fill="#8fb7c9"/>
    <!-- 렌즈 -->
    <circle cx="200" cy="168" r="56" fill="#c9c4bc"/>
    <circle cx="200" cy="168" r="46" fill="#2e2a28"/>
    <circle cx="200" cy="168" r="32" fill="#1b2a3a"/>
    <circle cx="200" cy="168" r="18" fill="#2f4d6b"/>
    <circle cx="188" cy="156" r="7" fill="#e9f2ff" opacity=".7"/>
    <!-- 빛 -->
    <rect x="98" y="134" width="26" height="12" rx="3" fill="#d9a441"/>
  </svg>`;
}

// 2) 8월의 크리스마스: 사진관 인화지에 그림이 서서히 나타나요.
function buildPhoto(m, body, status) {
  const box = el('div', 'studio');
  const print = el('div', 'print');
  const img = el('div', 'img');
  img.innerHTML = cameraArt();
  const stamp = el('div', 'stamp');
  stamp.append(el('span', null, '기분극장 사진관'), el('span', null, `${m.year}. 8.`));
  print.append(img, stamp);

  const env = el('div', 'envelope');
  env.append(el('h3', null, `인화 봉투 · ${m.title}`));
  m.intro.forEach(s => env.append(el('p', null, s)));
  env.querySelectorAll('p').forEach(p => { p.style.margin = '0 0 4px'; });
  const dl = el('dl');
  [['개봉', `${m.year}년`], ['감독', m.director], ['주연', m.cast], ['장르', m.genre], [m.extra.label, m.extra.value]].forEach(([k, v]) => {
    dl.append(el('dt', null, k), valueNode('dd', v));
  });
  env.append(dl);
  const again = el('button', 'btn98', '다시 인화하기');
  again.type = 'button';
  box.append(print, again, env);
  body.append(box);

  function develop() {
    print.classList.remove('develop'); void print.offsetWidth; print.classList.add('develop');
    status.textContent = '인화 중... 약 5초';
    setTimeout(() => { status.textContent = '인화 완료'; }, reduceMotion ? 0 : 5000);
  }
  again.addEventListener('click', develop);
  develop();
}

// 3) 엽기적인 그녀: 옛날 인터넷 게시판 글
function buildBoard(m, body, status) {
  const box = el('div', 'board');
  box.append(el('div', 'bhead', '기분극장 :: 추억의 영화 게시판'));
  const table = el('table');
  [['제목', `[추천] ${m.title} (${m.year}) 보신 분?`], ['글쓴이', '비디오가게알바'], ['날짜', '2001.08.17'], ['조회', '1,204']].forEach(([k, v]) => {
    const tr = el('tr');
    tr.append(el('th', null, k), el('td', null, v));
    table.append(tr);
  });
  const post = el('div', 'post');
  m.intro.forEach(s => post.append(el('p', null, s)));
  const facts = el('table');
  [['감독', m.director], ['주연', m.cast], ['장르', m.genre], [m.extra.label, m.extra.value]].forEach(([k, v]) => {
    const tr = el('tr');
    tr.append(el('th', null, k), valueNode('td', v));
    facts.append(tr);
  });
  post.append(facts);

  // 추천 버튼: 누를 때마다 숫자가 올라가요
  let reco = 87;
  const recoBox = el('div', 'reco');
  const recoBtn = el('button', 'btn98', `추천 ${reco}`);
  recoBtn.type = 'button';
  recoBtn.addEventListener('click', () => { recoBtn.textContent = `추천 ${++reco}`; });
  recoBox.append(recoBtn);

  // 댓글은 이 사이트에서 지어낸 예시예요 (실제 후기가 아님)
  const comments = el('div', 'comments');
  const ul = el('ul');
  [['삐삐세대', '비디오로 세 번 빌려 봤어요ㅋㅋ', '08.17'], ['하이텔러', '친구들이랑 극장에서 엄청 웃었던 기억', '08.18'], ['도토리부자', '이번 주말에 다시 봐야겠다', '08.18']].forEach(([n, t, d]) => {
    const li = el('li');
    li.append(el('span', 'nick', n), t, el('span', 'when', d));
    ul.append(li);
  });
  comments.append(el('div', null, '댓글 3'), ul, el('div', 'note', '※ 댓글은 분위기를 위한 예시예요.'));

  box.append(table, post, recoBox, comments);
  body.append(box);
  status.textContent = '게시판 > 추천 영화 > 글 읽기';
}

// 기분으로 찾기 / 휴지통 (다음 단계에서 채울 창)
function buildPlain(kind, body, status) {
  const box = el('div', 'plain');
  if (kind === 'trash') {
    box.append(el('p', null, '휴지통이 비어 있어요.'), el('p', null, '오늘은 버릴 영화가 하나도 없네요.'));
    status.textContent = '항목 0개';
  } else {
    box.append(el('p', null, '오늘 기분을 고르면 어울리는 영화를 찾아 드릴 거예요.'), el('p', null, '이 창은 다음 단계에서 만들 예정이에요.'));
    status.textContent = '준비 중';
  }
  body.append(box);
}

// ===== 창 관리 =====
const layer = document.getElementById('windows');
const tasks = document.getElementById('tasks');
const open = new Map();   // 열린 창: id → { win, task, cleanup }
let zTop = 10, cascade = 0;

function focusWin(id) {
  open.forEach((o, key) => {
    const on = key === id;
    o.win.classList.toggle('front', on);
    o.task.classList.toggle('active', on && !o.win.hidden);
  });
  const o = open.get(id);
  if (o) { o.win.hidden = false; o.win.style.zIndex = ++zTop; o.task.classList.add('active'); }
}

function closeWin(id) {
  const o = open.get(id);
  if (!o) return;
  if (o.cleanup) o.cleanup();
  o.win.remove(); o.task.remove(); open.delete(id);
}

function openWin(id) {
  if (open.has(id)) { focusWin(id); return; }
  const movie = MOVIES.find(m => m.id === id);
  const iconName = movie ? movie.icon : id === 'trash' ? 'trash' : 'mood';
  const title = movie ? `${movie.title} (${movie.year})` : id === 'trash' ? '휴지통' : '기분으로 찾기';

  // 창 뼈대: 제목줄 + 메뉴 + 내용 + 상태 표시줄
  const win = el('section', 'win');
  win.setAttribute('role', 'dialog');
  win.setAttribute('aria-label', title);
  const bar = el('header', 'titlebar');
  const pic = el('span', 'pic'); pic.innerHTML = pixelSVG(ICONS[iconName]);
  const btnMin = el('button', 'tbtn', '_'), btnMax = el('button', 'tbtn', '□'), btnClose = el('button', 'tbtn', '×');
  btnMin.type = btnMax.type = btnClose.type = 'button';
  btnMin.setAttribute('aria-label', '최소화'); btnMax.setAttribute('aria-label', '최대화'); btnClose.setAttribute('aria-label', '닫기');
  bar.append(pic, el('span', 'ttl', title), btnMin, btnMax, btnClose);
  const menu = el('div', 'menubar');
  ['파일', '편집', '보기', '도움말'].forEach(t => menu.append(el('span', null, t)));
  const body = el('div', 'wbody');
  const status = el('div', 'statusbar', '');
  win.append(bar, menu, body, status);

  // 처음 위치: 열 때마다 조금씩 비켜서 계단처럼
  const step = cascade++ % 6;
  win.style.left = `${120 + step * 28}px`;
  win.style.top = `${16 + step * 26}px`;
  layer.append(win);

  // 내용 채우기
  let cleanup = null;
  if (movie && movie.style === 'chat') cleanup = buildChat(movie, body, status);
  else if (movie && movie.style === 'photo') buildPhoto(movie, body, status);
  else if (movie && movie.style === 'board') buildBoard(movie, body, status);
  else buildPlain(id, body, status);

  // 작업 표시줄 버튼
  const task = el('button', 'task');
  task.type = 'button';
  const tpic = el('span', 'pic'); tpic.innerHTML = pixelSVG(ICONS[iconName]);
  task.append(tpic, el('span', null, title));
  task.addEventListener('click', () => {
    const o = open.get(id);
    if (!o.win.hidden && o.win.classList.contains('front')) { o.win.hidden = true; o.task.classList.remove('active'); }
    else focusWin(id);
  });
  tasks.append(task);

  open.set(id, { win, task, cleanup });
  win.addEventListener('pointerdown', () => focusWin(id));
  btnClose.addEventListener('click', e => { e.stopPropagation(); closeWin(id); });
  btnMin.addEventListener('click', e => { e.stopPropagation(); win.hidden = true; task.classList.remove('active'); });
  btnMax.addEventListener('click', e => { e.stopPropagation(); win.classList.toggle('max'); });
  bar.addEventListener('dblclick', e => { if (!e.target.closest('.tbtn')) win.classList.toggle('max'); });
  makeDraggable(win, bar);
  focusWin(id);
  btnClose.focus({ preventScroll: true });
}

// 제목줄을 잡고 끌어서 창을 옮겨요
function makeDraggable(win, bar) {
  let drag = null;
  bar.addEventListener('pointerdown', e => {
    if (e.target.closest('.tbtn') || win.classList.contains('max')) return;
    bar.setPointerCapture(e.pointerId);
    drag = { x: e.clientX - win.offsetLeft, y: e.clientY - win.offsetTop };
  });
  bar.addEventListener('pointermove', e => {
    if (!drag) return;
    const maxX = layer.clientWidth - 60, maxY = layer.clientHeight - 30;
    win.style.left = `${Math.min(maxX, Math.max(-win.offsetWidth + 80, e.clientX - drag.x))}px`;
    win.style.top = `${Math.min(maxY, Math.max(0, e.clientY - drag.y))}px`;
  });
  const end = () => { drag = null; };
  bar.addEventListener('pointerup', end);
  bar.addEventListener('pointercancel', end);
}

// ===== 아이콘 선택과 열기 =====
const icons = [...document.querySelectorAll('.icon')];
const iconId = btn => {
  const m = MOVIES.find(x => x.title === btn.dataset.name);
  return m ? m.id : btn.dataset.icon === 'trash' ? 'trash' : 'mood';
};

function select(btn) {
  icons.forEach(i => i.classList.toggle('selected', i === btn));
}

icons.forEach((btn, idx) => {
  // 마우스: 한 번 누르면 선택, 두 번 누르면 열기 / 터치: 한 번 누르면 바로 열기
  btn.addEventListener('pointerup', e => { if (e.pointerType === 'touch') openWin(iconId(btn)); });
  btn.addEventListener('click', e => { e.stopPropagation(); select(btn); });
  btn.addEventListener('dblclick', () => openWin(iconId(btn)));
  btn.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); select(btn); openWin(iconId(btn)); }
    // 방향키로 아이콘 사이를 옮겨 다녀요
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (move) {
      e.preventDefault();
      const next = icons[(idx + move + icons.length) % icons.length];
      next.focus(); select(next);
    }
  });
  btn.addEventListener('focus', () => select(btn));
});

// 빈 바탕화면을 누르면 선택 해제
document.getElementById('desktop').addEventListener('click', e => { if (!e.target.closest('.win')) select(null); });

// Esc를 누르면 맨 앞 창을 닫아요
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const front = [...open.entries()].find(([, o]) => o.win.classList.contains('front') && !o.win.hidden);
  if (front) closeWin(front[0]);
});

// ===== 시작 버튼: 누르면 눌린 모양만 바뀌어요 (메뉴는 다음 단계) =====
const start = document.getElementById('start');
start.addEventListener('click', () => {
  const on = start.getAttribute('aria-pressed') !== 'true';
  start.setAttribute('aria-pressed', on);
  if (on) notify('시작 메뉴는 곧 열릴 예정이에요.');
});

// ===== 말풍선 =====
const balloon = document.getElementById('balloon');
let balloonTimer = 0;
function notify(text) {
  balloon.textContent = text;
  balloon.hidden = false;
  clearTimeout(balloonTimer);
  balloonTimer = setTimeout(() => { balloon.hidden = true; }, 2600);
}

// ===== 작업 표시줄 시계: "오후 3:07" 형식 =====
const clock = document.getElementById('clock');
function tick() {
  const now = new Date();
  const h = now.getHours(), m = String(now.getMinutes()).padStart(2, '0');
  const ampm = h < 12 ? '오전' : '오후';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  clock.textContent = `${ampm} ${h12}:${m}`;
  clock.dateTime = now.toISOString();
}
tick();
setInterval(tick, 1000 * 10); // 10초마다 확인
