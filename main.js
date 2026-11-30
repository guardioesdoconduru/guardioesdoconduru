// Idioma da página (pt-BR na raiz, en em /en/)
const LANG = document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'pt';

// WhatsApp oficial (temporário): trocar aqui quando o cliente confirmar o número +55.
const WHATSAPP = '33780867529';
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(a.dataset.wa);
  a.target = '_blank';
  a.rel = 'noopener';
});

// ---------- Header ----------
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 50);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Menu mobile ----------
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
function setMenu(open) {
  menuToggle.classList.toggle('active', open);
  mobileMenu.classList.toggle('active', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
}
menuToggle.addEventListener('click', () => setMenu(!menuToggle.classList.contains('active')));
document.querySelectorAll('.mobile-nav-link').forEach((l) => l.addEventListener('click', () => setMenu(false)));

// ---------- Revelar ao rolar ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ---------- Galeria ----------
// Fotos reais do criatório (sem crianças, sem capturas de tela de terceiros).
const galleryData = [
  { file: 'arquivo-guardiao', pt: 'Guardião do território', en: 'Guardian of the territory' },
  { file: 'arquivo-tigrado-piso', pt: 'Presença nobre', en: 'Noble presence', vogue: true },
  { file: 'arquivo-baio-retrato', pt: 'Expressão', en: 'Expression' },
  { file: 'arquivo-janela', pt: 'Paixão pela raça', en: 'Passion for the breed' },
  { file: 'arquivo-galinha', pt: 'Convivência', en: 'Living together' },
  { file: 'arquivo-dupla', pt: 'Presença', en: 'Presence' },
  { file: 'arquivo-praia', pt: 'Itaparica', en: 'Itaparica' },
  { file: 'eitan-deitado', pt: 'Eitan', en: 'Eitan' },
  { file: 'arquivo-passeio', pt: 'Raça brasileira', en: 'A Brazilian breed' },
  { file: 'arquivo-mar', pt: 'No mar de Itaparica', en: 'In the sea at Itaparica' },
  { file: 'arquivo-tigrado-deck', pt: 'No deck', en: 'On the deck' },
  { file: 'dois-tigrados', pt: 'Companheiros', en: 'Companions' },
  { file: 'arquivo-baio-deitado', pt: 'No esplendor da Bahia', en: 'In the splendour of Bahia' },
  { file: 'tigrado-grama', pt: 'Descanso', en: 'Resting' },
  { file: 'arquivo-filhote', pt: 'Jovem em formação', en: 'Young dog in the making' },
  { file: 'baio-gramado', pt: 'No gramado', en: 'On the lawn' },
  { file: 'arquivo-guia', pt: 'Mata Atlântica', en: 'Atlantic Forest' },
].map((g) => ({ ...g, cap: g[LANG] }));
// caminho base das imagens (raiz ou /en/)
const BASE = document.querySelector('link[rel="stylesheet"][href$="style.css"]').getAttribute('href').replace('style.css', '');
const thumbUrl = (i) => BASE + 'img/' + galleryData[i].file + '-700.webp';
const fullUrl = (i) => BASE + 'img/' + galleryData[i].file + '-1400.webp';

const carousel = document.getElementById('carouselGaleria');
const galleryTrack = document.getElementById('carouselTrack');
const progress = document.getElementById('carouselProgress');
const N = 4;                 // clones de cada lado (loop infinito)
const M = galleryData.length;
let isDown = false, isDragging = false, startX = 0, startDragX = 0, scrollStart = 0;

function createSlide(item, index) {
  const slide = document.createElement('figure');
  slide.className = 'carousel-slide';
  const img = document.createElement('img');
  img.src = thumbUrl(index);
  img.alt = item.cap;
  img.width = 420; img.height = 525;
  img.loading = 'lazy'; img.decoding = 'async';
  img.draggable = false;
  const cap = document.createElement('figcaption');
  cap.className = 'carousel-caption';
  cap.textContent = item.cap;
  slide.append(img, cap);
  if (item.vogue) {
    slide.classList.add('vogue-card');
    const t = document.createElement('div'); t.className = 'vogue-title'; t.textContent = 'CONDURU';
    const s = document.createElement('div'); s.className = 'vogue-sub'; s.textContent = 'FILA BRASILEIRO';
    slide.append(t, s);
  }
  slide.addEventListener('click', (e) => {
    if (isDragging) { e.preventDefault(); return; }
    openLightbox(index);
  });
  return slide;
}

galleryTrack.replaceChildren();
for (let i = M - N; i < M; i++) { const c = createSlide(galleryData[i], i); c.classList.add('clone'); c.setAttribute('aria-hidden', 'true'); galleryTrack.appendChild(c); }
galleryData.forEach((item, i) => galleryTrack.appendChild(createSlide(item, i)));
for (let i = 0; i < N; i++) { const c = createSlide(galleryData[i], i); c.classList.add('clone'); c.setAttribute('aria-hidden', 'true'); galleryTrack.appendChild(c); }

let currentActiveIndex = N;
function stepSize() {
  const s = galleryTrack.children[0];
  return s.offsetWidth + (parseFloat(getComputedStyle(galleryTrack).gap) || 0);
}
function scrollToSlide(index, behavior = 'smooth') {
  const slide = galleryTrack.children[index];
  if (!slide) return;
  carousel.style.scrollBehavior = behavior;
  carousel.scrollLeft = index * stepSize() - (carousel.clientWidth - slide.offsetWidth) / 2;
  currentActiveIndex = index;
}
// índice (fracionário) do slide que está no centro do carrossel
function centerIndex() {
  const s = galleryTrack.children[0];
  return (carousel.scrollLeft + (carousel.clientWidth - s.offsetWidth) / 2) / stepSize();
}
let pendingTarget = null, animUntil = 0;
function moveCarousel(d) {
  // toques rápidos se acumulam: durante a animação, parte do destino anterior
  let cur = performance.now() < animUntil && pendingTarget !== null ? pendingTarget : Math.round(centerIndex());
  animUntil = performance.now() + 450;
  // mantém o destino entre os slides reais: se for sair, salta sem animação para a cópia equivalente
  if (cur + d >= M + N) { cur -= M; scrollToSlide(cur, 'auto'); }
  else if (cur + d < N) { cur += M; scrollToSlide(cur, 'auto'); }
  const next = cur + d;
  pendingTarget = next;
  requestAnimationFrame(() => scrollToSlide(next, 'smooth'));
}

// Autoplay
let autoplayInterval;
function startAutoplay() {
  stopAutoplay();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  autoplayInterval = setInterval(() => moveCarousel(1), 4500);
}
function stopAutoplay() { clearInterval(autoplayInterval); }

// Arrastar com o mouse
carousel.addEventListener('mousedown', (e) => {
  isDown = true; isDragging = false; stopAutoplay();
  carousel.style.scrollSnapType = 'none';
  startDragX = e.pageX; carousel.classList.add('dragging');
  startX = e.pageX - carousel.offsetLeft; scrollStart = carousel.scrollLeft;
});
const endMouse = () => {
  if (!isDown) return;
  isDown = false; carousel.classList.remove('dragging');
  carousel.style.scrollSnapType = 'x mandatory';
  scrollToSlide(currentActiveIndex, 'smooth');
  setTimeout(() => { isDragging = false; }, 0);
};
carousel.addEventListener('mouseleave', () => { endMouse(); startAutoplay(); });
carousel.addEventListener('mouseup', endMouse);
carousel.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  if (Math.abs(e.pageX - startDragX) > 5) isDragging = true;
  carousel.scrollLeft = scrollStart - (e.pageX - carousel.offsetLeft - startX) * 1.6;
});
carousel.addEventListener('mouseenter', stopAutoplay);
carousel.addEventListener('touchstart', () => { stopAutoplay(); carousel.style.scrollSnapType = 'none'; }, { passive: true });
carousel.addEventListener('touchend', () => {
  carousel.style.scrollSnapType = 'x mandatory';
  scrollToSlide(currentActiveIndex, 'smooth');
  startAutoplay();
}, { passive: true });

