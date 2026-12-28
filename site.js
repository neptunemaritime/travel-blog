/* =========================================================
   블로그 설정 — 이름이나 글 목록은 이 파일에서만 고치면 돼요.
   ========================================================= */
const SITE = {
  name: '여행 노트',
  tagline: '강릉 여행 정보 블로그', // 첫 화면의 브라우저 탭·검색 제목에 이름과 함께 보여요
  about: '국내 여행지를 직접 조사하고, 확인한 정보와 확인하지 못한 정보를 나눠 적는 블로그예요.',
  year: 2026
};

/* 지역 분류: 국내 > 도 > 도시 / 국외 > 나라 > 도시 */
const REGIONS = [
  { scope: '국내', area: '강원', city: '강릉' },
  { scope: '국외', area: '', city: '' }
];

/* 발행한 글. 새 글을 올리면 맨 위에 하나씩 추가하세요.
   ready:false 인 글은 "준비 중"으로 보이고 링크가 걸리지 않아요. */
const POSTS = [
  {
    slug: 'gangneung-traditional-desserts',
    title: '강릉 전통 디저트 기념품 4선: 유과·기정떡·찰떡·감자떡 어디서 살까',
    scope: '국내', area: '강원', city: '강릉',
    topic: '기념품',
    date: '2026년 12월 15일',
    summary: '선미한과 유과, 동해기정 기정떡, 초당찰떡, 강릉떡집 감자떡. 어디서 사고 얼마인지, 확인된 것과 확인 안 된 것을 나눠 정리했어요.',
    ready: true
  }
];

/* 다음에 쓸 글 (블로그_주제.md 기준). [제목, 분류] — 묶음별로 나눠 보여요. */
const PLANNED = [
  { group: '알차게: 정보 글', items: [
    ['강릉 명소 입장료 다 합치면 44,000원: 무료 vs 유료 정리', '비용'],
    ['서울→강릉 자차 교통비 계산 (2026년 12월 기름값 기준)', '비용'],
    ['강릉 고택 산책: 오죽헌 vs 선교장', '명소'],
    ['비 오는 날 강릉 실내 코스: 하슬라아트월드 & 아르떼뮤지엄', '명소'],
    ['강릉 해변 3곳 비교: 경포 vs 강문 vs 안목', '명소'],
    ['초당순두부, 휴무일 보고 고르기: 동화가든 vs 9남매두부집', '맛집'],
    ['강릉 커피 명소 세 곳, 가기 전에 알아둘 것', '카페'],
    ['강릉 물회 어디서 먹을까: 사천진항 vs 경포대 횟집거리', '맛집'],
    ['정동진 새벽 코스: 일출 보고 순두부 한 그릇', '코스'],
    ['강릉 여행 정보를 검증해 보니 틀린 게 이렇게 많았다', '정보']
  ]},
  { group: '천천히: 감성 글', items: [
    ['7시 39분, 해가 늦게 뜨는 겨울 바다에서', '새벽 · 정동진'],
    ['아침 7시, 바다를 보고 온 몸을 데우는 순두부 한 그릇', '새벽 · 초당'],
    ['검은 대나무 숲에서 한옥 마루까지', '낮 · 오죽헌·선교장'],
    ['4.3km 호숫가, 계절을 기다리며 걷는 길', '낮 · 경포호'],
    ['500m에 카페 스무 곳, 커피 한 잔 들고 걷는 바다', '낮 · 안목'],
    ['솔숲 3.5km와 불 켜진 다리, 밤바다를 걷다', '밤 · 경포~안목'],
    ['가로등 없는 산길 끝, 별이 쏟아지는 곳', '밤 · 안반데기'],
    ['카페거리는 없었다, 그래서 더 좋았던 순긋해변', '조용함 · 순긋해변'],
    ['도깨비 방사제와 어시장의 아침 소리', '조용함 · 주문진'],
    ['비 오는 강릉, 바다 대신 빛과 조각을 보러 간 날', '비 오는 날 · 실내']
  ]}
];
const PLANNED_COUNT = PLANNED.reduce((n, g) => n + g.items.length, 0);

/* ---------- 아래는 화면을 그리는 코드예요 ---------- */
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const base = document.body.dataset.base || '';
  const page = document.body.dataset.page || '';
  const $ = id => document.getElementById(id);

  const logo = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="13" r="7" fill="var(--sun)"/><path d="M0 19q4-3 8 0t8 0 8 0 8 0v13H0z" fill="var(--sea)"/><path d="M0 25q4-3 8 0t8 0 8 0 8 0v7H0z" fill="var(--sea3)"/></svg>';

  if ($('top')) {
    const nav = [['홈', 'index.html', 'home'], ['국내', 'index.html#domestic', 'domestic'], ['국외', 'index.html#overseas', 'overseas'], ['소개', 'index.html#about', 'about']];
    $('top').innerHTML = `<div class="wrap"><a class="brand" href="${base}index.html">${logo}${esc(SITE.name)}</a><nav aria-label="주 메뉴">${nav.map(([t, h, k]) => `<a href="${base}${h}"${k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div>`;
  }
  if ($('foot')) {
    $('foot').innerHTML = `<div class="wrap"><div><b>${esc(SITE.name)}</b><p>${esc(SITE.about)}</p></div><p>© ${SITE.year} ${esc(SITE.name)}</p></div>`;
  }
  document.querySelectorAll('[data-site-name]').forEach(el => el.textContent = SITE.name);
  if (page === 'home') document.title = `${SITE.name} | ${SITE.tagline}`;

  const postLink = p => `${base}posts/${p.slug}.html`;

  if ($('feature')) {
    const p = POSTS[0];
    const tags = [p.scope, p.area, p.city, p.topic].filter(Boolean).map(t => `<span class="tag">${esc(t)}</span>`).join('');
    const status = p.ready ? `<span class="tag on">${esc(p.date)}</span>` : '<span class="tag on">준비 중</span>';
    const title = p.ready ? `<a href="${postLink(p)}">${esc(p.title)}</a>` : esc(p.title);
    $('feature').querySelector('.body').innerHTML = `<div class="tags">${status}${tags}</div><h3 style="font-size:clamp(22px,2.4vw,28px);line-height:1.25">${title}</h3><p>${esc(p.summary)}</p>`;
  }

  if ($('plan')) {
    let no = 2;
    $('plan').innerHTML = PLANNED.map(g => `<h3 class="group">${esc(g.group)}</h3><ol class="plan">${g.items.map(([t, k]) => `<li><span class="n">${no++}</span><span class="t">${esc(t)}</span><span class="k">강릉 · ${esc(k)}</span></li>`).join('')}</ol>`).join('');
  }

  if ($('regions')) {
    $('regions').innerHTML = REGIONS.map(r => {
      const n = POSTS.filter(p => p.scope === r.scope && p.city === r.city && p.ready).length;
      const m = POSTS.filter(p => p.scope === r.scope && p.city === r.city && !p.ready).length + (r.city === '강릉' ? PLANNED_COUNT : 0);
      const id = r.scope === '국내' ? 'domestic' : 'overseas';
      if (!r.city) return `<div class="region off" id="${id}"><div class="path"><b>${esc(r.scope)}</b></div><p>아직 글이 없어요. 국내 글을 먼저 채운 뒤 열어요.</p></div>`;
      return `<div class="region" id="${id}"><div class="path"><b>${esc(r.scope)}</b><span>›</span><span>${esc(r.area)}</span><span>›</span><span>${esc(r.city)}</span></div><p class="count">발행 ${n}편 · 준비 중 ${m}편</p></div>`;
    }).join('');
  }
}
