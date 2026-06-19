/* Momento — static demo (no backend) */
'use strict';

/* ── Fake data ─────────────────────────────────────────────────────────── */
const SERVICES = [
  { id:1, name:'Портретная съёмка',    price:3000, duration:60,  icon:'camera',   description:'Индивидуальная портретная съёмка в студии с профессиональным светом.' },
  { id:2, name:'Семейная фотосессия',  price:5000, duration:90,  icon:'users',    description:'Тёплые семейные кадры, которые останутся в памяти навсегда.' },
  { id:3, name:'Свадебная съёмка',     price:15000,duration:480, icon:'heart',    description:'Полный день свадьбы: от сборов до банкета. Репортаж + постановочные кадры.' },
  { id:4, name:'Предметная съёмка',    price:4000, duration:60,  icon:'box',      description:'Профессиональная съёмка товаров для маркетплейсов и каталогов.' },
  { id:5, name:'Детская фотосессия',   price:4500, duration:60,  icon:'star',     description:'Игровая съёмка с реквизитом, дети в своей стихии!' },
  { id:6, name:'Love story',           price:6000, duration:90,  icon:'sparkles', description:'Романтическая пара-сессия в студии или на выезде.' },
];

const TEAM = [
  { id:1, name:'Алексей Воронов', role:'Главный фотограф', type:'photographer', color:'#b35a36' },
  { id:2, name:'Мария Светлова',  role:'Менеджер студии',  type:'manager',      color:'#97431f' },
  { id:3, name:'Дмитрий Кузнецов',role:'Ретушёр',          type:'retoucher',    color:'#c4813f' },
  { id:4, name:'Анна Белова',     role:'Фотограф',          type:'photographer', color:'#d4956e' },
  { id:5, name:'Сергей Тихонов', role:'Стилист',            type:'stylist',      color:'#e8b99a' },
];

const GALLERY = [
  { url:'https://picsum.photos/seed/mom1/800/600',  caption:'Портретная съёмка',   cls:'' },
  { url:'https://picsum.photos/seed/mom2/600/800',  caption:'Семейная фотосессия', cls:'tall' },
  { url:'https://picsum.photos/seed/mom3/800/600',  caption:'Свадьба',             cls:'' },
  { url:'https://picsum.photos/seed/mom4/1200/600', caption:'Предметная съёмка',   cls:'wide' },
  { url:'https://picsum.photos/seed/mom5/600/800',  caption:'Детская сессия',      cls:'tall' },
  { url:'https://picsum.photos/seed/mom6/800/600',  caption:'Love story',          cls:'' },
  { url:'https://picsum.photos/seed/mom7/800/600',  caption:'Репортаж',            cls:'' },
  { url:'https://picsum.photos/seed/mom8/1200/600', caption:'Корпоративная съёмка',cls:'wide' },
];

const REVIEWS = [
  { author:'Ирина К.',  service:'Семейная фотосессия', rating:5, text:'Потрясающая команда! Дети расслабились уже через 10 минут, а снимки превзошли все ожидания. Отдельное спасибо Алексею за терпение и профессионализм.' },
  { author:'Дмитрий А.',service:'Свадебная съёмка',    rating:5, text:'Заказывали свадебную съёмку. Ребята отработали на 200% — были рядом с самого утра до позднего вечера. Фотографии просто шедевры, каждый кадр как картина.' },
  { author:'Елена М.',  service:'Портретная съёмка',   rating:5, text:'Пришла первый раз в жизни на фотосессию и очень боялась. Мария так мягко направляла, что к концу я уже позировала как модель! Результат восхитил.' },
  { author:'Павел С.',  service:'Предметная съёмка',   rating:4, text:'Снимали товары для нашего интернет-магазина. Сделали всё быстро и качественно, цены адекватные. Будем обращаться снова.' },
  { author:'Светлана Р.',service:'Love story',          rating:5, text:'Романтическая съёмка с мужем получилась невероятной. Атмосфера в студии очень уютная, подобрали реквизит и локации под наш образ. Рекомендую!' },
];

/* ── Helpers ───────────────────────────────────────────────────────────── */
function toast(msg, type = 'success') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(() => { el.style.animation = 'toast-out 0.35s forwards'; setTimeout(() => el.remove(), 350); }, 3000);
}