// Teclado e botões no carrossel
carousel.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { e.preventDefault(); stopAutoplay(); moveCarousel(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); stopAutoplay(); moveCarousel(-1); }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox((currentActiveIndex - N + M) % M); }
});
carousel.addEventListener('focus', stopAutoplay);
carousel.addEventListener('blur', startAutoplay);
document.getElementById('carPrev').addEventListener('click', () => { stopAutoplay(); moveCarousel(-1); });
document.getElementById('carNext').addEventListener('click', () => { stopAutoplay(); moveCarousel(1); });

// Slide ativo, barra de progresso e loop
function updateActiveSlide() {
  const slides = galleryTrack.children;
  const r = carousel.getBoundingClientRect();
  const center = r.left + r.width / 2;
  let best = N, min = Infinity;
  for (let i = 0; i < slides.length; i++) {
    const b = slides[i].getBoundingClientRect();
    const d = Math.abs(b.left + b.width / 2 - center);
    if (d < min) { min = d; best = i; }
  }
  for (let i = 0; i < slides.length; i++) slides[i].classList.toggle('active', i === best);
  currentActiveIndex = best;
  const real = (best - N + M) % M;
  progress.style.width = `${(real / (M - 1)) * 100}%`;
}
let isJumping = false;
carousel.addEventListener('scroll', () => {
  updateActiveSlide();
  // arraste livre (mouse/toque) chegando perto das pontas: volta para a cópia equivalente
  if (isJumping || isDown) return;
  const c = centerIndex();
  if (c > M + 2 * N - 1.5 || c < 0.5) {
    isJumping = true;
    carousel.style.scrollBehavior = 'auto';
    carousel.scrollLeft += (c < 0.5 ? M : -M) * stepSize();
    isJumping = false;
  }
}, { passive: true });
window.addEventListener('resize', () => scrollToSlide(currentActiveIndex, 'auto'));
window.addEventListener('load', () => { scrollToSlide(N, 'auto'); updateActiveSlide(); });
setTimeout(() => { scrollToSlide(N, 'auto'); updateActiveSlide(); }, 150);
startAutoplay();

