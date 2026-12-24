// ---------- آواتار ----------
const AV = {
  bg: ['#fbd3da', '#ffe1b8', '#cfeedd', '#cfe2fa', '#e3d6fa', '#f6a9b4'],
  skin: ['#ffdfc4', '#f1c27d', '#d9a066', '#a86f45'],
  color: ['#2b1b17', '#6b4226', '#b07a3f', '#8f8f94', '#b73553', '#2f5d8a']
};
const CLOTH = ['#8c2f49', '#8a5a36', '#2f6f5e', '#33557f', '#5b458a', '#3d2b38'];
const ROLES = {
  'مرد': ['ساده', 'دانشجو', 'مهندس', 'پزشک', 'روحانی', 'روحانی سید', 'رسمی'],
  'زن': ['ساده', 'دانشجو', 'مهندس', 'پزشک', 'چادری']
};
let avSeq = 0; // شناسه‌ی یکتا برای گرادیان‌های هر آواتار

// amt مثبت روشن‌تر، منفی تیره‌تر
const tone = (hex, amt) => '#' + [1, 3, 5].map(i => {
  const n = parseInt(hex.slice(i, i + 2), 16);
  return Math.round(n + ((amt > 0 ? 255 : 0) - n) * Math.abs(amt)).toString(16).padStart(2, '0');
}).join('');
const shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d, color, width, opacity = 1) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"/>`;
const dot = (x, y, r, fill, opacity = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${opacity}"/>`;

function avatarSvg(gender, code) {
  const [bg, skin, hair, color, extra, job = 0] = [...code].map(Number);
  const woman = gender === 'زن';
  const role = ROLES[woman ? 'زن' : 'مرد'][job] || 'ساده';
  const hijab = woman && hair === 0;
  const c = AV.color[color], s = AV.skin[skin], cloth = CLOTH[bg];
  const id = 'av' + ++avSeq;
  const url = k => `url(#${id}${k})`;
  const grad = (k, a, b) => `<linearGradient id="${id}${k}" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const defs = `<defs>${grad('b', tone(AV.bg[bg], .55), tone(AV.bg[bg], -.12))}${grad('s', tone(s, .14), tone(s, -.08))}${
    grad('h', tone(c, .2), tone(c, -.3))}${grad('c', tone(cloth, .15), tone(cloth, -.3))}</defs>`;
  const shade = tone(s, -.24), shine = tone(c, .4), H = url('h');

  // مو و روسری
  let back = '', front = '';
  if (hijab) {
    back = shape('M64 15C40 15 31 35 31 58c0 22-5 40-17 56 14 10 32 14 50 14s36-4 50-14c-12-16-17-34-17-56 0-23-9-43-33-43z', H);
    const opening = 'c13 0 22 10 22 25 0 16-11 29-22 31-11-2-22-15-22-31 0-15 9-25 22-25z';
    front = shape('M64 18C42 18 33 36 33 58c0 22 10 38 31 43 21-5 31-21 31-43 0-22-9-40-31-40zm0 15' + opening, H, 'fill-rule="evenodd"')
      + line('M64 33' + opening, shine, 1.6, .7)
      + line('M40 45q5-17 22-21', shine, 2.5, .45)
      + (role === 'دانشجو' ? shape('M40 82q24 30 48 0l10 28q-34 18-68 0z', H)
        : shape('M38 82c8 14 32 22 54 2-2 22-14 34-34 40C46 112 38 98 38 82z', H) + line('M44 94q16 14 40 1', shine, 1.5, .5));
  } else if (woman) {
    const [behind, over] = [
      null,
      ['M64 17C36 17 32 43 34 66c1 18-4 32-11 42 16 9 30 3 33-7h16c3 10 17 16 33 7-7-10-12-24-11-42 2-23-2-49-30-49z',
        'M39 62C33 33 48 22 66 23c19 0 29 15 23 39-2-11-5-17-11-23-8 7-22 9-36 6-2 4-3 9-3 17zM40 60c-2 20-2 38-12 50 10 4 20 0 22-10-6-10-8-24-6-36zM88 60c2 20 2 38 12 50-10 4-20 0-22-10 6-10 8-24 6-36z'],
      ['', 'M39 60c-5-25 6-36 25-36s30 11 25 36c-3-13-7-19-13-23-7 4-17 4-24 0-6 4-10 10-13 23z'],
      ['M64 19C37 19 33 44 34 65c0 12-4 19 3 24 7 3 13-2 13-10h28c0 8 6 13 13 10 7-5 3-12 3-24 1-21-3-46-30-46z',
        'M39 58c-3-25 9-35 25-35 18 0 29 12 25 35-3-10-7-16-14-19-8 8-22 10-33 8z']
    ][hair];
    if (behind) back = shape(behind, H);
    if (hair === 2) back = dot(64, 19, 14, H) + line('M56 15q7-6 15-2', shine, 2, .6);
    front = shape(over, H) + line('M48 31q10-7 24-4', shine, 2.5, .55);
    if (hair === 2) front += line('M53 27q11-5 22 0', '#d9a05b', 3) + dot(40, 69, 2.8, '#e5b04f') + dot(88, 69, 2.8, '#e5b04f');
  } else if (hair === 0) {
    front = shape('M39 57c-5-24 7-36 26-35 18 0 28 12 24 35-2-9-3-14-7-18-11 4-25 3-36-1-4 5-5 11-7 19z', H)
      + line('M50 30q13-6 28 1', shine, 2, .55);
  } else if (hair === 1) {
    front = shape('M39 59c-6-28 10-41 30-37 17 2 26 17 20 37-2-11-4-17-9-21-11 3-23 0-29-8-2 7-6 12-10 15-1 4-2 8-2 14z', H)
      + line('M51 30q4-6 12-7M66 29q10 2 16 8', shine, 2, .55);
  } else if (hair === 2) {
    front = [[39, 48], [42, 37], [50, 28], [61, 24], [73, 24], [82, 30], [87, 39], [89, 48], [55, 34], [68, 32], [77, 37]]
      .map(([x, y]) => dot(x, y, 8.5, H) + line(`M${x - 4} ${y - 2}q3-5 8-3`, shine, 1.4, .5)).join('');
  } else front = line('M50 36q9-8 22-5', '#fff', 3, .45);

  // تنه و لباس
  const neck = shape('M55 74h18v18q-9 9-18 0z', url('s')) + shape('M55 78q9 14 18 0v6q-9 10-18 0z', shade, 'opacity=".4"');
  let outfit = '';

  // صورت
  const ears = !woman || hair === 2 && role !== 'چادری'
    ? dot(40, 61, 6, url('s')) + dot(88, 61, 6, url('s')) + line('M39 58q-3 3 0 6M89 58q3 3 0 6', shade, 1.2) : '';
  const face = shape(woman ? 'M41 53c0-18 10-24 23-24s23 6 23 24c0 20-12 35-23 35S41 73 41 53z'
    : 'M40 52c0-18 10-24 24-24s24 6 24 24v9c0 13-10 27-24 27S40 74 40 61z', url('s'));
  const cheeks = dot(49, 70, 5.5, '#e5606f', woman ? .22 : .1) + dot(79, 70, 5.5, '#e5606f', woman ? .22 : .1);
  const eyes = [53, 75].map(x => shape(`M${x - 6} 59q6-6 12 0q-6 5-12 0z`, '#fff') + dot(x, 58.8, 3, '#3b231c')
    + dot(x + 1.1, 57.8, 1, '#fff') + line(`M${x - 6.5} 59q6.5-6.5 13 0`, '#2b1b17', woman ? 1.8 : 1.4)).join('')
    + (woman ? line('M46.5 59l-3-2.5M81.5 59l3-2.5', '#2b1b17', 1.5) : '')
    + line('M45 51q7-5 15-1M68 50q8-4 15 1', hijab ? '#3a241c' : tone(c, -.2), woman ? 1.8 : 3);
  const nose = line('M65 61l-2 8q1 3 5 1', shade, 1.7);

  const beard = !woman && (extra >= 2 || role.startsWith('روحانی'));
  const mouth = woman
    ? shape('M56 76q4-4 8-1.5q4-2.5 8 1.5q-8 2-16 0z', '#b8435a') + shape('M56 76q8 2 16 0q-8 10-16 0z', '#d4667a')
    : (beard ? shape('M40 60c0 21 10 34 24 34s24-13 24-34c-2 8-4 11-8 12-5-4-11-4-16-2-5-2-11-2-16 2-4-1-6-4-8-12z', H)
      + shape('M52 76q5-7 12-3q7-4 12 3q-6 2-12 0q-6 2-12 0z', tone(c, -.15)) : '')
      + line('M57 78q7 5 14 0', beard ? '#e39a94' : '#a04e4c', 2.2);

  const glasses = extra % 2
    ? '<g fill="#fff" fill-opacity=".14" stroke="#33202a" stroke-width="2"><rect x="43" y="51" width="19" height="15" rx="6.5"/><rect x="66" y="51" width="19" height="15" rx="6.5"/></g>'
      + line('M62 56q2-2 4 0M43 56l-4-2M85 56l4-2', '#33202a', 2) + line('M47 57l4-3M70 57l4-3', '#fff', 1.5, .8)
    : '';

  // شغل و پوشش
  let top = '', torso = url('c');
  const lapels = 'M49 95l13 29-12-3-9-21zM79 95l-13 29 12-3 9-21z';
  if (role === 'ساده') {
    if (!woman) outfit = shape('M55 91l9 10-10 7-6-13zM73 91l-9 10 10 7 6-13z', tone(cloth, .4))
      + line('M64 101v29', tone(cloth, -.4), 1.5) + dot(64, 109, 1.8, '#fff') + dot(64, 119, 1.8, '#fff');
    else if (!hijab) outfit = shape('M51 94q13 18 26 0l-5-4H56z', url('s'))
      + line('M54 96q10 13 20 0', '#e5b04f', 1.2) + dot(64, 104, 2.4, '#e5b04f');
  } else if (role === 'رسمی') {
    outfit = shape('M50 95l14 27 14-27-6-4H56z', '#fff') + shape('M61 99h6l-1 5 3 16-5 8-5-8 3-16z', '#b73553')
      + shape('M56 89l8 10-10 8-5-13zM72 89l-8 10 10 8 5-13z', '#e9ebf2') + shape(lapels, tone(cloth, -.4));
  } else if (role === 'دانشجو') {
    outfit = line('M49 94q15 20 30 0', tone(cloth, .35), 6) + line('M58 105v13M70 105v13', '#fff', 1.8);
    top = line('M33 100q7 12 6 30M95 100q-7 12-6 30', '#3b2f3f', 7); // بند کوله
  } else if (role === 'مهندس') {
    const vest = shape('M34 101l20-8 8 37H30zM94 101l-20-8-8 37h32z', '#f28c28') + line('M32 117h28M68 117h28', '#fdf3b4', 4);
    if (hijab) top = vest; else outfit = vest;
    if (woman && hair === 2) back = '';
    top += shape('M38 40c0-18 11-28 26-28s26 10 26 28z', '#f6c026') + line('M64 14v22', '#e0a81a', 5)
      + shape('M35 38h58a3 3 0 010 6H35a3 3 0 010-6z', '#e0a81a'); // کلاه ایمنی
  } else if (role === 'پزشک') {
    torso = '#f4f6fa';
    outfit = shape('M51 93l13 27 13-27z', '#7fb8d8') + shape(lapels, '#dbe1ec');
    top = line('M50 95q-4 20 10 26M78 95q6 14-2 22', '#3c4654', 3) + dot(61, 121, 5, '#9aa6b8') + dot(61, 121, 2, '#eef1f6');
  } else if (role === 'چادری') {
    back = shape('M64 12C36 12 30 36 30 58c0 30-12 52-22 72h112c-10-20-22-42-22-72 0-22-6-46-34-46z', '#1f1b26');
    front = shape('M42 70c3 13 12 19 22 19s19-6 22-19c2 12 0 26-6 34H48c-6-8-8-22-6-34z', H)
      + shape('M64 15C42 15 32 34 32 58c0 28-6 50-16 72h34c-2-22-8-36-8-72 0-16 9-25 22-25s22 9 22 25c0 36-6 50-8 72h34c-10-22-16-44-16-72 0-24-10-43-32-43z', '#262130')
      + line('M42 58c0-15 9-25 22-25s22 10 22 25', c, 3) + line('M28 104q8-24 8-48M100 104q-8-24-8-48', '#4b4459', 2);
  } else { // روحانی: عمامه و عبا
    const sayyid = role === 'روحانی سید';
    torso = '#5a4636';
    outfit = shape('M50 94l14 6 14-6 6 36H44z', '#ece7dc') + line('M53 94q11 10 22 0', '#c9c1ae', 2)
      + line('M50 95q-4 20-6 35M78 95q4 20 6 35', '#b2925e', 2.5);
    front = shape('M39 42q-1 12 2 18l3-8-1-12zM89 42q1 12-2 18l-3-8 1-12z', H);
    top = shape('M37 43c-7-18 6-33 27-33s34 15 27 33c-8-6-17-8-27-8s-19 2-27 8z', sayyid ? '#25212b' : '#f5f3ee')
      + line('M39 34q16-4 27-22M41 40q24-6 44-24M56 36q18-8 34-4', sayyid ? '#55505f' : '#cbc5b6', 1.8);
  }

  return `<svg viewBox="0 0 128 128" aria-hidden="true">${defs}<rect width="128" height="128" fill="${url('b')}"/>${
    dot(64, 56, 48, '#fff', .28)}${back}${shape('M12 130c2-24 22-36 52-36s50 12 52 36z', torso)}${
    neck}${outfit}${ears}${face}${cheeks}${eyes}${nose}${mouth}${front}${top}${glasses}</svg>`;
}

// اگر آواتار نساخته باشد، حرف اول نام نشان داده می‌شود
const ava = (f, name, size = '') => `<span class="ava ${size}">${
  f?.avatar ? avatarSvg(f.gender, f.avatar) : esc([...String(name || '?').replace(/^[👨👩]\s*/u, '')][0])}</span>`;

function openDesigner() {
  view = { type: 'avatar', code: [...(S.me.avatar || '00000')].map(Number) };
  render();
  scrollTo(0, 0);
}

function designer() {
  const woman = S.me.gender === 'زن';
  const v = view.code;
  if (!v[5]) v.length = 5; // «ساده» همان کد ۵ رقمی می‌ماند
  const row = (title, i, labels, colors) => `<h3>${title}</h3><div class="options">${labels.map((label, n) =>
    `<button class="${colors ? 'swatch' : ''} ${(v[i] || 0) === n ? 'sel' : ''}" data-av="${i}:${n}" aria-pressed="${(v[i] || 0) === n}" ${
      colors ? `style="background:${label}" aria-label="${title} ${n + 1}"` : ''}>${colors ? '' : label}</button>`).join('')}</div>`;
  return `<div class="bar"><button data-back="1">‹ برگشت</button><h2>طراحی آواتار</h2></div>
    <div class="preview">${ava({ gender: S.me.gender, avatar: v.join('') }, '', 'big')}</div>
    <div class="panel">${row('مدل', 2, woman ? ['روسری', 'موی بلند', 'گوجه‌ای', 'موی کوتاه'] : ['کوتاه', 'فرق کج', 'فرفری', 'بدون مو'])}
    ${row('شغل و پوشش', 5, ROLES[woman ? 'زن' : 'مرد'])}
    ${row(woman && v[2] === 0 ? 'رنگ روسری' : 'رنگ مو', 3, AV.color, true)}
    ${row('رنگ پوست', 1, AV.skin, true)}
    ${row('زمینه', 0, AV.bg, true)}
    ${row('جزئیات', 4, woman ? ['ساده', 'عینک'] : ['ساده', 'عینک', 'ریش', 'ریش و عینک'])}</div>
    <div class="row"><button class="main" data-saveav="1">ذخیره آواتار</button><button data-random="1">🎲 شانسی</button></div>`;
}
