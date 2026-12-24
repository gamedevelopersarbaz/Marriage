// ---------- آواتار ----------
// ترتیب کد: زمینه، پوست، مدل، رنگ مو، جزئیات، چشم، دهان، رنگ لباس، مدل لباس، اکسسوری
const AV = {
  bg: ['#fde0e4', '#ffe9c9', '#dff1e6', '#dceafb', '#ece1fb', '#f6a9b4', '#fff3b0', '#c9ece8', '#e8e4de', '#3d3552'],
  skin: ['#ffdfc4', '#f1c27d', '#d9a066', '#a86f45', '#ffe8d6', '#7d4f32'],
  color: ['#2b1b17', '#6b4226', '#b07a3f', '#8f8f94', '#b73553', '#2f5d8a', '#e3bd6a', '#a04a24', '#2f7d62', '#6d4fa0'],
  cloth: ['#b73553', '#2f5d8a', '#2f7d62', '#e0993b', '#6d4fa0', '#33303a', '#d9d4cc', '#e0708a']
};
const AV_NAMES = {
  style: {
    'زن': ['روسری', 'موی بلند', 'گوجه‌ای', 'موی کوتاه', 'دم‌اسبی', 'فرفری', 'بافته', 'مقنعه', 'شال', 'چادر'],
    'مرد': ['کوتاه', 'فرق کج', 'فرفری', 'بدون مو', 'سیخ‌سیخی', 'بالازده', 'موی بلند', 'گوجه‌ای', 'چتری', 'کم‌پشت']
  },
  eyes: ['ساده', 'خندان', 'درشت', 'چشمک', 'مژه‌دار'],
  mouth: ['لبخند', 'خنده', 'آرام', 'متعجب', 'شیطون'],
  top: ['ساده', 'یقه هفت', 'کراوات', 'راه‌راه'],
  acc: {
    'زن': ['بدون', 'گوشواره', 'تاج گل', 'پاپیون', 'عینک آفتابی', 'هدفون'],
    'مرد': ['بدون', 'سبیل', 'کلاه لبه‌دار', 'کلاه بافت', 'عینک آفتابی', 'هدفون']
  }
};
const COVERED = [0, 7, 9]; // پوشش‌هایی که لباس زیرشان دیده نمی‌شود

const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const stroke = (d, color, w = 1.8) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const dots = (list, r, fill) => list.map(([x, y]) => dot(x, y, r, fill)).join('');