// ---------- Galeria ampliada ----------
// Teclado: ← → Home End Esc · Clique na foto: próxima · Toque: deslizar para os lados; para baixo fecha.
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
const lbCounter = document.getElementById('lightboxCounter');
const lbThumbs = document.getElementById('lightboxThumbs');
const lbFigure = document.querySelector('.lightbox-figure');
let lbIndex = 0, lastFocus = null;

galleryData.forEach((item, i) => {
  const t = document.createElement('img');
  t.src = thumbUrl(i); t.alt = item.cap; t.className = 'lightbox-thumb'; t.loading = 'lazy';
  t.addEventListener('click', (e) => { e.stopPropagation(); select(i); });
  lbThumbs.appendChild(t);
});
const pad = (n) => String(n).padStart(2, '0');
const preload = (i) => { const im = new Image(); im.src = fullUrl((i + M) % M); };

function select(i) {
  lbIndex = (i + M) % M;
  lbFigure.classList.toggle('vogue-lightbox', !!galleryData[lbIndex].vogue);
  lbImg.classList.remove('active');
  setTimeout(() => {
    lbImg.src = fullUrl(lbIndex);
    lbImg.alt = galleryData[lbIndex].cap;
    lbCap.textContent = galleryData[lbIndex].cap;
    lbCounter.textContent = `${pad(lbIndex + 1)} / ${pad(M)}`;
    lbThumbs.querySelectorAll('.lightbox-thumb').forEach((t, k) => t.classList.toggle('active', k === lbIndex));
    const at = lbThumbs.children[lbIndex];
    if (at) at.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    lbImg.classList.add('active');
  }, 120);
  preload(lbIndex + 1); preload(lbIndex - 1);
}
function openLightbox(i) {
  lastFocus = document.activeElement;
  stopAutoplay();
  select(i);
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.documentElement.classList.add('lb-lock');
  document.getElementById('lbClose').focus({ preventScroll: true });
}
function closeLightbox() {
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  document.documentElement.classList.remove('lb-lock');
  lbFigure.style.transform = ''; lbFigure.style.opacity = '';
  if (lastFocus) lastFocus.focus({ preventScroll: true });
  startAutoplay();
}
const lbStep = (d) => select(lbIndex + d);

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', (e) => { e.stopPropagation(); lbStep(-1); });
document.getElementById('lbNext').addEventListener('click', (e) => { e.stopPropagation(); lbStep(1); });
lbFigure.addEventListener('click', (e) => { e.stopPropagation(); if (!swiped) lbStep(1); });
lb.addEventListener('click', (e) => {
  if (e.target === lb || e.target.classList.contains('lightbox-content-wrapper')) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('active')) setMenu(false);
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  else if (e.key === 'ArrowRight') { e.preventDefault(); lbStep(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); lbStep(-1); }
  else if (e.key === 'Home') { e.preventDefault(); select(0); }
  else if (e.key === 'End') { e.preventDefault(); select(M - 1); }
  else if (e.key === 'Tab') {
    const f = [...lb.querySelectorAll('button')].filter((b) => b.offsetParent !== null);
    const k = f.indexOf(document.activeElement);
    e.preventDefault();
    f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});

