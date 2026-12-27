/* مُجيب — تفاعلات الصفحة. بدون مكتبات وبدون خطوة بناء.
   Mujeeb landing page behaviour. No libraries, no build step. */
(() => {
  const D = window.MUJEEB, L = p => Lang.pick(p), T = (ar, en) => (Lang.en ? en : ar);
  const $ = id => document.getElementById(id);
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const ico = (n, c = '') => `<svg class="ico ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const wa = msg => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg)}`;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const press = (btns, on) => btns.forEach(b => b.setAttribute('aria-pressed', String(on(b))));

  const time = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? T('ص', 'AM') : T('م', 'PM')}`; };
  const date = n => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
  const loc = () => (Lang.en ? 'en-GB' : 'ar-JO-u-nu-latn');
  const day = n => [T('اليوم', 'Today'), T('غدًا', 'Tomorrow'), T('بعد غد', 'In two days')][n] || date(n).toLocaleDateString(loc(), { weekday: 'long' });
  const now = () => { const d = new Date(); return `${d.getHours()}:${d.getMinutes()}`; };

  /* ── شكل فقاعة الشعار: يُقص على الصور بمقاسها الفعلي ── */
  function bubble(el) {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const narrow = innerWidth <= 900, r = rem * (narrow ? 2.4 : 5), t = rem * (narrow ? 2.6 : 5.5), b = h - t;
    // الصورة ملاصقة لحافة الشاشة، والذيل ينزل من جهة الحافة كما في الشعار
    const hero = el.dataset.bubble === 'hero', tailLeft = hero ? !Lang.en : Lang.en;
    const x = v => (tailLeft ? v : w - v).toFixed(1), sw = tailLeft ? 1 : 0;
    el.style.clipPath = `path("M${x(0)} 0H${x(w)}V${(b - r).toFixed(1)}A${r} ${r} 0 0 ${sw} ${x(w - r)} ${b.toFixed(1)}H${x(t * 1.5)}L${x(rem * .5)} ${(h - 2).toFixed(1)}Q${x(0)} ${h} ${x(0)} ${(h - rem * .7).toFixed(1)}Z")`;
  }
  const shaped = all('[data-bubble]'), shape = new ResizeObserver(es => es.forEach(e => bubble(e.target)));
  shaped.forEach(el => shape.observe(el));

  /* ── الشريط العلوي ── */
  const menu = open => { $('navLinks').classList.toggle('open', open); $('menuBtn').setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
  $('menuBtn').onclick = () => menu($('menuBtn').getAttribute('aria-expanded') !== 'true');
  $('navLinks').onclick = e => { if (e.target.closest('a')) menu(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
  matchMedia('(min-width:1021px)').addEventListener('change', () => menu(false));
  const onScroll = () => { $('nav').classList.toggle('stuck', scrollY > 8); $('waFloat').classList.toggle('show', scrollY > innerHeight * .8 && $('contact').getBoundingClientRect().top > innerHeight * .7); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const links = all('#navLinks a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    const a = links.find(l => l.hash === '#' + e.target.id); if (a) a.classList.toggle('on', e.isIntersecting);
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => spy.observe(document.querySelector(l.hash)));
  const themeColor = () => { document.querySelector('meta[name=theme-color]').content = document.documentElement.dataset.theme === 'dark' ? '#080f0c' : '#f1e9db'; };
  $('themeBtn').onclick = () => { const r = document.documentElement, t = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = t; themeColor(); try { localStorage.setItem('mujeeb_theme', t); } catch (e) {} };
  themeColor();
  $('langBtn').onclick = () => Lang.set(Lang.en ? 'ar' : 'en');

  /* ── الواجهة الأولى ── */
  const HERO = {
    clinic: { at: '22:47', q: ['في مجال أجي عالعيادة بكرا بعد العصر؟', 'Could I come to the clinic tomorrow afternoon?'], a: ['أهلًا! في موعد 4:30، بثبّتلك إياه؟', 'Hi! There’s a 4:30 slot. Shall I book it?'], i: 'appointments', t: ['موعد جديد: مراجعة أسنان', 'New booking: dental check-up'], s: ['غدًا، 4:30 م', 'Tomorrow, 4:30 PM'], g: ['مؤكد', 'Confirmed'] },
    shop: { at: '15:20', q: ['بدي كيلو مكسرات مشكّلة، بتوصلوا على خلدا؟', 'I’d like a kilo of mixed nuts. Do you deliver to Khalda?'], a: ['أكيد، بوصلك اليوم. محمّصة ولا نيّة؟', 'We do, today. Roasted or raw?'], i: 'orders', t: ['طلب جديد: كيلو مكسرات محمّصة', 'New order: 1 kg roasted nuts'], s: ['توصيل، خلدا', 'Delivery, Khalda'], g: ['قيد التجهيز', 'Preparing'] },
    booking: { at: '23:52', q: ['في دور للحلاقة بكرا الصبح؟', 'Any haircut slots tomorrow morning?'], a: ['في الساعة 10:00 وفي 11:30. شو بناسبك؟', 'There’s 10:00 and 11:30. Which suits you?'], i: 'booking', t: ['حجز جديد: حلاقة ولحية', 'New booking: haircut and beard'], s: ['غدًا، 10:00 ص', 'Tomorrow, 10:00 AM'], g: ['مؤكد', 'Confirmed'] }
  };
  const hero = $('top');
  function drawHero() {
    const k = hero.dataset.sector, h = HERO[k];
    press(all('button', $('heroTabs')), b => b.dataset.sector === k);
    all('.swap').forEach(s => s.setAttribute('aria-hidden', s.dataset.for !== k));
    $('heroThread').innerHTML = `<p class="say in">${esc(L(h.q))}<small>${time(h.at)}</small></p><p class="say bot">${esc(L(h.a))}<small>${T('مُجيب', 'Mujeeb')}</small></p>
      <div class="ticket">${ico(h.i)}<div><b>${esc(L(h.t))}</b><span>${esc(L(h.s))}</span></div><i class="tag ok" style="font-style:normal">${esc(L(h.g))}</i></div>`;
  }
  $('heroTabs').onclick = e => { const b = e.target.closest('button'); if (b) { hero.dataset.sector = b.dataset.sector; drawHero(); } };

  /* ── حالة لوحة الإدارة (مشتركة مع محادثة الوكيل) ── */
  const S = { view: 'overview', q: '', chat: 0, series: 'appointments', appointments: D.appointments, orders: D.orders, chats: D.chats, activity: D.activity, channels: D.channels, settings: D.settings };
  const note = t => S.activity.unshift({ t, at: now(), fresh: true });
  const clearNew = () => ['appointments', 'orders', 'chats'].forEach(k => S[k].forEach(x => { x.isNew = false; }));

  /* ── محادثة الوكيل ── */
  let scen = 'booking', timers = [], talk = null;
  const wait = (f, ms) => timers.push(setTimeout(f, calm.matches ? 0 : ms));
  const show = (k, v) => (k === 'time' ? time(v) : k === 'day' ? day(v) : L(v));
  function startChat(k) {
    timers.forEach(clearTimeout); timers = []; scen = k;
    const s = D.scenarios[k];
    talk = { log: [['in', s.open]], data: {}, node: null, busy: false, result: null };
    drawChat(); botSays('start');
  }
  function botSays(id) {
    const node = D.scenarios[scen][id]; talk.busy = true; drawChat();
    wait(() => {
      talk.busy = false; talk.node = id; Object.assign(talk.data, node.set); talk.log.push(['bot', node.say]);
      if (node.result) finish(node); drawChat();
    }, 850);
  }
  function choose(i) {
    const c = D.scenarios[scen][talk.node].choices[i]; talk.node = null;
    Object.assign(talk.data, c.set); talk.log.push(['in', c.t]); botSays(c.to);
  }
  function finish(node) {
    clearNew(); const d = talk.data; talk.result = node.result;
    if (node.result === 'appointments') {
      S.appointments.unshift({ name: d.name, service: d.service, day: d.day, time: d.time, ok: true, isNew: true });
      note([`حجز الوكيل موعدًا باسم ${d.name[0]}`, `The agent booked ${d.name[1]} in`]);
    } else if (node.result === 'orders') {
      const id = Math.max(...S.orders.map(o => o.id)) + 1; d.order = '#' + id;
      S.orders.unshift({ id, name: d.name, item: d.item.map(t => `${t}، ${d.size}`.replace('،', t === d.item[1] ? ',' : '،')), way: d.way, step: 0, isNew: true });
      note([`سجّل الوكيل طلب ${d.name[0]} #${id}`, `The agent recorded ${d.name[1]}’s order #${id}`]);
    } else {
      S.chats.unshift({ name: d.name, channel: 'whatsapp', state: node.solved ? 'solved' : 'team', log: talk.log.slice(), isNew: true }); S.chat = 0;
      note(node.solved ? [`أجاب الوكيل ${d.name[0]} عن طلبه`, `The agent answered ${d.name[1]} about an order`] : [`حوّل الوكيل محادثة ${d.name[0]} إلى أحمد`, `The agent passed ${d.name[1]}’s chat to Ahmad`]);
    }
    S.q = ''; drawApp();
  }
  function drawChat() {
    const s = D.scenarios[scen], ch = !talk.busy && talk.node && s[talk.node].choices;
    $('scenarios').innerHTML = Object.entries(D.scenarios).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${k === scen}">${esc(L(v.label))}</button>`).join('');
    $('chatBiz').textContent = L(s.business);
    const box = $('chatLog'), had = box.dataset.k === scen + Lang.en ? box.querySelectorAll('.say').length : 0; box.dataset.k = scen + Lang.en;
    box.querySelector('.dots')?.remove(); if (!had) box.innerHTML = '';
    talk.log.slice(had).forEach(([w, t]) => box.insertAdjacentHTML('beforeend', `<p class="say ${w}">${esc(L(t))}</p>`));
    if (talk.busy) box.insertAdjacentHTML('beforeend', '<span class="dots"><i></i><i></i><i></i></span>');
    box.scrollTop = box.scrollHeight;
    $('chatChoices').innerHTML = ch ? ch.map((c, i) => `<button type="button" data-i="${i}">${esc(L(c.t))}</button>`).join('')
      : talk.result ? `<button type="button" data-again>${T('ابدأ من جديد', 'Start again')}</button>` : '';
    const f = Object.entries(D.fields).filter(([k]) => talk.data[k] != null), dl = $('slip');
    const html = f.map(([k, l]) => `<div data-k="${k}"><dt>${esc(L(l))}</dt><dd><bdi>${esc(show(k, talk.data[k]))}</bdi></dd></div>`).join('') || `<p class="wait">${T('بانتظار أول معلومة من العميل', 'Waiting for the first detail')}</p>`;
    if (dl.dataset.h !== html) { dl.innerHTML = html; dl.dataset.h = html; }
    const where = { appointments: ['شاهد الموعد في لوحة الفريق', 'See the appointment on the board'], orders: ['شاهد الطلب في لوحة الفريق', 'See the order on the board'], inbox: ['شاهد المحادثة عند الفريق', 'See the chat in the inbox'] }[talk.result];
    $('slipEnd').innerHTML = where ? `<button type="button" class="btn btn-gold" id="toBoard">${esc(L(where))}</button>` : '';
  }
  $('scenarios').onclick = e => { const b = e.target.closest('button'); if (b) startChat(b.dataset.k); };
  $('chatChoices').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('again' in b.dataset) startChat(scen); else choose(+b.dataset.i); };
  $('chatReset').onclick = () => startChat(scen);
  $('slipEnd').onclick = e => { if (e.target.closest('#toBoard')) { go(talk.result); $('app').scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' }); } };

  /* ── لوحة الإدارة ── */
  const has = (...t) => !S.q || t.map(x => L(x)).join(' ').toLowerCase().includes(S.q.toLowerCase());
  const none = () => `<p class="empty">${S.q ? T('لا نتائج بهذا البحث. جرّب كلمة أخرى.', 'Nothing matches. Try another word.') : T('لا شيء هنا بعد.', 'Nothing here yet.')}</p>`;
  const list = rows => rows.join('') || none();
  const openChats = () => S.chats.filter(c => c.state !== 'solved').length;
  const chatTag = c => c.state === 'solved' ? `<span class="tag ok">${T('محلولة', 'Solved')}</span>` : c.state === 'team' ? `<span class="tag">${T('مع أحمد', 'With Ahmad')}</span>` : `<span class="tag">${T('مفتوحة', 'Open')}</span>`;
  const badge = { inbox: openChats, appointments: () => S.appointments.filter(a => !a.ok).length, orders: () => S.orders.filter(o => o.step < 3).length };
  const people = () => { const m = new Map(); const add = (n, k) => { const e = m.get(n[0]) || { name: n, appointments: 0, orders: 0, chats: 0 }; e[k]++; m.set(n[0], e); }; S.appointments.forEach(a => add(a.name, 'appointments')); S.orders.forEach(o => add(o.name, 'orders')); S.chats.forEach(c => add(c.name, 'chats')); return [...m.values()]; };
  const logList = (n = 99) => `<ul class="log">${list(S.activity.filter(a => has(a.t)).slice(0, n).map(a => `<li>${esc(L(a.t))}<time>${time(a.at)}</time></li>`))}</ul>`;

  const V = {
    overview: () => `<div class="kpis">${[['appointments', S.appointments.filter(a => a.day === 0).length, T('مواعيد اليوم', 'Today’s appointments')], ['orders', badge.orders(), T('طلبات قيد العمل', 'Orders in progress')], ['inbox', openChats(), T('محادثات مفتوحة', 'Open conversations')], ['contacts', people().length, T('جهات اتصال', 'Contacts')]].map(([v, n, t]) => `<button type="button" data-go="${v}"><span>${t}</span><b>${n}</b></button>`).join('')}</div>
      <div class="two"><div><h4>${T('أحدث المحادثات', 'Latest conversations')}</h4>${list(S.chats.filter(c => has(c.name)).map(c => `<div class="row ${c.isNew ? 'new' : ''}"><b>${esc(L(c.name))}</b><span>${esc(L(D.channels.find(x => x.id === c.channel).name))}</span>${chatTag(c)}<button type="button" class="mini ghost" data-chat="${S.chats.indexOf(c)}">${T('افتح', 'Open')}</button></div>`))}</div>
      <div><h4>${T('أحدث النشاطات', 'Latest activity')}</h4>${logList(4)}</div></div>`,
    accounts: () => list(S.channels.filter(c => has(c.name)).map(c => `<div class="row set">${ico(c.id)}<div><b>${esc(L(c.name))}</b><small>${c.on ? T('متصل، ومُجيب يرد عليه', 'Connected, Mujeeb is replying') : T('غير متصل', 'Not connected')}</small></div><button type="button" class="sw" role="switch" aria-checked="${c.on}" aria-label="${esc(L(c.name))}" data-ch="${c.id}"></button></div>`)),
    inbox: () => {
      const items = S.chats.map((c, i) => [c, i]).filter(([c]) => has(c.name)); if (!items.length) return none();
      if (!items.some(([, i]) => i === S.chat)) S.chat = items[0][1];
      const c = S.chats[S.chat];
      return `<div class="box"><div class="box-list">${items.map(([x, i]) => `<button type="button" data-chat="${i}" ${i === S.chat ? 'aria-current="true"' : ''}>${ico(x.channel)}<b>${esc(L(x.name))}</b><small>${esc(L(x.log.at(-1)[1]))}</small></button>`).join('')}</div>
        <div class="box-chat"><div class="box-top">${chatTag(c)}${c.state === 'open' ? `<button type="button" class="mini" data-take>${T('استلم المحادثة', 'Take over')}</button>` : c.state === 'team' ? `<button type="button" class="mini" data-solve>${T('أنهِ المحادثة', 'Mark solved')}</button>` : ''}</div>
        <div class="box-log">${c.log.map(([w, t]) => `<p class="say ${w}">${esc(L(t))}<small>${w === 'bot' ? T('مُجيب', 'Mujeeb') : w === 'me' ? T('أحمد', 'Ahmad') : esc(L(c.name))}</small></p>`).join('')}</div>
        <form id="reply"><input id="replyText" autocomplete="off" aria-label="${T('اكتب ردك', 'Write a reply')}" placeholder="${T('اكتب ردك', 'Write a reply')}"><button aria-label="${T('إرسال', 'Send')}">${ico('send', 'flip')}</button></form></div></div>`;
    },
    contacts: () => list(people().filter(p => has(p.name)).map(p => `<div class="row"><b>${esc(L(p.name))}</b><span>${[p.chats && T('محادثات', 'Conversations'), p.appointments && T('مواعيد', 'Appointments'), p.orders && T('طلبات', 'Orders')].filter(Boolean).join(T('، ', ', '))}</span></div>`)),
    customers: () => list(people().filter(p => (p.orders || p.appointments) && has(p.name)).map(p => `<div class="row"><b>${esc(L(p.name))}</b><span>${T('المواعيد', 'Appointments')}: ${p.appointments}</span><span>${T('الطلبات', 'Orders')}: ${p.orders}</span></div>`)),
    calendar: () => `<div class="cal-wrap"><div class="cal">${[0, 1, 2, 3, 4, 5].map(n => `<section><h4>${day(n)}<small>${date(n).toLocaleDateString(loc(), { day: 'numeric', month: 'long' })}</small></h4>${S.appointments.filter(a => a.day === n && has(a.name, a.service)).sort((a, b) => a.time.localeCompare(b.time)).map(a => `<div class="${a.ok ? 'ok' : ''}"><b>${time(a.time)}</b>${esc(L(a.name))}<br><small>${esc(L(a.service))}</small></div>`).join('')}</section>`).join('')}</div></div>`,
    orders: () => list(S.orders.filter(o => has(o.name, o.item, o.way, '#' + o.id)).map(o => `<div class="row ${o.isNew ? 'new' : ''}"><div><b>${esc(L(o.item))}</b><small><bdi>#${o.id}</bdi> ${esc(L(o.name))}</small></div><span>${esc(L(o.way))}</span><span class="tag ${o.step === 3 ? 'ok' : ''}">${esc(L(D.steps[o.step]))}</span>${o.step < 3 ? `<button type="button" class="mini ghost" data-order="${o.id}">${T('الخطوة التالية', 'Next step')}</button>` : ''}</div>`)),
    appointments: () => list(S.appointments.map((a, i) => [a, i]).filter(([a]) => has(a.name, a.service)).sort(([a], [b]) => (b.isNew || 0) - (a.isNew || 0) || a.day - b.day || a.time.localeCompare(b.time)).map(([a, i]) => `<div class="row ${a.isNew ? 'new' : ''}"><div><b>${esc(L(a.name))}</b><small>${esc(L(a.service))}</small></div><span>${day(a.day)}، ${time(a.time)}</span><span class="tag ${a.ok ? 'ok' : ''}">${a.ok ? T('مؤكد', 'Confirmed') : T('بانتظار التأكيد', 'Waiting')}</span>${a.ok ? '' : `<button type="button" class="mini" data-ok="${i}">${T('ثبّت الموعد', 'Confirm')}</button>`}</div>`.replace('، ', T('، ', ', ')))),
    reports: () => {
      const v = D.report[S.series], m = Math.max(...v);
      return `<div class="chips" role="group">${['appointments', 'orders', 'inbox'].map(k => `<button type="button" data-series="${k}" aria-pressed="${k === S.series}">${esc(L(k === 'inbox' ? ['المحادثات', 'Conversations'] : D.views[k]))}</button>`).join('')}</div>
        <div class="bars">${v.map((n, i) => `<button type="button" class="${n === m ? 'top' : ''}" aria-label="${esc(L(D.report.days[i]))}: ${n}"><b>${n}</b><i style="height:${(n / m * 82).toFixed(1)}%"></i></button>`).join('')}</div>
        <div class="bar-days" aria-hidden="true">${D.report.days.map(d => `<span>${esc(L(d))}</span>`).join('')}</div>`;
    },
    activity: () => logList(),
    settings: () => list(S.settings.filter(s => has(s.name, s.note)).map(s => `<div class="row set">${ico('check')}<div><b>${esc(L(s.name))}</b><small>${esc(L(s.note))}</small></div><button type="button" class="sw" role="switch" aria-checked="${s.on}" aria-label="${esc(L(s.name))}" data-set="${s.id}"></button></div>`))
  };
  function drawApp() {
    const nav = $('appNav');
    nav.innerHTML = Object.entries(D.views).map(([k, t]) => { const n = badge[k]?.(); return `<button type="button" data-go="${k}" ${k === S.view ? 'aria-current="page"' : ''}>${ico(k)}<span>${esc(L(t))}</span>${n ? `<span class="n">${n}</span>` : ''}</button>`; }).join('');
    $('appTitle').textContent = L(D.views[S.view]);
    $('appSearch').value = S.q; $('appSearch').closest('label').style.visibility = S.view === 'reports' ? 'hidden' : '';
    $('appView').innerHTML = V[S.view]();
    const lg = $('appView').querySelector('.box-log'); if (lg) lg.scrollTop = lg.scrollHeight;
  }
  function go(v) {
    S.view = v; S.q = ''; drawApp(); $('appView').scrollTop = 0;
    const n = $('appNav'), b = n.querySelector('[aria-current]');
    n.scrollTo({ left: b.offsetLeft - (n.clientWidth - b.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  }
  $('app').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.go) go(d.go);
    else if (d.chat) { S.chat = +d.chat; if (S.view === 'inbox') drawApp(); else go('inbox'); }
    else if (d.ok) { const a = S.appointments[+d.ok]; a.ok = true; note([`ثبّت أحمد موعد ${a.name[0]}`, `Ahmad confirmed ${a.name[1]}’s appointment`]); drawApp(); }
    else if (d.order) { const o = S.orders.find(x => x.id === +d.order); o.step++; note([`الطلب #${o.id}: ${D.steps[o.step][0]}`, `Order #${o.id}: ${D.steps[o.step][1]}`]); drawApp(); }
    else if (d.series) { S.series = d.series; drawApp(); }
    else if (d.ch) { const c = S.channels.find(x => x.id === d.ch); c.on = !c.on; drawApp(); }
    else if (d.set) { const c = S.settings.find(x => x.id === d.set); c.on = !c.on; drawApp(); }
    else if ('take' in d) { const c = S.chats[S.chat]; c.state = 'team'; note([`استلم أحمد محادثة ${c.name[0]}`, `Ahmad took over ${c.name[1]}’s chat`]); drawApp(); $('replyText').focus({ preventScroll: true }); }
    else if ('solve' in d) { const c = S.chats[S.chat]; c.state = 'solved'; note([`أنهى أحمد محادثة ${c.name[0]}`, `Ahmad solved ${c.name[1]}’s chat`]); drawApp(); }
  });
  $('app').addEventListener('submit', e => {
    e.preventDefault(); const t = $('replyText').value.trim(); if (!t) return;
    const c = S.chats[S.chat]; c.log.push(['me', t]); if (c.state === 'open') c.state = 'team'; drawApp(); $('replyText').focus({ preventScroll: true });
  });
  $('appSearch').oninput = e => { S.q = e.target.value.trim(); $('appView').innerHTML = V[S.view](); };

  /* ── القطاعات ── */
  const panels = all('.panel');
  const openPanel = p => panels.forEach(x => { const on = x === p; x.classList.toggle('is-open', on); x.querySelector('.panel-hit').setAttribute('aria-expanded', on); });
  panels.forEach(p => { p.querySelector('.panel-hit').onclick = () => openPanel(p); });

  /* ── دورة الدفع والتواصل بشأن الخطط ── */
  let yearlyBilling = false;
  function updateInquiryLinks() {
    all('[data-inquiry]').forEach(link => {
      const inquiry = D.inquiries[link.dataset.inquiry];
      if (!inquiry) return;
      const plan = ['starter', 'growth', 'business'].includes(link.dataset.inquiry);
      const billing = yearlyBilling ? T(' أفضّل الاشتراك السنوي.', ' I prefer yearly billing.') : T(' أفضّل الاشتراك الشهري.', ' I prefer monthly billing.');
      link.href = wa(L(inquiry) + (plan ? billing : ''));
    });
  }
  function updateBilling() {
    press(all('#billing button'), b => b.dataset.cycle === (yearlyBilling ? 'y' : 'm'));
    all('.plans article').forEach(card => {
      const price = card.querySelector('[data-monthly-price]');
      const monthly = Number(price.dataset.monthlyPrice);
      const discounted = monthly * 80 / 100;
      price.textContent = String(yearlyBilling ? discounted : monthly);
      card.querySelector('[data-annual-total]').textContent = (discounted * 12).toLocaleString('en-US');
      card.querySelector('.annual-payment').hidden = !yearlyBilling;
    });
    updateInquiryLinks();
  }
  $('billing').onclick = e => {
    const button = e.target.closest('[data-cycle]');
    if (!button) return;
    yearlyBilling = button.dataset.cycle === 'y';
    updateBilling();
  };

  /* ── نموذج التواصل: يفتح واتساب برسالة جاهزة ── */
  $('contactForm').onsubmit = e => {
    e.preventDefault(); const f = e.target, name = $('cName').value.trim(); const field = $('cName').closest('.field');
    field.classList.toggle('bad', !name); $('cName').setAttribute('aria-invalid', !name); if (!name) return $('cName').focus();
    const type = $('cType').selectedOptions[0].textContent, msg = $('cMsg').value.trim();
    open(wa(T(`مرحبًا، أنا ${name}. نوع العمل: ${type}.${msg ? `\n${msg}` : ''}`, `Hello, I'm ${name}. Type of business: ${type}.${msg ? `\n${msg}` : ''}`)), '_blank', 'noopener');
  };
  $('cName').oninput = () => { $('cName').closest('.field').classList.remove('bad'); $('cName').removeAttribute('aria-invalid'); };

  /* ── ودجت مُجيب الحقيقي: يعمل على الموقع الرسمي فقط ── */
  if (/(^|\.)mujeebtech\.com$/.test(location.hostname)) {
    const s = document.createElement('script'); s.src = 'https://api.mujeebtech.com/widget.js'; s.dataset.siteKey = 'wgt_Zlqm6DkIfvmPVFAq1Y1GHV8u4Camt3Lm'; s.defer = true; document.body.append(s);
  }

  Lang.onChange(() => { drawHero(); if (talk) drawChat(); drawApp(); updateInquiryLinks(); shaped.forEach(bubble); });
  Lang.init(); startChat('booking');
})();
