// Nav mobile, scrollspy e reveal. Sem JS a página continua completa.
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('mobile-menu');

function closeMenu() {
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
}
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) menu.querySelector('a')?.focus();
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { closeMenu(); toggle.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !e.target.closest('.nav')) closeMenu();
  });
}

// Scrollspy
const links = [...document.querySelectorAll('.nav-links a')];
const byId = new Map(links.map((a) => [a.hash.slice(1), a]));
if ('IntersectionObserver' in window && links.length) {
  const spy = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting) {
        links.forEach((a) => a.classList.toggle('active', a === byId.get(en.target.id)));
      }
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

// Reveal discreto; reduced-motion e falta de IO mostram tudo de imediato.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const items = document.querySelectorAll('.reveal');
if (reduced || !('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }
  }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
  items.forEach((el) => io.observe(el));
  setTimeout(() => items.forEach((el) => el.classList.add('in')), 1800); // rede de segurança
}

// Vídeo do analisador: só busca metadados perto da viewport; poster sustenta antes.
const video = document.querySelector('.video-scene video');
if (video && 'IntersectionObserver' in window && !navigator.connection?.saveData) {
  const vio = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { video.preload = 'metadata'; if (!reduced) video.play().catch(() => {}); }
  }, { rootMargin: '400px' });
  vio.observe(video);
}

// Convite beta: monta o body da issue a partir dos campos.
const invite = document.querySelector('.invite-form');
if (invite) invite.addEventListener('submit', () => {
  const lines = [...invite.querySelectorAll('[data-label]')].map((f) => `**${f.dataset.label}:** ${f.value.trim()}`);
  document.getElementById('invite-body').value = lines.join('\n\n');
});