// Gestos no toque
let tx = 0, ty = 0, swiped = false;
lb.addEventListener('touchstart', (e) => {
  tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY; swiped = false;
  lbFigure.style.transition = 'none';
}, { passive: true });
lb.addEventListener('touchmove', (e) => {
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > Math.abs(dy)) lbFigure.style.transform = `translateX(${dx}px)`;
  else if (dy > 0) { lbFigure.style.transform = `translateY(${dy}px)`; lbFigure.style.opacity = String(Math.max(0.3, 1 - dy / 400)); }
}, { passive: true });
lb.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  lbFigure.style.transition = ''; lbFigure.style.transform = ''; lbFigure.style.opacity = '';
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { swiped = true; lbStep(dx > 0 ? -1 : 1); }
  else if (dy > 110 && dy > Math.abs(dx)) { swiped = true; closeLightbox(); }
  setTimeout(() => { swiped = false; }, 350);
}, { passive: true });


// ---------- Seção ativa no menu ----------
const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')].filter((a) => a.getAttribute('href').length > 1);
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach((a) => { const sec = document.querySelector(a.getAttribute('href')); if (sec) spy.observe(sec); });
const homeSec = document.getElementById('home');
if (homeSec) new IntersectionObserver(([e]) => { if (e.isIntersecting) navLinks.forEach((a) => a.classList.remove('is-active')); }, { rootMargin: '-45% 0px -50% 0px' }).observe(homeSec);

// ---------- Busca no site ----------
const T = {
  pt: { hint: 'Digite pelo menos 2 letras.', none: 'Nenhum resultado. Tente outra palavra.', count: (n) => (n === 1 ? '1 resultado' : n + ' resultados') },
  en: { hint: 'Type at least 2 letters.', none: 'No results. Try another word.', count: (n) => (n === 1 ? '1 result' : n + ' results') },
}[LANG];
const sOverlay = document.getElementById('searchOverlay');
const sInput = document.getElementById('searchInput');
const sResults = document.getElementById('searchResults');
const sHint = document.getElementById('searchHint');
// normaliza letra a letra (mantém o comprimento: os índices batem com o texto original)
const fold = (str) => [...str].map((c) => c.normalize('NFD')[0].toLowerCase()).join('');
const clean = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

function buildIndex() {
  const out = [];
  const sectionName = (el) => {
    const sec = el.closest('section');
    return clean(sec && sec.querySelector('.eyebrow')) || clean(sec && sec.querySelector('h2'));
  };
  const add = (el, title, text, opts = {}) => {
    if (!el || !(title || text)) return;
    out.push({ el, title, text, section: opts.section || sectionName(el), open: opts.open || null, fTitle: fold(title), fText: fold(text) });
  };
  document.querySelectorAll('.rhythm-item').forEach((el) => add(el, clean(el.querySelector('h3')), clean(el.querySelector('p'))));
  document.querySelectorAll('details.faq-item').forEach((el) => add(el, clean(el.querySelector('summary')), [...el.querySelectorAll('.faq-answer p, .faq-answer li')].map(clean).join(' '), { open: el }));
  document.querySelectorAll('.dog').forEach((el) => add(el, clean(el.querySelector('.dog-name')), clean(el.querySelector('.dog-meta'))));
  ['#historia .text', '#cuidados .text', '#raca .head', '#raca .practice', '#plantel .head', '#dicas .head', '#galeria .head', '#contato .wrap', '.quote-section .wrap'].forEach((s) => {
    const el = document.querySelector(s);
    if (!el) return;
    const paras = [...el.querySelectorAll('p:not(.eyebrow)')].map(clean).join(' ');
    add(el, clean(el.querySelector('h2, h3, blockquote')), paras);
  });
  return out;
}
let INDEX = null, sel = -1, current = [];