function avatarSvg(gender, code) {
  const [bg, skin, hair, color, extra, eyes = 0, mouth = 0, cloth = 0, top = 0, acc = 0] = [...code].map(Number);
  const woman = gender === 'زن';
  const g = woman ? 'زن' : 'مرد';
  const c = AV.color[color], s = AV.skin[skin], k = AV.cloth[cloth];
  const covered = woman && COVERED.includes(hair);
  const ink = '#3b1c27';
  const fringe = 'M19 28c0-11 6-15 13-15s13 4 13 15c-6-2-10-5-12-9-3 5-8 8-14 9z';
  const cap = 'M19 29c-1-12 6-17 13-17s14 5 13 17c-3-7-7-10-13-10s-10 3-13 10z';
  const short = 'M19 28c-1-13 8-17 13-17s15 4 13 17c-2-6-4-8-6-9-6 2-12 2-18 0-1 2-2 5-2 9z';
  const hood = col => `<path fill-rule="evenodd" fill="${col}" d="M32 11c-12 0-17 8-17 20 0 14 4 22 17 25 13-3 17-11 17-25 0-12-5-20-17-20zm0 6c8 0 12 5 12 13 0 9-5 15-12 15s-12-6-12-15c0-8 4-13 12-13z"/>`;

  // [پشت سر، روی سر]
  const styles = woman ? [
    [shape('M13 56c-3-22 1-46 19-46s22 24 19 46z', c), shape('M19 27c0-10 6-14 13-14s13 4 13 14c-4-6-8-8-13-8s-9 2-13 8z', c) + shape('M21 39q11 11 22 0l5 15q-16 8-32 0z', c)],
    [shape('M15 51c-3-23 2-41 17-41s20 18 17 41z', c), shape(fringe, c)],
    [dot(32, 11, 7, c), shape(cap, c)],
    [shape('M16 42c-3-20 4-31 16-31s19 11 16 31z', c), shape(fringe, c)],
    [shape('M41 15c16 1 17 20 11 35-3-9-8-15-11-21z', c), shape(cap, c) + dot(44, 17, 2.5, '#e0708a')],
    [dots([[18, 22], [16, 32], [18, 42], [46, 22], [48, 32], [46, 42], [23, 14], [32, 11], [41, 14]], 7, c), dots([[22, 19], [28, 15], [36, 15], [42, 19]], 5, c)],
    [dots([[18, 33], [16, 41], [16, 49], [46, 33], [48, 41], [48, 49]], 4.6, c) + dots([[16, 55], [48, 55]], 2.5, '#e0708a'), shape(fringe, c)],
    [shape('M14 58c-2-24 0-48 18-48s20 24 18 48z', c), hood(c)],
    [shape('M13 52c-2-24 2-42 19-42s21 18 19 42z', c), shape(fringe, '#4a2c20') + shape('M19 33c-6-17 3-24 13-24s19 7 13 24c-2-12-5-17-13-19-8 2-11 7-13 19z', c) + shape('M18 36q4 14 23 12l7 10q-18 6-28-6z', c)],
    [shape('M7 64c3-14 5-20 6-34C14 16 22 8 32 8s18 8 19 22c1 14 3 20 6 34z', '#2a2433'), hood('#2a2433') + stroke('M20 31c0-9 5-14 12-14s12 5 12 14', c, 2.2)]
  ] : [
    ['', shape(short, c)],
    ['', shape('M18 30c-3-15 9-20 17-19 8 0 13 7 11 19-2-7-4-10-7-12-5 5-12 7-19 7z', c)],
    ['', dots([[21, 22], [25, 16], [32, 13], [39, 16], [43, 22]], 6, c)],
    ['', ''],
    ['', shape('M19 28l-2-13 7 4 1-10 6 6 4-9 3 10 8-5-2 9 6 2-5 8c-6-8-20-8-26-2z', c)],
    ['', shape('M19 28c-3-14 4-19 12-18 4-7 18-5 13 3 3 3 3 8 1 15-2-7-4-9-7-10-6 4-13 2-17 3z', c)],
    [shape('M16 46c-3-22 2-35 16-35s19 13 16 35z', c), shape(cap, c)],
    [dot(32, 10, 5, c), shape(short, c)],
    ['', shape('M19 30c-3-15 5-20 13-20s16 5 13 20l-3-8-4 2-3-3-4 3-4-3-3 3-3-1z', c)],
    ['', shape('M19 31c-1-6 0-11 4-14-1 4-1 8-1 10zM45 31c1-6 0-11-4-14 1 4 1 8 1 10z', c) + stroke('M28 16q4-4 9-2', c, 1)]
  ];
  const [back, front] = styles[hair] || styles[0];

  const clothes = covered ? '' : [
    '',
    shape('M26 47l6 9 6-9z', s),
    shape('M25 47l7 12 7-12z', '#fff') + shape('M30.5 49h3l1 10-2.500 3-2.500-3z', ink),
    stroke('M14 57h36M11 62h42', '#ffffff88', 2)
  ][top];

  const beard = !woman && extra >= 2
    ? shape('M19 30c0 12 6 18 13 18s13-6 13-18c-3 6-5 6-7 6-3-2-9-2-12 0-2 0-4 0-7-6z', c) + `<ellipse cx="32" cy="38" rx="7" ry="3.6" fill="${s}"/>` : '';

  const eye = x => dot(x, 29, 1.7, ink);
  const arc = x => stroke(`M${x - 2.5} 30q2.500-3 5 0`, ink, 1.5);
  const face = [
    eye(26.5) + eye(37.5),
    arc(26.5) + arc(37.5),
    dots([[26.5, 29], [37.5, 29]], 3.2, '#fff') + dots([[26.5, 29.3], [37.5, 29.3]], 2, ink),
    eye(26.5) + arc(37.5),
    eye(26.5) + eye(37.5) + stroke('M24.500 28l-2.500-2M39.500 28l2.500-2', ink, 1.2)
  ][eyes] + [
    stroke('M27.500 37q4.500 4 9 0', '#a8394f'),
    shape('M27 36q5 9 10 0z', '#8a2638'),
    stroke('M28.500 38h7', '#a8394f'),
    dot(32, 38, 2.2, '#8a2638'),
    stroke('M28 38.500q5 1.500 9-2.500', '#a8394f')
  ][mouth];

  const glasses = extra % 2
    ? `<g fill="none" stroke="${ink}" stroke-width="1.3"><circle cx="26.5" cy="29" r="4.5"/><circle cx="37.5" cy="29" r="4.5"/><path d="M31 29h2"/></g>` : '';

  const extraItem = {
    'سبیل': shape('M25.500 36q3-4 6.500-1.500q3.500-2.500 6.500 1.500q-3 1.500-6.500 0q-3.500 1.500-6.500 0z', c),
    'کلاه لبه‌دار': shape('M19 22c0-17 26-17 26 0z', k) + shape('M19 20h31a2.500 2.500 0 010 5H19z', k) + stroke('M20 20.500h30', '#0004', 1.2),
    'کلاه بافت': shape('M18 23C16 3 48 3 46 23z', k) + shape('M17 19h30v6H17z', k) + shape('M17 19h30v6H17z', '#0003') + dot(32, 8, 3.5, '#fff'),
    'گوشواره': covered ? '' : dots([[19, 37], [45, 37]], 2, '#e5b04f'),
    'تاج گل': dots([[21, 17], [32, 11], [43, 17]], 3.5, '#e0708a') + dots([[26, 13], [38, 13]], 3.5, '#fff') + dots([[21, 17], [26, 13], [32, 11], [38, 13], [43, 17]], 1.2, '#f2c14e'),
    'پاپیون': shape('M42 15l-9-5v10zM42 15l9-5v10z', '#e5b04f') + dot(42, 15, 2.2, '#b73553'),
    'عینک آفتابی': shape('M21 26h10v4q-1 4-5 4t-5-4zM33 26h10v4q-1 4-5 4t-5-4z', '#1f1b26') + stroke('M31 27h2', '#1f1b26', 1.5),
    'هدفون': stroke('M17 30C15 4 49 4 47 30', '#33303a', 3) + shape('M14 26h6v12h-6zM44 26h6v12h-6z', k)
  }[AV_NAMES.acc[g][acc]] || '';

  return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${AV.bg[bg]}"/>${back}${
    shape('M9 64c2-13 11-18 23-18s21 5 23 18z', covered ? (hair === 9 ? '#2a2433' : c) : k)
  }<rect x="27" y="38" width="10" height="11" rx="4" fill="${s}"/>${clothes}<ellipse cx="32" cy="29" rx="13" ry="15" fill="${s}"/>${
    beard}${face}${front}${glasses}${extraItem}</svg>`;
}

// اگر آواتار نساخته باشد، حرف اول نام نشان داده می‌شود
const ava = (f, name, size = '') => `<span class="ava ${size}">${
  f?.avatar ? avatarSvg(f.gender, f.avatar) : esc([...String(name || '?').replace(/^[👨👩]\s*/u, '')][0])}</span>`;

// رقم ۵ کد: ۱ = عینک، ۲ = ریش. عینک در دسته‌ی اکسسوری (گزینه‌ی ۶) انتخاب می‌شود
function setAccessory(v, n) {
  v[4] = (v[4] & 2) | (n === 6 ? 1 : 0);
  v[9] = n === 6 ? 0 : n;
}

function randomAvatar() {
  const v = [AV.bg.length, AV.skin.length, 10, AV.color.length, 1,
    AV_NAMES.eyes.length, AV_NAMES.mouth.length, AV.cloth.length, AV_NAMES.top.length, 1]
    .map(n => Math.floor(Math.random() * n));
  if (S.me.gender !== 'زن' && Math.random() < .5) v[4] = 2;
  setAccessory(v, Math.floor(Math.random() * 7));
  return v;
}

function openDesigner() {
  view = { type: 'avatar', code: [...(S.me.avatar || '00000').padEnd(10, '0')].map(Number) };
  render();
  scrollTo(0, 0);
}

function designer() {
  const g = S.me.gender === 'زن' ? 'زن' : 'مرد';
  const v = view.code;
  // خانه‌های ۱۰ و ۱۱ موقتی‌اند: انتخاب اکسسوری و ریش
  if (v[10] !== undefined) setAccessory(v, v[10]);
  if (v[11] !== undefined) v[4] = (v[4] & 1) | (v[11] * 2);
  v.length = 10;
  const picked = [...v];
  picked[10] = v[4] & 1 ? 6 : v[9];
  picked[11] = v[4] >> 1;
  const covered = g === 'زن' && COVERED.includes(v[2]);
  const row = (title, i, labels, colors) => `<h3>${title}</h3><div class="options">${labels.map((label, n) =>
    `<button class="${colors ? 'swatch' : ''} ${picked[i] === n ? 'sel' : ''}" data-av="${i}:${n}" aria-pressed="${picked[i] === n}" ${
      colors ? `style="background:${label}" aria-label="${title} ${n + 1}"` : ''}>${colors ? '' : label}</button>`).join('')}</div>`;
  return `<div class="bar"><button data-back="1">‹ برگشت</button><h2>طراحی آواتار</h2></div>
    <div class="preview" style="position:sticky;top:64px;z-index:1;background:var(--bg);border-radius:28px;padding:8px;margin-top:0">${ava({ gender: g, avatar: v.join('') }, '', 'big')}</div>
    <div class="panel">${row(g === 'زن' ? 'مو و پوشش' : 'مدل مو', 2, AV_NAMES.style[g])}
    ${row(covered ? 'رنگ پوشش' : 'رنگ مو', 3, AV.color, true)}
    ${row('رنگ پوست', 1, AV.skin, true)}
    ${row('چشم', 5, AV_NAMES.eyes)}
    ${row('دهان', 6, AV_NAMES.mouth)}
    ${row('اکسسوری', 10, [...AV_NAMES.acc[g], 'عینک'])}
    ${g === 'مرد' ? row('ریش', 11, ['بدون ریش', 'ریش‌دار']) : ''}
    ${covered ? '' : row('مدل لباس', 8, AV_NAMES.top)}
    ${row('رنگ لباس و کلاه', 7, AV.cloth, true)}
    ${row('زمینه', 0, AV.bg, true)}</div>
    <div class="row"><button class="main" data-saveav="1">ذخیره آواتار</button><button data-random="1">🎲 شانسی</button></div>`;
}
