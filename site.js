(() => {
  const d = document, rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = d.querySelector('.nav'), fab = d.querySelector('.fab');
  const sc = () => { nav.classList.toggle('solid', scrollY > 40); fab && fab.classList.toggle('show', scrollY > innerHeight * 0.8); };
  addEventListener('scroll', sc, { passive: true }); sc();

  const menu = d.getElementById('menu');
  menu.querySelectorAll('nav a').forEach((a, i) => (a.style.transitionDelay = i * 60 + 'ms'));
  d.querySelectorAll('[data-menu]').forEach((x) => (x.onclick = () => {
    const o = menu.classList.toggle('open');
    menu.setAttribute('aria-hidden', String(!o)); d.documentElement.style.overflow = o ? 'hidden' : '';
  }));

  const io = 'IntersectionObserver' in window && !rm
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.3 })
    : null;
  d.querySelectorAll('[data-obs]').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  const lb = d.querySelector('.lb'), li = lb.querySelector('img'), lc = lb.querySelector('span');
  let L = [], I = 0, back = null;
  const show = () => { li.src = L[I]; lc.textContent = I + 1 + ' / ' + L.length; };
  const open = (list, i) => { L = list; I = i; back = d.activeElement; show(); lb.classList.add('open'); lb.querySelector('.c').focus(); };
  const close = () => { lb.classList.remove('open'); back && back.focus(); };
  const step = (n) => { I = (I + n + L.length) % L.length; show(); };
  lb.querySelector('.p').onclick = (e) => { e.stopPropagation(); step(-1); };
  lb.querySelector('.n').onclick = (e) => { e.stopPropagation(); step(1); };
  lb.querySelector('.c').onclick = close;
  lb.onclick = (e) => { if (e.target === lb || e.target === li) close(); };
  addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1);
  });
  let tx = 0;
  lb.addEventListener('touchstart', (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); });
  d.querySelectorAll('[data-lb]').forEach((g) => {
    const items = [...g.querySelectorAll('[data-full]')], list = items.map((x) => x.dataset.full);
    items.forEach((x, i) => (x.onclick = () => open(list, i)));
  });

  const gal = d.querySelector('.gal');
  if (gal) {
    const main = gal.querySelector('.main-img img'), th = [...gal.querySelectorAll('.thumbs button')], list = th.map((t) => t.dataset.full);
    let cur = 0;
    th.forEach((t, i) => (t.onclick = () => {
      cur = i; main.srcset = t.dataset.srcset; main.src = t.dataset.src;
      th.forEach((x) => x.removeAttribute('aria-current')); t.setAttribute('aria-current', 'true');
    }));
    gal.querySelector('.main-img').onclick = () => open(list, cur);
  }

  const dn = d.querySelector('.dn-ctl input');
  if (dn) dn.oninput = () => d.querySelector('.dn').style.setProperty('--p', dn.value + '%');

  d.querySelectorAll('.yt').forEach((y) => (y.onclick = () => {
    const f = d.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + y.dataset.yt + '?autoplay=1';
    f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
    f.title = y.getAttribute('aria-label'); f.className = 'yt-frame'; y.replaceWith(f);
  }));

  const fm = d.querySelector('.form');
  if (fm) fm.onsubmit = (e) => {
    e.preventDefault();
    const t = [...new FormData(fm)].filter((x) => x[1]).map((x) => x[0] + ': ' + x[1]).join('\n');
    window.open('https://wa.me/38163608346?text=' + encodeURIComponent(fm.dataset.title + '\n' + t), '_blank', 'noopener');
  };

  const cu = d.querySelector('.curtain'), root = d.documentElement;
  if (root.classList.contains('cv')) {
    try { sessionStorage.removeItem('c'); } catch (e) {}
    cu.classList.add('reveal');
    setTimeout(() => { root.classList.remove('cv'); cu.classList.remove('reveal'); }, 900);
  }
  if (!rm) d.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const u = new URL(a.href, location);
    if (u.origin !== location.origin || u.pathname === location.pathname || !/^https?:$/.test(u.protocol)) return;
    e.preventDefault();
    try { sessionStorage.setItem('c', '1'); } catch (x) {}
    cu.classList.add('go'); setTimeout(() => (location.href = a.href), 600);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) cu.classList.remove('go'); });
})();