// devolve nós de texto + <mark> (sem HTML bruto)
function highlight(text, words) {
  const f = fold(text);
  const marks = new Array(f.length).fill(false);
  words.forEach((w) => { let i = f.indexOf(w); while (i !== -1) { for (let k = i; k < i + w.length; k++) marks[k] = true; i = f.indexOf(w, i + w.length); } });
  const frag = document.createDocumentFragment();
  const chars = [...text];
  let buf = '', on = false;
  const flush = () => {
    if (!buf) return;
    if (on) { const m = document.createElement('mark'); m.textContent = buf; frag.appendChild(m); } else frag.appendChild(document.createTextNode(buf));
    buf = '';
  };
  chars.forEach((c, i) => { if (marks[i] !== on) { flush(); on = marks[i]; } buf += c; });
  flush();
  return frag;
}
function snippet(text, words) {
  const f = fold(text);
  const first = Math.min(...words.map((w) => { const i = f.indexOf(w); return i === -1 ? Infinity : i; }));
  if (text.length <= 170) return text;
  if (!isFinite(first)) return text.slice(0, 170) + '…';
  const chars = [...text];
  let start = Math.max(0, first - 60), end = Math.min(chars.length, first + 110);
  // começa e termina em palavra inteira
  if (start > 0) { const sp = chars.indexOf(' ', start); if (sp !== -1 && sp < first) start = sp + 1; }
  if (end < chars.length) { const sp = chars.lastIndexOf(' ', end); if (sp > first) end = sp; }
  return (start > 0 ? '…' : '') + chars.slice(start, end).join('').trim() + (end < chars.length ? '…' : '');
}
// variações simples: "barking" encontra "bark/barks", "latidos" encontra "latido"
const SUFFIX = LANG === 'en' ? ['ing', 'ed', 'es', 's'] : ['mente', 'es', 's'];
const variants = (w) => {
  const v = [w];
  SUFFIX.forEach((s) => { if (w.endsWith(s) && w.length - s.length >= 3) v.push(w.slice(0, -s.length)); });
  return v;
};
function runSearch() {
  INDEX = INDEX || buildIndex();
  const typed = fold(sInput.value.trim()).split(/\s+/).filter((w) => w.length >= 2);
  sResults.replaceChildren(); sel = -1; current = [];
  if (!typed.length) { sHint.textContent = T.hint; return; }
  const groups = typed.map(variants);
  const words = [...new Set(groups.flat())];
  current = INDEX.map((r) => {
    const all = r.fTitle + ' ' + r.fText;
    if (!groups.every((g) => g.some((w) => all.includes(w)))) return null;
    const score = groups.reduce((n, g) => n + (g.some((w) => r.fTitle.includes(w)) ? 3 : 0) + (g.some((w) => r.fText.includes(w)) ? 1 : 0), 0);
    return { r, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12).map((x) => x.r);
  sHint.textContent = current.length ? T.count(current.length) : T.none;
  current.forEach((r, i) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#'; a.setAttribute('role', 'option');
    const snip = r.text ? snippet(r.text, words) : '';
    const sec = document.createElement('span'); sec.className = 'sr-section'; sec.textContent = r.section;
    const ttl = document.createElement('span'); ttl.className = 'sr-title'; ttl.appendChild(highlight(r.title || r.section, words));
    a.append(sec, ttl);
    if (snip) { const sn = document.createElement('span'); sn.className = 'sr-snippet'; sn.appendChild(highlight(snip, words)); a.appendChild(sn); }
    a.addEventListener('click', (e) => { e.preventDefault(); goTo(i); });
    li.appendChild(a); sResults.appendChild(li);
  });
}
function openSearch() {
  sOverlay.hidden = false;
  document.documentElement.classList.add('search-lock');
  setMenu(false);
  setTimeout(() => sInput.focus(), 30);
  runSearch();
}
function closeSearch(keepFocus) {
  sOverlay.hidden = true;
  document.documentElement.classList.remove('search-lock');
  sInput.blur();
  if (keepFocus !== false) document.getElementById('searchOpen').focus({ preventScroll: true });
}
function goTo(i) {
  const r = current[i];
  if (!r) return;
  closeSearch(false);
  if (r.open) r.open.open = true;
  r.el.classList.add('in');
  r.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  r.el.classList.remove('search-hit'); void r.el.offsetWidth; r.el.classList.add('search-hit');
}
function selectResult(i) {
  const links = sResults.querySelectorAll('a');
  if (!links.length) return;
  sel = (i + links.length) % links.length;
  links.forEach((a, k) => a.classList.toggle('is-selected', k === sel));
  links[sel].scrollIntoView({ block: 'nearest' });
}
document.getElementById('searchOpen').addEventListener('click', openSearch);
document.getElementById('searchClose').addEventListener('click', closeSearch);
sOverlay.addEventListener('click', (e) => { if (e.target === sOverlay) closeSearch(); });
sInput.addEventListener('input', runSearch);
sInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); selectResult(sel + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); selectResult(sel - 1); }
  else if (e.key === 'Enter') { e.preventDefault(); goTo(sel >= 0 ? sel : 0); }
});
document.addEventListener('keydown', (e) => {
  if (!sOverlay.hidden && e.key === 'Escape') { closeSearch(); return; }
  const typing = /input|textarea|select/i.test(document.activeElement.tagName);
  if (sOverlay.hidden && !typing && !lb.classList.contains('open') && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) {
    e.preventDefault(); openSearch();
  }
});
