import { qrSVG } from './qr.js';
const $ = (s, root = document) => root.querySelector(s);
const app = $('#app'), overlay = $('#overlay'), menuLayer = $('#menu-layer');
const paths = {
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H8l-5 2 1.7-5A8.5 8.5 0 1 1 21 11.5Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  userplus: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1M19 8v8m-4-4h8"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  settings: '<path d="m9 3 .6 2.3a8 8 0 0 1 4.8 0L15 3l3 1.7-.6 2.3a8 8 0 0 1 2.4 4.1l2.2.8v3.3l-2.2.8a8 8 0 0 1-2.4 4.1l.6 2.3-3 1.7-.6-2.3a8 8 0 0 1-4.8 0L9 24l-3-1.7.6-2.3a8 8 0 0 1-2.4-4.1L2 15.1v-3.3l2.2-.8a8 8 0 0 1 2.4-4.1L6 4.7Z" transform="translate(2 0) scale(.83)"/><circle cx="12" cy="12" r="3"/>',
  arrow: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  send: '<path d="m3 4 18 8-18 8 4-8-4-8Zm4 8h14"/>',
  clip: '<path d="m8 13 7-7a4 4 0 0 1 6 6l-9 9a6 6 0 0 1-8-8l9-9m-5 13 9-9"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14a4 4 0 0 0 8 0M8.5 9h.1m6.8 0h.1"/>',
  pin: '<path d="m8 3 8 0-1 7 4 4H5l4-4-1-7Zm4 11v7"/>',
  archive: '<path d="M3 4h18v4H3zM5 8v12h14V8m-10 4h6"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  reply: '<path d="m10 5-7 7 7 7v-5c5-1 8 1 11 4-1-8-5-11-11-11z"/>',
  forward: '<path d="m14 5 7 7-7 7v-5c-5-1-8 1-11 4 1-8 5-11 11-11z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6"/>',
  edit: '<path d="m4 16 12-12 4 4L8 20H4zM13 7l4 4"/>',
  check: '<path d="m3 12 4 4 8-9m-3 9 8-9"/>',
  single: '<path d="m4 12 5 5L20 6"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="2"/><path d="m4 18 6-6 3 3 3-4 5 6"/>',
  file: '<path d="M5 3h9l5 5v13H5zM14 3v6h5"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>',
  star: '<path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/>',
  logout: '<path d="M10 4H4v16h6m4-13 5 5-5 5m-6-5h11"/>',
  bell: '<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || ''}</svg>`;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brand = () => `<div class="brand"><img src="/brand.svg" alt=""><div><div class="brand-name">وِصال</div><div class="brand-en">WESAL</div></div></div>`;
const ib = (action, name, label, extra = '') => `<button type="button" class="icon-btn ${extra}" data-action="${action}" title="${label}" aria-label="${label}">${icon(name)}</button>`;
const avatar = (u, large = false) => `<span class="avatar ${large ? 'large' : ''}">${u?.avatar ? `<img src="/media/${esc(u.avatar)}" alt="">` : esc((u?.name || 'و').trim().slice(0, 1))}</span>`;
const state = { user: null, chats: [], active: null, messages: [], more: false, tab: 'all', query: '', context: null, mobileOpen: false, stream: null };
let toastTimer, refreshTimer, refreshVersion = 0, longTimer, longStart, currentDialogCleanup, typingDisplayTimer, lastTyping = 0;
const pendingMessages = new Set();
function toast(text) {
  $('#toast').textContent = text;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').textContent = '', 3200);
}
async function api(path, method = 'GET', data) {
  const r = await fetch(path, { method, ...(data === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }) });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || 'تعذر إكمال الطلب');
  return j;
}
const query = obj => new URLSearchParams(obj).toString();
async function upload(file) {
  const r = await fetch('/api/media?' + query({ name: file.name || 'image.jpg' }), {
    method: 'POST', headers: { 'Content-Type': file.type || 'application/octet-stream' }, body: file
  });
  const j = await r.json(); if (!r.ok) throw new Error(j.error); return j;
}
function dialog(title, content, wide = false) {
  if (currentDialogCleanup) { currentDialogCleanup(); currentDialogCleanup = null; }
  overlay.innerHTML = `<section class="dialog ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="dialog-head"><h2>${esc(title)}</h2>${ib('close-dialog','close','إغلاق')}</div>${content}</section>`;
  const first = $('input:not([type=file]), textarea', overlay); if (first) setTimeout(() => first.focus(), 40);
}
function closeDialog() {
  if (currentDialogCleanup) { currentDialogCleanup(); currentDialogCleanup = null; }
  overlay.innerHTML = '';
}
function formHandler(fn) {
  const form = $('form', overlay);
  if (form) form.onsubmit = async e => {
    e.preventDefault(); const button = $('button[type=submit]', form); if (button) button.disabled = true;
    try { await fn(new FormData(form), form); } catch (err) { toast(err.message); }
    finally { if (button) button.disabled = false; }
  };
}
function option(action, name, label, attrs = '') {
  return `<button class="option" data-action="${action}" ${attrs}>${icon(name)}<span class="grow">${label}</span>${icon('arrow')}</button>`;
}
function welcome() {
  state.stream?.close(); state.stream = null;
  app.innerHTML = `<div class="welcome">
    <header class="welcome-header">${brand()}<div class="tag"><span class="tag-dot"></span> مساحة المراسلة</div></header>
    <div class="welcome-body"><section class="welcome-card">
      <div class="welcome-art" aria-hidden="true"><div class="art-glow"></div><div class="orbit two"></div><div class="orbit"></div><div class="orbit three"></div>
        <div class="float-chip chip-one">${icon('chat')}</div><img class="art-logo" src="/brand.svg" alt="">
        <div class="float-chip chip-two">${icon('check')}</div></div>
      <div class="welcome-copy"><div class="eyebrow">أهلاً بك في وِصال</div><h1>مساحة تجمعكم.</h1>
      <p>تواصل بالرسائل والصور والملصقات، في تجربة محادثة هادئة وسلسة.</p>
      <div class="welcome-actions"><button class="primary" data-action="create">${icon('userplus')} إنشاء حساب جديد ${icon('arrow').replace('class="icon"','class="icon arrow"')}</button>
      <button class="soft" data-action="old">${icon('user')} حسابي القديم ${icon('arrow').replace('class="icon"','class="icon arrow"')}</button></div></div>
    </section></div><footer class="welcome-footer"><span>وِصال · WESAL</span><span>مساحة محلية على هذا الجهاز</span></footer></div>`;
}
function createProfile() {
  dialog('إنشاء حساب محلي', `<form><label class="field">الاسم الذي تريده<input name="name" required maxlength="60" placeholder="اكتب اسمك"></label>
    <p class="muted tiny">يُحفظ الملف محلياً دون كلمة مرور. يمكن لمن يستخدم هذه المساحة فتحه.</p><button class="primary" type="submit">إنشاء الحساب</button></form>`);
  formHandler(async f => {
    const u = await api('/api/profiles','POST',{ name: f.get('name') });
    dialog('رقم وِصال الخاص بك', `<div class="form-stack"><p>احتفظ برقمك للعثور على ملفك في هذه المساحة.</p>
      <input dir="ltr" readonly value="${esc(u.number)}"><button class="soft" data-action="copy-number" data-number="${esc(u.number)}">${icon('copy')} نسخ الرقم</button>
      <button class="primary" data-action="enter" data-number="${esc(u.number)}">الدخول إلى وِصال</button></div>`);
  });
}
function oldProfile() {
  dialog('حسابي القديم', `<form><label class="field">رقم وِصال<input name="number" inputmode="numeric" dir="ltr" pattern="[0-9]{8}" maxlength="8" required placeholder="36000000"></label>
    <p class="muted tiny">أدخل رقم ملف محلي محفوظ. لا تتوفر حماية بكلمة مرور في هذه النسخة.</p><button type="submit" class="primary">الدخول</button></form>`);
  formHandler(async f => enter(String(f.get('number'))));
}
async function enter(number) {
  const u = await api('/api/profile?' + query({ number }));
  state.user = u; state.active = null; state.messages = []; state.mobileOpen = false; state.tab = 'all'; state.query = ''; state.context = null;
  localStorage.setItem('wesal-profile', number); closeDialog(); workspace();
  await refresh();
  state.stream?.close();
  state.stream = new EventSource('/events');
  state.stream.addEventListener('change', e => {
    const change = JSON.parse(e.data);
    if (change.action === 'update') pendingMessages.add(change.message);
    if (change.action === 'hide' && change.owner === state.user?.number) {
      state.messages = state.messages.filter(m => m.id !== change.message);
      renderMessages();
    }
    clearTimeout(refreshTimer); refreshTimer = setTimeout(() => refresh().catch(() => {}), 90);
  });
  state.stream.addEventListener('typing', e => {
    const d = JSON.parse(e.data);
    if (d.conversation !== state.active || d.sender === state.user?.number) return;
    const sub = $('.chat-header .sub'); if (!sub) return;
    sub.textContent = 'يكتب الآن…';
    clearTimeout(typingDisplayTimer);
    typingDisplayTimer = setTimeout(() => { if (sub.isConnected) sub.textContent = activeChat()?.peer || ''; }, 1700);
  });
  const person = new URLSearchParams(location.search).get('person');
  if (person) {
    history.replaceState(null,'',location.pathname);
    try { await findContact(person); } catch (e) { toast(e.message); }
  }
}
function workspace() {
  app.innerHTML = `<div class="workspace"><aside class="sidebar">
    <div class="side-top">${brand()}${ib('settings','settings','الإعدادات')}</div>
    <div class="side-heading"><h2>المحادثات</h2>${ib('add-contact','plus','محادثة جديدة','new-chat')}</div>
    <div class="search-box">${icon('search')}<input id="chat-search" placeholder="ابحث في المحادثات" aria-label="ابحث في المحادثات"></div>
    <div class="side-tabs"><button class="pill active" data-action="tab" data-tab="all">الكل</button><button class="pill" data-action="tab" data-tab="archived">المؤرشفة</button></div>
    <div class="chat-list"></div>
    <div class="side-bottom"><button class="profile-button" data-action="profile"></button>${ib('notifications','bell','الإشعارات')}</div>
    </aside><section class="chat-pane"></section></div>`;
  $('#chat-search').addEventListener('input', e => { state.query = e.target.value; renderList(); });
  renderProfile(); renderList(); renderPane();
}
function renderProfile() {
  const b = $('.profile-button'); if (!b || !state.user) return;
  b.innerHTML = `${avatar(state.user)}<span class="row-content"><span class="row-name">${esc(state.user.name)}</span><div class="muted tiny" dir="ltr">${esc(state.user.number)}</div></span>${icon('arrow')}`;
}
const time = n => n ? new Intl.DateTimeFormat('ar', { hour: '2-digit', minute: '2-digit', hour12: true }).format(n) : '';
const dateLabel = n => new Intl.DateTimeFormat('ar', { weekday: 'long', day: 'numeric', month: 'long' }).format(n);
const chatName = c => c?.alias || c?.name || '';
const lastText = m => !m ? 'ابدأ المحادثة' : m.deleted ? 'تم حذف هذه الرسالة' : m.kind === 'sticker' ? 'ملصق' : m.kind === 'media' ? 'وسائط أو ملف' : m.body;
function renderList() {
  const list = $('.chat-list'); if (!list) return;
  document.querySelectorAll('.pill').forEach(b => b.classList.toggle('active', b.dataset.tab === state.tab));
  const rows = state.chats.filter(c => Boolean(c.archived) === (state.tab === 'archived') &&
    (chatName(c).toLowerCase().includes(state.query.toLowerCase()) || c.peer.includes(state.query)));
  rows.sort((a,b) => b.pinned - a.pinned || (b.last?.created || 0) - (a.last?.created || 0));
  list.innerHTML = rows.length ? rows.map(c => `<button class="chat-row ${state.active === c.conversation ? 'selected' : ''}" data-action="open-chat" data-id="${c.conversation}">
    ${avatar(c)}<span class="row-content"><span class="row-top"><span class="row-name">${esc(chatName(c))} ${c.pinned ? '⌖' : ''}</span><span class="row-time">${time(c.last?.created)}</span></span>
    <span class="row-bottom"><span class="row-last">${esc(lastText(c.last))}</span>${c.unread ? `<span class="count">${c.unread}</span>` : ''}</span></span></button>`).join('')
    : `<div class="side-empty">${state.query ? 'لا توجد نتائج مطابقة' : state.tab === 'archived' ? 'لا توجد محادثات مؤرشفة' : 'لا توجد محادثات بعد'}</div>`;
}
function activeChat() { return state.chats.find(c => c.conversation === state.active); }
function renderPane() {
  const pane = $('.chat-pane'); if (!pane) return;
  $('.workspace').classList.toggle('chat-open', state.mobileOpen);
  const c = activeChat();
  if (!c) {
    pane.innerHTML = `<div class="empty-pane"><div class="empty-card"><div class="empty-art"><img src="/brand.svg" alt=""></div>
      <h2>محادثات وِصال</h2><p>اختر محادثة من القائمة، أو أضف شخصاً باستخدام رقم وِصال لبدء الحديث.</p>
      <button class="primary" data-action="add-contact">${icon('userplus')} محادثة جديدة</button></div></div>`; return;
  }
  pane.innerHTML = `<header class="chat-header">${ib('back-list','back','العودة للمحادثات','mobile-back')}${avatar(c)}
    <div class="grow"><h3>${esc(chatName(c))}</h3><div class="sub" dir="ltr">${esc(c.peer)}</div></div>
    ${ib('message-search','search','البحث في الرسائل')}${ib('chat-options','more','خيارات المحادثة')}</header>
    <div class="chat-wall" aria-label="الرسائل"></div><div class="composer-wrap">
      <div class="compose-context" hidden></div><form class="composer">
      ${ib('attachments','clip','إضافة وسائط')}${ib('stickers','smile','الملصقات')}
      <textarea id="compose" rows="1" placeholder="اكتب رسالة..." aria-label="نص الرسالة"></textarea>
      <button type="submit" class="primary send-btn" aria-label="إرسال">${icon('send')}</button></form></div>`;
  const compose = $('#compose');
  compose.addEventListener('input', () => { compose.style.height = 'auto'; compose.style.height = Math.min(compose.scrollHeight, 140) + 'px'; });
  compose.addEventListener('input', () => {
    if (Date.now() - lastTyping < 900) return;
    lastTyping = Date.now();
    api('/api/typing','POST',{ conversation: state.active, sender: state.user.number }).catch(() => {});
  });
  compose.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('.composer').requestSubmit(); } });
  $('.composer').onsubmit = async e => {
    e.preventDefault(); const text = compose.value.trim(); if (!text) return;
    try { await sendMessage({ kind: 'text', body: text, reply: state.context?.id }); compose.value = ''; compose.style.height = 'auto'; state.context = null; renderContext(); compose.focus(); }
    catch (err) { toast(err.message); }
  };
  renderContext(); renderMessages(true);
}
function renderContext() {
  const el = $('.compose-context'); if (!el) return;
  el.hidden = !state.context;
  el.style.display = state.context ? 'flex' : 'none';
  el.innerHTML = state.context ? `<span>رد على ${esc(lastText(state.context))}</span>${ib('cancel-reply','close','إلغاء الرد')}` : '';
}
const mediaCache = new Map(), stickerCache = new Map();
async function hydrate(items) {
  const ids = new Set(items.flatMap(m => [m.media, m.sticker && stickerCache.get(m.sticker)?.media]).filter(Boolean));
  await Promise.all([...ids].filter(id => !mediaCache.has(id)).map(async id => {
    try { mediaCache.set(id, await api('/api/media-info?' + query({ id }))); } catch {}
  }));
}
async function getStickers() {
  const data = await api('/api/stickers?' + query({ owner: state.user.number }));
  data.stickers.forEach(s => stickerCache.set(s.id, s));
  await hydrate(data.stickers.filter(s => s.media).map(s => ({ media: s.media })));
  return data;
}
const stickerArt = {
  wave: ['👋', '#ffc668'], heart: ['💚', '#ff798c'], laugh: ['😂', '#f8b644'],
  spark: ['✨', '#a6e596'], thumb: ['👍', '#96d9a1'], coffee: ['☕', '#c59472']
};
function stickerVisual(id) {
  const s = stickerCache.get(id);
  if (s?.media) return `<img class="sticker-image" src="/media/${esc(s.media)}" alt="${esc(s.name)}">`;
  const [emoji, color] = stickerArt[id] || ['✦', '#a1e5a4'];
  return `<svg class="sticker-image sticker-anim" viewBox="0 0 100 100" role="img" aria-label="${esc(s?.name || 'ملصق')}">
    <circle cx="50" cy="51" r="42" fill="${color}" opacity=".16"/><circle cx="50" cy="51" r="34" fill="${color}" opacity=".15"/>
    <text x="50" y="66" text-anchor="middle" font-size="53" font-family="Segoe UI Emoji,Apple Color Emoji,sans-serif">${emoji}</text>
    <path d="m15 23 2-5 2 5 5 2-5 2-2 5-2-5-5-2Zm65 48 2-4 2 4 4 2-4 2-2 4-2-4-4-2Z" fill="${color}"/></svg>`;
}
function playTone() {
  try {
    const ctx = new AudioContext(), osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(630, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + .11);
    gain.gain.setValueAtTime(.055, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .16);
    osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + .17);
    osc.onended = () => ctx.close();
  } catch {}
}
function settings() { try { return JSON.parse(state.user.settings); } catch { return {}; } }
function textContent(body) {
  const parts = String(body).split(/(https?:\/\/[^\s<>]+)/gi);
  return parts.map(part => {
    if (!/^https?:\/\//i.test(part)) return esc(part);
    const cleaned = part.replace(/[،.,!?]+$/, '');
    try {
      const u = new URL(cleaned);
      return `<a class="link-card" href="${esc(u.href)}" target="_blank" rel="noreferrer"><strong>${icon('link')} ${esc(u.hostname)}</strong><span class="domain">${esc(u.href)}</span></a>${esc(part.slice(cleaned.length))}`;
    } catch { return esc(part); }
  }).join('');
}
function messageHTML(m) {
  const own = m.sender === state.user.number, c = activeChat();
  let content = '';
  if (m.deleted) content = '<span class="muted">تم حذف هذه الرسالة</span>';
  else if (m.kind === 'sticker') content = stickerVisual(m.sticker);
  else if (m.kind === 'media') {
    const info = mediaCache.get(m.media), url = '/media/' + encodeURIComponent(m.media || '');
    if (info?.mime.startsWith('image/')) content = `<img class="bubble-media" data-action="view-media" data-media="${esc(m.media)}" src="${url}" alt="${esc(info.name)}" loading="lazy">`;
    else if (info?.mime.startsWith('video/')) content = `<video class="bubble-media" src="${url}" controls preload="metadata"></video>`;
    else content = `<a href="${url}" download="${esc(info?.name || 'file')}">${icon('file')} ${esc(info?.name || 'ملف')}</a>`;
    if (m.body) content += `<div class="bubble-text">${textContent(m.body)}</div>`;
  } else content = `<div class="bubble-text">${textContent(m.body)}</div>`;
  const quote = m.reply && !m.deleted ? `<div class="reply-quote">${esc(lastText(m.reply))}</div>` : '';
  const status = own ? `<span class="${c?.peerRead >= m.id ? 'read-mark' : ''}" title="${c?.peerRead >= m.id ? 'مقروءة' : c?.peerDelivered >= m.id ? 'مستلمة' : 'مرسلة'}">${icon(c?.peerDelivered >= m.id ? 'check' : 'single')}</span>` : '';
  return `${quote}${m.forwarded ? '<div class="muted tiny">↪ معاد توجيهها</div>' : ''}${content}
    <div class="bubble-meta">${status}${m.edited ? '<span>عُدلت</span>' : ''}<span>${time(m.created)}</span></div>
    ${(m.reactions || []).map(r => `<span class="reaction">${esc(r.emoji)} ${r.count}</span>`).join('')}`;
}
function renderMessages(bottom = false) {
  const wall = $('.chat-wall'); if (!wall) return;
  const nearBottom = wall.scrollHeight - wall.scrollTop - wall.clientHeight < 100;
  const nodes = [];
  if (state.more) {
    let more = wall.querySelector('[data-key="older"]');
    if (!more) { more = document.createElement('button'); more.className = 'day'; more.dataset.key = 'older'; more.dataset.action = 'older'; more.textContent = 'تحميل رسائل أقدم'; }
    nodes.push(more);
  }
  let day = '';
  const existing = new Map([...wall.children].map(n => [n.dataset.key, n]));
  for (const m of state.messages) {
    const label = new Date(m.created).toDateString();
    if (label !== day) {
      day = label; const key = 'day-' + label;
      const n = existing.get(key) || document.createElement('div');
      n.dataset.key = key; n.className = 'day'; n.textContent = dateLabel(m.created); nodes.push(n);
    }
    const key = 'm-' + m.id, sig = JSON.stringify([m, activeChat()?.peerRead, activeChat()?.peerDelivered]);
    let n = existing.get(key);
    if (!n || n._signature !== sig) {
      n = document.createElement('article'); n.dataset.key = key; n.dataset.message = m.id; n._signature = sig;
      n.className = 'bubble ' + (m.sender === state.user.number ? 'own ' : '') + (m.kind === 'sticker' && !m.deleted ? 'sticker-bubble' : '');
      n.innerHTML = messageHTML(m);
    }
    nodes.push(n);
  }
  let cursor = wall.firstChild;
  for (const n of nodes) {
    if (n === cursor) cursor = cursor.nextSibling;
    else wall.insertBefore(n, cursor);
  }
  const keep = new Set(nodes);
  for (const n of [...wall.children]) if (!keep.has(n)) n.remove();
  if (bottom || nearBottom) wall.scrollTop = wall.scrollHeight;
}
async function refresh() {
  if (!state.user) return;
  const version = ++refreshVersion, number = state.user.number;
  const [u, chats] = await Promise.all([
    api('/api/profile?' + query({ number })), api('/api/conversations?' + query({ owner: number }))
  ]);
  if (version !== refreshVersion || state.user?.number !== number) return;
  const oldUnread = state.chats.reduce((n,c) => n + c.unread, 0);
  state.user = u; state.chats = chats; renderProfile(); renderList();
  const newUnread = chats.reduce((n,c) => n + c.unread, 0);
  if (newUnread > oldUnread && settings().sounds) playTone();
  if (newUnread > oldUnread && settings().notifications) toast('وصلت رسالة جديدة');
  if (chats.some(c => c.last?.sender === c.peer && c.last.id > c.last_delivered))
    await api('/api/delivered','POST',{ owner: number });
  if (state.active) await loadMessages(false);
}
async function loadMessages(initial = false, older = false) {
  const id = state.active, owner = state.user?.number;
  if (!id || !owner) return;
  const before = older ? state.messages[0]?.id : undefined;
  const after = !initial && !older ? state.messages.at(-1)?.id : undefined;
  const data = await api('/api/messages?' + query({ owner, conversation: id, ...(before ? { before } : {}), ...(after ? { after } : {}) }));
  if (!initial && !older) {
    const updates = [...pendingMessages];
    updates.forEach(message => pendingMessages.delete(message));
    let page = data;
    while (after && page.more && page.messages.length && id === state.active) {
      const last = page.messages.at(-1).id;
      page = await api('/api/messages?' + query({ owner, conversation:id, after:last }));
      data.messages.push(...page.messages);
    }
    const changed = await Promise.all(updates.filter(message => state.messages.some(m => m.id === message)).map(message =>
      api('/api/messages?' + query({ owner, conversation:id, id:message }))));
    data.messages.push(...changed.flatMap(page => page.messages));
  }
  if (!stickerCache.size && data.messages.some(m => m.kind === 'sticker')) await getStickers();
  await hydrate(data.messages);
  if (id !== state.active || owner !== state.user?.number) return;
  const wall = $('.chat-wall'), height = wall?.scrollHeight || 0, top = wall?.scrollTop || 0;
  const merged = new Map((initial ? [] : state.messages).map(m => [m.id, m]));
  data.messages.forEach(m => merged.set(m.id, m));
  state.messages = [...merged.values()].sort((a,b) => a.id - b.id);
  if (initial || older || !after) state.more = data.more;
  renderMessages(initial);
  if (older && wall) wall.scrollTop = top + wall.scrollHeight - height;
  const last = state.messages.at(-1);
  if (last && document.visibilityState === 'visible' && (!matchMedia('(max-width:760px)').matches || state.mobileOpen)) {
    const c = activeChat();
    if (c && last.id > c.last_read) {
      c.last_read = last.id;
      await api('/api/message-action','POST',{ action: 'read', owner, conversation: id, message: last.id });
    }
  }
}
async function openChat(id) {
  state.active = Number(id); state.messages = []; state.more = false; state.context = null; state.mobileOpen = true;
  closeDialog(); closeMenu(); renderList(); renderPane(); await loadMessages(true);
}
async function sendMessage(data) {
  if (!state.active) return;
  const conversation = state.active;
  await api('/api/messages','POST',{ ...data, conversation, sender: state.user.number });
  if (state.active === conversation) { await loadMessages(false); renderMessages(true); }
  await refresh();
}
async function contactPatch(data) {
  const c = activeChat(); if (!c) return;
  await api('/api/contact','PATCH',{ owner: state.user.number, peer: c.peer, ...data });
  closeDialog(); await refresh();
}
function addContact() {
  dialog('محادثة جديدة', `<form><label class="field">رقم وِصال<input name="peer" inputmode="numeric" dir="ltr" pattern="[0-9]{8}" maxlength="8" required placeholder="أدخل الرقم المكون من 8 أرقام"></label>
    <button type="submit" class="primary">${icon('search')} البحث عن الشخص</button><div id="contact-result"></div></form>
    <div class="dialog-actions"><button class="soft" data-action="scan-qr">${icon('camera')} مسح رمز QR</button></div>`);
  formHandler(async f => {
    const peer = String(f.get('peer'));
    if (peer === state.user.number) throw new Error('هذا رقمك الشخصي');
    const u = await api('/api/contact?' + query({ peer }));
    $('#contact-result').innerHTML = `<div class="profile-preview">${avatar(u, true)}<div><h3>${esc(u.name)}</h3><p class="muted tiny">${esc(u.number)}</p></div></div>
      <button type="button" class="primary" data-action="start-contact" data-peer="${esc(peer)}">إضافة وبدء المحادثة</button>`;
  });
}
function chatOptions() {
  const c = activeChat(); if (!c) return;
  dialog('خيارات المحادثة', `<div class="option-list">
    ${option('alias','edit','تغيير الاسم عندي')}
    ${option('pin','pin',c.pinned ? 'إلغاء التثبيت' : 'تثبيت المحادثة')}
    ${option('archive','archive',c.archived ? 'إلغاء الأرشفة' : 'أرشفة المحادثة')}
    ${option('mute','mute',c.muted ? 'إلغاء الكتم' : 'كتم الإشعارات')}
    ${option('peer-profile','user','الملف الشخصي')}
    </div>`);
}
function aliasDialog() {
  dialog('اسم خاص لهذا الشخص', `<form><label class="field">الاسم الذي يظهر لك فقط<input name="alias" maxlength="60" value="${esc(activeChat()?.alias || '')}" placeholder="${esc(activeChat()?.name || '')}"></label>
    <button type="submit" class="primary">حفظ الاسم</button></form>`);
  formHandler(async f => contactPatch({ alias: f.get('alias') }));
}
function pickFile(accept, callback, capture = '') {
  const input = document.createElement('input'); input.type = 'file'; input.accept = accept;
  if (capture) input.setAttribute('capture', capture);
  input.onchange = () => { if (input.files[0]) Promise.resolve(callback(input.files[0])).catch(e => toast(e.message)); };
  input.click();
}
async function shrinkImage(file) {
  if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas'); canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height); bitmap.close();
  const blob = await new Promise(resolve => canvas.toBlob(resolve,'image/webp',.84));
  if (!blob || blob.size >= file.size) return file;
  return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.webp', { type: 'image/webp' });
}
function attachments() {
  dialog('إضافة إلى المحادثة', `<div class="option-list">
    ${option('camera','camera','الكاميرا')}
    ${option('pick-image','image','الصور')}
    ${option('pick-video','video','الفيديوهات')}
    ${option('pick-file','file','الملفات')}
    ${option('add-link','link','رابط')}
    </div>`);
}
async function previewFile(original) {
  const file = await shrinkImage(original), url = URL.createObjectURL(file);
  const preview = file.type.startsWith('image/') ? `<img class="media-view" src="${url}" alt="">`
    : file.type.startsWith('video/') ? `<video class="media-view" src="${url}" controls></video>` : `<p>${icon('file')} ${esc(file.name)}</p>`;
  dialog('معاينة الوسائط', `<form>${preview}<label class="field">تعليق اختياري<input name="caption" placeholder="أضف تعليقاً"></label>
    <button type="submit" class="primary">${icon('send')} إرسال</button></form>`, true);
  currentDialogCleanup = () => URL.revokeObjectURL(url);
  formHandler(async f => {
    const media = await upload(file);
    await sendMessage({ kind: 'media', media: media.id, body: f.get('caption'), reply: state.context?.id });
    state.context = null; renderContext(); closeDialog();
  });
}
async function camera(scan = false) {
  if (!navigator.mediaDevices?.getUserMedia) { toast('الكاميرا غير متاحة في هذا المتصفح'); return; }
  if (scan && !('BarcodeDetector' in window)) { toast('مسح QR غير متاح في هذا المتصفح. استخدم رقم وِصال.'); return; }
  dialog(scan ? 'مسح رمز QR' : 'الكاميرا', `<div class="form-stack"><video id="camera-video" class="media-view" autoplay playsinline muted></video>
    ${scan ? '<p class="muted">وجّه الكاميرا نحو رمز وِصال.</p>' : '<button class="primary" data-action="capture">التقاط صورة</button>'}</div>`, true);
  const video = $('#camera-video'); let stream, stopped = false, timer;
  currentDialogCleanup = () => { stopped = true; clearInterval(timer); stream?.getTracks().forEach(t => t.stop()); };
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    if (stopped) { stream.getTracks().forEach(t => t.stop()); return; }
    video.srcObject = stream;
    if (scan) {
      const detector = new BarcodeDetector({ formats: ['qr_code'] });
      timer = setInterval(async () => {
        if (video.readyState < 2) return;
        try {
          const found = await detector.detect(video), number = found[0]?.rawValue;
          if (/^[0-9]{8}$/.test(number || '')) { closeDialog(); await findContact(number); }
        } catch {}
      }, 500);
    }
  } catch { closeDialog(); toast('تعذر فتح الكاميرا. تحقق من إذن المتصفح.'); }
}
async function capture() {
  const video = $('#camera-video'); if (!video?.videoWidth) return;
  const c = document.createElement('canvas'); c.width = video.videoWidth; c.height = video.videoHeight;
  c.getContext('2d').drawImage(video,0,0);
  const blob = await new Promise(resolve => c.toBlob(resolve,'image/jpeg',.88));
  closeDialog(); if (blob) await previewFile(new File([blob],'camera.jpg',{ type:'image/jpeg' }));
}
async function findContact(peer) {
  if (peer === state.user.number) { toast('هذا رقمك الشخصي'); return; }
  const u = await api('/api/contact?' + query({ peer }));
  dialog('ملف الشخص', `<div class="profile-preview">${avatar(u,true)}<div><h3>${esc(u.name)}</h3><p class="muted">${esc(u.number)}</p><p>${esc(u.bio)}</p></div></div>
    <button class="primary" data-action="start-contact" data-peer="${esc(peer)}">إضافة وبدء المحادثة</button>`);
}
function profileDialog() {
  const u = state.user;
  dialog('ملفي الشخصي', `<div class="form-stack">
    <div class="profile-preview">${avatar(u,true)}<button class="soft" data-action="change-avatar">${icon('image')} تغيير الصورة</button></div>
    <form><label class="field">الاسم<input name="name" required maxlength="60" value="${esc(u.name)}"></label>
    <label class="field">نبذة<textarea name="bio" maxlength="240" rows="2">${esc(u.bio)}</textarea></label>
    <button type="submit" class="primary">حفظ الملف</button></form>
    <label class="field">رقم وِصال<input readonly dir="ltr" value="${esc(u.number)}"></label>
    <div class="dialog-actions"><button class="soft" data-action="copy-number" data-number="${esc(u.number)}">${icon('copy')} نسخ الرقم</button>
    <button class="soft" data-action="share-profile">${icon('link')} نسخ الرابط</button></div>
    ${qrSVG(u.number)}</div>`);
  formHandler(async f => {
    state.user = await api('/api/profile','PATCH',{ number: u.number, name: f.get('name'), bio: f.get('bio') });
    closeDialog(); await refresh(); toast('تم حفظ الملف');
  });
}
async function cropAvatar(file) {
  const bitmap = await createImageBitmap(file);
  dialog('قص الصورة الشخصية', `<div class="form-stack"><div class="crop-area"><canvas width="512" height="512"></canvas></div>
    <label class="field">التكبير<input id="zoom" type="range" min="1" max="4" step=".01" value="1"></label>
    <p class="muted tiny">حرّك الصورة لتحديد الجزء الذي يظهر في ملفك.</p>
    <button class="primary" data-action="save-crop">حفظ الصورة</button></div>`);
  const canvas = $('.crop-area canvas'), ctx = canvas.getContext('2d'), zoom = $('#zoom');
  let z = 1, dx = 0, dy = 0, drag;
  function draw() {
    const scale = Math.max(512/bitmap.width,512/bitmap.height) * z;
    const w = bitmap.width * scale, h = bitmap.height * scale;
    dx = Math.max(-(w-512)/2,Math.min((w-512)/2,dx)); dy = Math.max(-(h-512)/2,Math.min((h-512)/2,dy));
    ctx.clearRect(0,0,512,512); ctx.drawImage(bitmap,(512-w)/2+dx,(512-h)/2+dy,w,h);
  }
  zoom.oninput = () => { z = Number(zoom.value); draw(); };
  canvas.onpointerdown = e => { drag = [e.clientX,e.clientY,dx,dy]; canvas.setPointerCapture(e.pointerId); };
  canvas.onpointermove = e => {
    if (!drag) return;
    const ratio = 512 / canvas.getBoundingClientRect().width;
    dx = drag[2] + (e.clientX-drag[0])*ratio; dy = drag[3] + (e.clientY-drag[1])*ratio; draw();
  };
  canvas.onpointerup = canvas.onpointercancel = () => drag = null;
  $('[data-action="save-crop"]', overlay).onclick = async () => {
    try {
      const blob = await new Promise(resolve => canvas.toBlob(resolve,'image/webp',.88));
      const m = await upload(new File([blob],'avatar.webp',{ type:'image/webp' }));
      state.user = await api('/api/profile','PATCH',{ number: state.user.number, avatar: m.id });
      closeDialog(); await refresh(); toast('تم تحديث الصورة');
    } catch (e) { toast(e.message); }
  };
  currentDialogCleanup = () => bitmap.close(); draw();
}
function settingsDialog() {
  const s = settings();
  const row = (key,label) => `<label class="settings-row"><span>${label}</span><input type="checkbox" name="${key}" ${s[key] ? 'checked' : ''}></label>`;
  dialog('إعدادات وِصال', `<div class="form-stack"><div class="option-list">
    ${option('profile','user','الملف الشخصي')}
    ${option('manage-stickers','grid','مكتبة الملصقات')}
    </div><form>${row('notifications','إشعارات داخل التطبيق')}${row('previews','عرض محتوى الإشعارات')}
    ${row('sounds','صوت الرسائل الجديدة')}${row('stickerSounds','صوت الملصقات الاختياري')}
    <button type="submit" class="primary">حفظ الإعدادات</button></form>
    <div class="option-list">${option('logout','logout','الخروج من الحساب المحلي')}
    ${option('delete-profile','trash','حذف الحساب المحلي')}</div></div>`);
  formHandler(async f => {
    const next = Object.fromEntries(['notifications','previews','sounds','stickerSounds'].map(k => [k,f.has(k)]));
    state.user = await api('/api/profile','PATCH',{ number: state.user.number, settings: next });
    closeDialog(); toast('تم حفظ الإعدادات');
  });
}
function notifications() {
  const rows = state.chats.filter(c => c.unread && !c.muted);
  dialog('الإشعارات', !settings().notifications ? '<p class="muted">الإشعارات داخل التطبيق متوقفة.</p>' :
    rows.length ? `<div class="option-list">${rows.map(c => `<button class="option" data-action="open-chat" data-id="${c.conversation}">
      ${avatar(c)}<span class="grow"><strong>${esc(chatName(c))}</strong><br><span class="muted tiny">${settings().previews ? esc(lastText(c.last)) : 'رسالة جديدة'}</span></span></button>`).join('')}</div>` :
      '<p class="muted">لا توجد إشعارات جديدة.</p>');
}
async function stickers(manage = false) {
  const data = await getStickers(), favorites = new Set(data.favorites);
  dialog(manage ? 'مكتبة الملصقات' : 'الملصقات', `<div class="form-stack">
    <label class="field">التصنيف<select id="sticker-category"><option value="all">الكل</option><option value="fav">المفضلة</option>
    ${[...new Set(data.stickers.map(s => s.category))].map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></label>
    <div class="stickers-grid"></div><button class="soft" data-action="add-sticker">${icon('plus')} إضافة ملصق</button></div>`, true);
  function tiles() {
    const category = $('#sticker-category').value;
    const list = data.stickers.filter(s => category === 'all' || (category === 'fav' ? favorites.has(s.id) : s.category === category));
    $('.stickers-grid').innerHTML = list.map(s => `<div class="sticker-tile">
      <button class="sticker-fav ${favorites.has(s.id) ? 'active' : ''}" data-action="favorite" data-id="${esc(s.id)}" aria-label="المفضلة">${icon('star')}</button>
      <button data-action="preview-sticker" data-id="${esc(s.id)}">${stickerVisual(s.id)}<div>${esc(s.name)}</div></button></div>`).join('') || '<p class="muted">لا توجد ملصقات هنا.</p>';
  }
  $('#sticker-category').onchange = tiles;
  $('.stickers-grid')._update = tiles;
  $('.stickers-grid')._favorites = favorites;
  tiles();
}
function previewSticker(id) {
  const s = stickerCache.get(id); if (!s) return;
  dialog('معاينة الملصق', `<div class="form-stack"><div style="text-align:center;padding:16px">${stickerVisual(id)}<p>${esc(s.name)}</p></div>
    ${settings().stickerSounds ? '<button class="soft" data-action="sticker-tone">تشغيل الصوت</button>' : ''}
    ${state.active ? `<button class="primary" data-action="send-sticker" data-id="${esc(id)}">إرسال الملصق</button>` : ''}</div>`);
}
function addSticker() {
  dialog('إضافة ملصق', `<form><label class="field">اسم الملصق<input name="name" required maxlength="40"></label>
    <label class="field">اسم الحزمة<input name="category" required maxlength="40" value="حزمتي"></label>
    <label class="field">صورة أو صورة متحركة<input type="file" name="file" accept="image/*" required></label>
    <button type="submit" class="primary">إضافة للمكتبة</button></form>`);
  formHandler(async f => {
    const file = f.get('file'); if (!file?.size) throw new Error('اختر صورة');
    const m = await upload(file);
    await api('/api/stickers','POST',{ name:f.get('name'), category:f.get('category'), media:m.id });
    await stickers(true);
  });
}
let menuMessage = null;
function closeMenu() { menuLayer.innerHTML = ''; menuMessage = null; }
function messageMenu(id, x, y) {
  const m = state.messages.find(a => a.id === Number(id)); if (!m || m.deleted) return;
  menuMessage = m;
  const own = m.sender === state.user.number;
  const items = [
    ['reply','reply','رد'], ['forward','forward','إعادة توجيه'], ['copy-message','copy','نسخ'],
    ['react','smile','تفاعل بإيموجي'], ...(own && m.kind === 'text' ? [['edit-message','edit','تعديل']] : []),
    ['hide-message','trash','حذف لدي'], ...(own ? [['delete-message','trash','حذف لدى الجميع']] : [])
  ];
  const left = Math.max(8, Math.min(x, innerWidth - 198)), top = Math.max(8, Math.min(y, innerHeight - items.length*39 - 20));
  menuLayer.innerHTML = `<div class="context-menu" style="left:${left}px;top:${top}px">${items.map(([a,i,t]) =>
    `<button data-action="msg-${a}">${icon(i)} ${t}</button>`).join('')}</div>`;
}
function editMessage(m) {
  dialog('تعديل الرسالة', `<form><label class="field">نص الرسالة<textarea name="body" required rows="4">${esc(m.body)}</textarea></label>
    <button type="submit" class="primary">حفظ التعديل</button></form>`);
  formHandler(async f => { await api('/api/message-action','POST',{ action:'edit', message:m.id, body:f.get('body') }); closeDialog(); await refresh(); });
}
function reactionDialog(m) {
  dialog('التفاعل مع الرسالة', `<div class="dialog-actions">${['👍','❤️','😂','😮','😢','🙏'].map(e =>
    `<button class="soft" data-action="send-reaction" data-emoji="${e}" data-id="${m.id}">${e}</button>`).join('')}</div>`);
}
function forwardDialog(m) {
  dialog('إعادة توجيه الرسالة', `<div class="option-list">${state.chats.length ? state.chats.map(c =>
    `<button class="option" data-action="forward-to" data-id="${c.conversation}" data-message="${m.id}">${avatar(c)} <span class="grow">${esc(chatName(c))}</span></button>`).join('') :
    '<p class="muted">لا توجد محادثات لإعادة التوجيه.</p>'}</div>`);
}
function linkDialog() {
  dialog('إضافة رابط', `<form><label class="field">الرابط<input name="url" type="url" required dir="ltr" placeholder="https://"></label>
    <button type="submit" class="primary">إرسال الرابط</button></form>`);
  formHandler(async f => {
    const url = new URL(f.get('url')); if (!['http:','https:'].includes(url.protocol)) throw new Error('أدخل رابط ويب صالحاً');
    await sendMessage({ kind:'text', body:url.href, reply:state.context?.id }); state.context = null; renderContext(); closeDialog();
  });
}
function viewMedia(id) {
  const m = mediaCache.get(id); if (!m) return;
  dialog(m.name, `<img class="media-view" src="/media/${esc(id)}" alt="${esc(m.name)}">`, true);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('تم النسخ'); }
  catch { dialog('نسخ', `<input readonly dir="ltr" value="${esc(text)}">`); $('input',overlay).select(); }
}
function logout() {
  state.stream?.close(); state.stream = null; state.user = null; state.chats = []; state.active = null; state.messages = [];
  localStorage.removeItem('wesal-profile'); closeDialog(); closeMenu(); welcome();
}
function deleteProfile() {
  dialog('حذف الحساب المحلي', `<div class="form-stack"><p>سيُحذف ملفك ومحادثاتك من قاعدة البيانات المحلية، بما فيها نسخ الطرف الآخر.</p>
    <button class="soft danger" data-action="confirm-delete-profile">حذف الحساب نهائياً</button></div>`);
}
async function handleAction(el, e) {
  const a = el.dataset.action, id = el.dataset.id;
  switch (a) {
    case 'create': return createProfile();
    case 'old': return oldProfile();
    case 'close-dialog': return closeDialog();
    case 'enter': return enter(el.dataset.number);
    case 'copy-number': return copy(el.dataset.number);
    case 'tab': state.tab = el.dataset.tab; return renderList();
    case 'add-contact': return addContact();
    case 'start-contact': {
      const result = await api('/api/contact','POST',{ owner:state.user.number, peer:el.dataset.peer });
      closeDialog(); state.tab = 'all'; await refresh(); return openChat(result.id);
    }
    case 'open-chat': return openChat(id);
    case 'back-list': state.mobileOpen = false; $('.workspace')?.classList.remove('chat-open'); return;
    case 'chat-options': return chatOptions();
    case 'alias': return aliasDialog();
    case 'pin': return contactPatch({ pinned:!activeChat().pinned });
    case 'archive': {
      const archived = !activeChat().archived; await contactPatch({ archived });
      state.active = null; state.mobileOpen = false; renderPane(); renderList(); return;
    }
    case 'mute': return contactPatch({ muted:!activeChat().muted });
    case 'peer-profile': return findContact(activeChat().peer);
    case 'profile': return profileDialog();
    case 'settings': return settingsDialog();
    case 'notifications': return notifications();
    case 'logout': return logout();
    case 'delete-profile': return deleteProfile();
    case 'confirm-delete-profile': await api('/api/profile','DELETE',{ number:state.user.number }); return logout();
    case 'change-avatar': return pickFile('image/*', cropAvatar);
    case 'share-profile': return copy(location.origin + '/?person=' + state.user.number);
    case 'attachments': return attachments();
    case 'pick-image': return pickFile('image/*', previewFile);
    case 'pick-video': return pickFile('video/*', previewFile);
    case 'pick-file': return pickFile('*/*', previewFile);
    case 'camera': return camera();
    case 'capture': return capture();
    case 'add-link': return linkDialog();
    case 'view-media': return viewMedia(el.dataset.media);
    case 'stickers': return stickers();
    case 'manage-stickers': return stickers(true);
    case 'add-sticker': return addSticker();
    case 'preview-sticker': return previewSticker(id);
    case 'sticker-tone': return playTone();
    case 'favorite': {
      const grid = $('.stickers-grid'), fav = grid._favorites;
      await api('/api/favorite','POST',{ owner:state.user.number, sticker:id });
      if (fav.has(id)) fav.delete(id); else fav.add(id); return grid._update();
    }
    case 'send-sticker':
      if (settings().stickerSounds) playTone();
      await sendMessage({ kind:'sticker', sticker:id, reply:state.context?.id });
      state.context = null; renderContext(); return closeDialog();
    case 'cancel-reply': state.context = null; return renderContext();
    case 'message-search': return messageSearch();
    case 'older': return loadMessages(false,true);
    case 'scan-qr': return camera(true);
    case 'msg-reply': { const m = menuMessage; closeMenu(); state.context = m; renderContext(); $('#compose')?.focus(); return; }
    case 'msg-copy-message': { const m = menuMessage; closeMenu(); return copy(m.body || ''); }
    case 'msg-edit-message': { const m = menuMessage; closeMenu(); return editMessage(m); }
    case 'msg-react': { const m = menuMessage; closeMenu(); return reactionDialog(m); }
    case 'msg-forward': { const m = menuMessage; closeMenu(); return forwardDialog(m); }
    case 'msg-hide-message': case 'msg-delete-message': {
      const m = menuMessage; closeMenu();
      await api('/api/message-action','POST',{ action:a === 'msg-hide-message' ? 'hide' : 'delete', owner:state.user.number, message:m.id });
      if (a === 'msg-hide-message') state.messages = state.messages.filter(x => x.id !== m.id);
      return refresh();
    }
    case 'send-reaction':
      await api('/api/message-action','POST',{ action:'react', owner:state.user.number, message:Number(id), emoji:el.dataset.emoji });
      closeDialog(); return refresh();
    case 'forward-to': {
      const m = state.messages.find(x => x.id === Number(el.dataset.message));
      if (!m) return;
      await api('/api/messages','POST',{ conversation:Number(id), sender:state.user.number, kind:m.kind, body:m.body, media:m.media, sticker:m.sticker, forwarded:true });
      closeDialog(); toast('تمت إعادة التوجيه'); return refresh();
    }
  }
}
function messageSearch() {
  dialog('البحث في الرسائل', `<form><label class="field">كلمة البحث<input name="search" required placeholder="ابحث في هذه المحادثة"></label>
    <button type="submit" class="primary">بحث</button><div id="search-results"></div></form>`);
  formHandler(async f => {
    const data = await api('/api/messages?' + query({ owner:state.user.number, conversation:state.active, search:f.get('search') }));
    $('#search-results').innerHTML = data.messages.length ? `<div class="option-list">${data.messages.map(m =>
      `<div class="option"><span class="grow">${esc(m.body)}<br><span class="muted tiny">${time(m.created)}</span></span></div>`).join('')}</div>` :
      '<p class="muted">لا توجد نتائج.</p>';
  });
}
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-action]');
  if (!el) {
    if (e.target === overlay) closeDialog();
    if (e.target === menuLayer) closeMenu();
    return;
  }
  e.preventDefault();
  try { await handleAction(el, e); } catch (err) { toast(err.message || 'تعذر إكمال العملية'); }
});
document.addEventListener('contextmenu', e => {
  const b = e.target.closest('[data-message]');
  if (b && !e.target.closest('a,video')) { e.preventDefault(); messageMenu(b.dataset.message,e.clientX,e.clientY); }
});
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.bubble[data-message]');
  if (!b || e.pointerType === 'mouse' || e.target.closest('a,video')) return;
  longStart = [e.clientX,e.clientY];
  longTimer = setTimeout(() => { messageMenu(b.dataset.message,e.clientX,e.clientY); longTimer = null; }, 550);
});
document.addEventListener('pointermove', e => {
  if (longTimer && longStart && Math.hypot(e.clientX-longStart[0],e.clientY-longStart[1]) > 12) { clearTimeout(longTimer); longTimer = null; }
});
for (const name of ['pointerup','pointercancel']) document.addEventListener(name, () => { clearTimeout(longTimer); longTimer = null; });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (menuLayer.innerHTML) closeMenu(); else closeDialog(); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && state.user) { e.preventDefault(); $('#chat-search')?.focus(); }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && state.user) refresh().catch(() => {}); });
async function init() {
  const saved = localStorage.getItem('wesal-profile');
  if (saved) {
    try { await enter(saved); } catch { localStorage.removeItem('wesal-profile'); welcome(); }
  } else welcome();
}
init().catch(e => { welcome(); toast(e.message); });