function svgIcon(name) {
  const icons = {
    camera:    '<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>',
    users:     '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>',
    heart:     '<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>',
    box:       '<path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    star:      '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    sparkles:  '<path d="M12 3v1m0 16v1M4.22 4.22l.7.7m12.73 12.73l.7.7M3 12h1m16 0h1M4.22 19.78l.7-.7m12.73-12.73l.7-.7"/><circle cx="12" cy="12" r="3"/>',
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${icons[name] || ''}</svg>`;
}

function fmtDuration(min) {
  if (min < 60) return min + ' мин';
  const h = Math.floor(min / 60), m = min % 60;
  return h + ' ч' + (m ? ' ' + m + ' мин' : '');
}

/* ── Header scroll ─────────────────────────────────────────────────────── */
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Burger ────────────────────────────────────────────────────────────── */
document.getElementById('burger').addEventListener('click', function() {
  const nav = document.getElementById('mobile-nav');
  const open = nav.classList.toggle('hidden');
  this.innerHTML = open ? '&#9776;' : '&#10005;';
});
document.querySelectorAll('#mobile-nav a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('mobile-nav').classList.add('hidden');
    document.getElementById('burger').innerHTML = '&#9776;';
  });
});

/* ── Booking modal ─────────────────────────────────────────────────────── */
function openBooking() {
  document.getElementById('booking-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeBooking() {
  document.getElementById('booking-modal').classList.add('hidden');
  document.body.style.overflow = '';
}
document.getElementById('hero-cta').addEventListener('click', openBooking);
document.getElementById('about-cta').addEventListener('click', openBooking);
document.getElementById('fab').addEventListener('click', openBooking);
document.getElementById('booking-modal-close').addEventListener('click', closeBooking);
document.getElementById('booking-modal').addEventListener('click', e => { if (e.target === e.currentTarget) closeBooking(); });

document.getElementById('booking-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const msg = document.getElementById('booking-msg');
  msg.className = 'form-msg success';
  msg.textContent = 'Заявка отправлена! Мы свяжемся с вами в ближайшее время.';
  this.reset();
  setTimeout(closeBooking, 1800);
  toast('Заявка успешно отправлена!');
});

/* ── Reveal on scroll ──────────────────────────────────────────────────── */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealIO.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => {
  el.style.transform = 'translateY(32px)';
  revealIO.observe(el);
});

/* ── Animated counters ─────────────────────────────────────────────────── */
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let start = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      el.textContent = start + suffix;
      if (start >= target) clearInterval(timer);
    }, 25);
    counterIO.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => counterIO.observe(el));

/* ── Services ──────────────────────────────────────────────────────────── */
const servicesEl = document.getElementById('services-list');
SERVICES.forEach(s => {
  const card = document.createElement('div');
  card.className = 'service-card';
  card.innerHTML = `
    <div class="service-body">
      <div class="service-icon">${svgIcon(s.icon)}</div>
      <h3>${s.name}</h3>
      <div class="service-price">${s.price.toLocaleString('ru')} ₽</div>
      <div class="service-duration">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        ${fmtDuration(s.duration)}
      </div>
      <p style="font-size:.88rem;color:#6e5f57;flex:1;">${s.description}</p>
      <div class="service-actions">
        <button class="btn btn--sm" onclick="openBooking()">Записаться</button>
      </div>
    </div>`;
  servicesEl.appendChild(card);
});

/* ── Team carousel ─────────────────────────────────────────────────────── */
const carouselEl = document.getElementById('team-carousel');
let centerIdx = 0;

function buildCarousel() {
  carouselEl.innerHTML = '';
  const total = TEAM.length;
  TEAM.forEach((member, i) => {
    const offset = i - centerIdx;
    const absOff = Math.min(Math.abs(offset), 2);
    const scale  = offset === 0 ? 1 : 1 - absOff * 0.12;
    const tx     = offset * 260;
    const tz     = -absOff * 120;
    const opacity= offset === 0 ? 1 : Math.max(0.35, 1 - absOff * 0.3);

    const card = document.createElement('div');
    card.className = 'carousel-card' + (offset === 0 ? ' is-center' : '');
    card.style.cssText = `transform:translate(calc(-50% + ${tx}px),-50%) scale(${scale}) translateZ(${tz}px);opacity:${opacity};z-index:${10-absOff}`;

    const initials = member.name.split(' ').map(w=>w[0]).join('');
    card.innerHTML = `
      <div style="width:100%;height:460px;display:flex;align-items:flex-end;justify-content:center;position:relative;">
        <div style="width:200px;height:200px;border-radius:50%;background:${member.color};display:flex;align-items:center;justify-content:center;font-size:3rem;color:white;font-family:'Poppins',sans-serif;font-weight:700;margin-bottom:40px;box-shadow:0 20px 60px rgba(0,0,0,0.15);">${initials}</div>
      </div>
      <div class="carousel-caption">
        <div class="carousel-name">${member.name}</div>
        <span class="carousel-role${member.type==='manager'?' carousel-role--director':''}">${member.role}</span>
      </div>`;

    if (offset !== 0) card.style.cursor = 'pointer';
    card.addEventListener('click', () => { if (offset !== 0) { centerIdx = i; buildCarousel(); } });
    carouselEl.appendChild(card);
  });
}
buildCarousel();

document.getElementById('team-prev').addEventListener('click', () => { centerIdx = (centerIdx - 1 + TEAM.length) % TEAM.length; buildCarousel(); });
document.getElementById('team-next').addEventListener('click', () => { centerIdx = (centerIdx + 1) % TEAM.length; buildCarousel(); });

/* ── Gallery ───────────────────────────────────────────────────────────── */
const galleryEl = document.getElementById('gallery-grid');
let lbIndex = 0;

GALLERY.forEach((item, i) => {
  const cell = document.createElement('div');
  cell.className = 'gallery-cell' + (item.cls ? ' ' + item.cls : '');
  cell.innerHTML = `<img src="${item.url}" alt="${item.caption}" loading="lazy">`;
  cell.addEventListener('click', () => openLightbox(i));
  galleryEl.appendChild(cell);
});

function openLightbox(idx) {
  lbIndex = idx;
  const lb = document.getElementById('lightbox');
  lb.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  updateLightbox();
}
function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.body.style.overflow = '';
}
function updateLightbox() {
  const item = GALLERY[lbIndex];
  document.getElementById('lb-img').src = item.url;
  document.getElementById('lb-caption').textContent = item.caption;
  document.getElementById('lb-counter').textContent = (lbIndex + 1) + ' / ' + GALLERY.length;
}
document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => { lbIndex = (lbIndex - 1 + GALLERY.length) % GALLERY.length; updateLightbox(); });
document.getElementById('lb-next').addEventListener('click', () => { lbIndex = (lbIndex + 1) % GALLERY.length; updateLightbox(); });
document.getElementById('lightbox').addEventListener('click', e => { if (e.target === e.currentTarget) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (document.getElementById('lightbox').classList.contains('hidden')) return;
  if (e.key === 'ArrowRight') { lbIndex = (lbIndex+1) % GALLERY.length; updateLightbox(); }
  if (e.key === 'ArrowLeft')  { lbIndex = (lbIndex-1+GALLERY.length)%GALLERY.length; updateLightbox(); }
  if (e.key === 'Escape') closeLightbox();
});

/* ── Reviews slider ────────────────────────────────────────────────────── */
const track = document.getElementById('slider-track');
const dotsEl = document.getElementById('slider-dots');
let sliderIdx = 0;

REVIEWS.forEach(r => {
  const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
  const card = document.createElement('div');
  card.className = 'review-card';
  card.innerHTML = `
    <div class="review-stars">${stars}</div>
    <div class="review-text">"${r.text}"</div>
    <div class="review-author">${r.author}</div>
    <div class="review-service">${r.service}</div>`;
  track.appendChild(card);
});

REVIEWS.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goSlide(i));
  dotsEl.appendChild(dot);
});

function goSlide(idx) {
  sliderIdx = (idx + REVIEWS.length) % REVIEWS.length;
  track.style.transform = `translateX(-${sliderIdx * 100}%)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === sliderIdx));
}

document.getElementById('slider-prev').addEventListener('click', () => goSlide(sliderIdx - 1));
document.getElementById('slider-next').addEventListener('click', () => goSlide(sliderIdx + 1));
setInterval(() => goSlide(sliderIdx + 1), 5000);

/* ── Feedback form ─────────────────────────────────────────────────────── */
document.getElementById('feedback-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const msg = document.getElementById('feedback-msg');
  msg.className = 'form-msg form-msg--light success';
  msg.textContent = 'Сообщение отправлено! Ответим в течение часа.';
  this.reset();
  toast('Сообщение отправлено!');
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('contact-msg').className = 'form-msg success';
  document.getElementById('contact-msg').textContent = 'Отправлено!';
  this.reset();
});

/* ── Footer year ───────────────────────────────────────────────────────── */
document.getElementById('year').textContent = new Date().getFullYear();

/* ── FAB visibility ────────────────────────────────────────────────────── */
window.addEventListener('scroll', () => {
  document.getElementById('fab').style.opacity = window.scrollY > 400 ? '1' : '0';
  document.getElementById('fab').style.pointerEvents = window.scrollY > 400 ? 'auto' : 'none';
}, { passive: true });
document.getElementById('fab').style.opacity = '0';
