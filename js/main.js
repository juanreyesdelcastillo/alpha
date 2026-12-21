/* Alpha Administración — header, footer, íconos y comportamiento compartido.
   Nada fija el scroll: todo lo que se anima se controla con botones o arranca al entrar en pantalla. */
(function () {
  const AL = window.AL, C = AL.CONTACT, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M19 12H5M11 6l-6 6 6 6"/>', up: '<path d="M12 20V4M5 11l7-7 7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2A5.5 5.5 0 0 1 21.5 20"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>', scale: '<path d="M12 3v18M7 21h10M4 7h16M6 7l-3 7a3.2 3.2 0 0 0 6 0L6 7ZM18 7l-3 7a3.2 3.2 0 0 0 6 0l-3-7Z"/>',
    building: '<path d="M4 21V5l8-3v19M12 8l8 3v10M8 9h.01M8 13h.01M8 17h.01M16 14h.01M16 18h.01M2 21h20"/>', heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.2 4 4 7.3 4c2 0 3.5 1.1 4.7 2.7C13.2 5.1 14.7 4 16.7 4 20 4 22.4 7.2 21.2 10.7 19.5 15.4 12 20 12 20Z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    calc: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 6h8v4H8zM8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01"/>', file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>', bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>', check: '<path d="m5 12 5 5 9-10"/>', pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    whatsapp: '<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3l-4.5 1.5Z"/><path d="M9 9.5c.3 2 2.5 4.3 4.5 4.8l1.2-1.2 1.8.9c-.2 1-1 1.7-2 1.7-3 0-6.5-3.5-6.5-6.5 0-1 .7-1.8 1.7-2l.9 1.8L9 9.5Z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor"/>', facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z"/>'
  };
  const icon = AL.icon = (n) => '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>';
  /* Chevrones del isotipo (máximo 4, como el logo real) */
  AL.chev = (n) => { n = Math.min(4, n || 3); return '<svg viewBox="0 0 240 ' + (78 + (n - 1) * 70) + '" aria-hidden="true">' + Array.from({ length: n }, (_, i) => { const y = i * 70; return '<polygon points="0,' + (52 + y) + ' 120,' + y + ' 240,' + (52 + y) + ' 240,' + (78 + y) + ' 120,' + (26 + y) + ' 0,' + (78 + y) + '"/>'; }).join('') + '</svg>'; };
  const page = document.body.dataset.page || 'inicio';
  const ALL = [{ href: 'index.html', key: 'inicio', label: 'Inicio', piso: 'PB' }].concat(AL.NAV);
  const cur = (n) => n.key === page ? ' aria-current="page"' : '';
  const PROPUESTA = 'Hola Alpha Administración, quiero solicitar información para mi condominio.';

  /* ---------- Header ---------- */
  $('[data-site-header]').outerHTML = '<div class="progress" aria-hidden="true"></div><header class="site-header"><div class="container"><a class="logo" href="index.html" aria-label="Alpha Administración, inicio"><img src="assets/marca/logo-color.png" width="473" height="157" alt="Alpha Administración"></a>' +
    '<nav class="site-nav" id="menu" aria-label="Principal">' + ALL.map(n => '<a href="' + n.href + '"' + cur(n) + '>' + n.label + '</a>').join('') + '</nav>' +
    '<a class="btn btn--sm" data-wa="' + PROPUESTA + '">' + icon('whatsapp') + ' Solicitar información</a><button class="toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button></div></header>';

  /* ---------- Siguiente piso + pie ---------- */
  const idx = AL.NAV.findIndex(n => n.key === page), nx = page === 'inicio' ? null : ALL[(idx + 2) % ALL.length];
  $('[data-site-footer]').outerHTML = (nx ? '<a class="next" href="' + nx.href + '"><div class="container"><span class="key">' + nx.piso + '</span><span><small>' + (nx.piso === 'PB' ? 'Volver a planta baja' : 'Siguiente piso') + '</small><strong>' + nx.label + '</strong></span>' + icon(nx.piso === 'PB' ? 'arrow' : 'up') + '</div></a>' : '') +
    '<footer class="footer"><div class="container"><div class="footer__g"><div><img src="assets/marca/logo-blanco.png" alt="Alpha Administración" loading="lazy"><p>En Alpha Administración, nos dedicamos a garantizar la satisfacción total de nuestros clientes, trabajando incansablemente para mantener la armonía y el orden en cada comunidad que servimos.</p><div class="footer__certs"><img src="assets/marca/cert-2.png" alt="REPSE" loading="lazy"><img src="assets/marca/cert-1.png" alt="CANACO SERVYTUR" loading="lazy"></div></div>' +
    '<div><h4>Sitio</h4><ul>' + ALL.map(n => '<li><a href="' + n.href + '">' + n.label + '</a></li>').join('') + '</ul></div><div><h4>Oficinas</h4><ul>' + AL.OFICINAS.map(o => '<li><a href="' + o.link + '" target="_blank" rel="noopener"><b>' + o.n + '.</b> ' + o.dir + '</a></li>').join('') + '</ul></div>' +
    '<div><h4>Contacto</h4><ul><li><a href="' + C.phoneHref + '">' + C.phone + '</a></li><li><a href="mailto:' + C.email + '">' + C.email + '</a></li><li><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></li><li><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></li></ul></div></div><div class="footer__b"><span>© ' + new Date().getFullYear() + ' Alpha Administración</span><span>Playa del Carmen, Cancún, Tulum y Mérida</span></div></div></footer>' +
    '<a class="wa" href="' + AL.wa() + '" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">' + icon('whatsapp') + '</a>';

  /* ---------- Héroe de subpágina: <section data-sub="foto.webp" data-alt="..."> ---------- */
  $$('[data-sub]').forEach(s => {
    s.className = 'phero';
    s.innerHTML = '<div class="media"><div class="media__foto" style="background-image:url(\'' + s.dataset.sub + '\')' + (s.dataset.pos ? ';--pos:' + s.dataset.pos : '') + '" role="img" aria-label="' + (s.dataset.alt || '') + '"></div><i class="diag diag--1"></i><i class="diag diag--2"></i></div><div class="container"><div class="phero__copy">' + s.innerHTML + '</div></div>';
    $$('.lead, .actions, .saltos', s).forEach((e, i) => e.classList.add('fade', 'd' + (i + 1)));
  });

  /* ---------- Plantillas reutilizadas ---------- */
  AL.card = (c, k) => '<button type="button" class="condo' + (c[3] ? '' : ' condo--logo') + '" data-condo="' + c[0] + '" style="--k:' + ((k || 0) % 12) + '"><span class="condo__ft"><img loading="lazy" src="assets/' + (c[3] ? 'condominios/mini/' : 'logos/') + c[0] + '.webp" alt="">' +
    (c[3] ? '<span class="condo__logo"><img loading="lazy" src="assets/logos/' + c[0] + '.webp" alt=""></span><span class="condo__ver">Ver fotos</span>' : '') + '</span><b>' + c[1] + '</b><small>' + AL.CIUDADES[c[2]].n + '</small></button>';
  AL.fillers = AL.fillers || []; AL.fillers.forEach(f => f());
  $$('i[data-icon]').forEach(e => { e.outerHTML = icon(e.dataset.icon); });
  $$('i[data-chev]').forEach(e => { e.outerHTML = AL.chev(+e.dataset.chev); });
  $$('[data-wa]').forEach(e => { e.href = AL.wa(e.dataset.wa || undefined); e.target = '_blank'; e.rel = 'noopener'; });

  /* ---------- Menú ---------- */
  const tg = $('.toggle');
  const menu = (o) => { document.documentElement.classList.toggle('nav-open', o); tg.setAttribute('aria-expanded', o); tg.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); };
  tg.onclick = () => menu(tg.getAttribute('aria-expanded') !== 'true');
  addEventListener('resize', () => innerWidth > 860 && menu(false));

  /* ---------- Scroll: barra de avance, sombra del header, botón de WhatsApp ---------- */
  const bar = $('.progress'), wa = $('.wa'), root = document.documentElement; let tick = false;
  const onScroll = () => {
    tick = false; const max = root.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    root.classList.toggle('is-scrolled', scrollY > 30); wa.classList.toggle('is-on', scrollY > innerHeight * .5);
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  setTimeout(() => root.classList.add('is-loaded'), 120);

  /* ---------- Mapa: se acerca solo, una vez, al entrar en pantalla ---------- */
  const mp = $('#mapa');
  if (mp) {
    const cs = $$('.mapa__c', mp), out = $('.mapa__i'), box = $('.mapa'), bs = $$('.mapa__b button'), svg = $('svg', mp); let i = -1, hold = false, seen = false, t = 0;
    const go = (n) => {
      i = n; const k = cs[n].dataset.k, c = AL.CIUDADES[k], l = AL.CONDOS.filter(x => x[2] === k);
      cs.forEach((x, j) => x.classList.toggle('is-on', j === n)); bs.forEach((x, j) => x.setAttribute('aria-pressed', j === n));
      out.innerHTML = '<div class="mapa__f"><img src="' + c.img + '" alt="' + c.foto + '"><div><strong>' + c.n + '</strong><span>' + l.length + (l.length === 1 ? ' condominio' : ' condominios') + '</span></div></div><div class="mapa__l">' + l.slice(0, l.length > 4 ? 3 : 4).map(x => '<a href="condominios.html#' + x[0] + '" title="' + x[1] + '"><img src="assets/logos/' + x[0] + '.webp" alt="' + x[1] + '"></a>').join('') + (l.length > 4 ? '<a class="more" href="condominios.html#' + k + '" aria-label="Ver los ' + l.length + ' condominios de ' + c.n + '">+' + (l.length - 3) + '</a>' : '') + '</div>';
    };
    const frame = (p) => {
      const e = p * p * (3 - 2 * p), r = mp.clientWidth / mp.clientHeight, w0 = Math.max(4600, 3050 * r), w1 = Math.max(1000, 660 * r), w = w0 * Math.pow(w1 / w0, e), f = (w - w1) / (w0 - w1), cx = 560 + (-1300 - 560) * f, cy = 300 + (-250 - 300) * f, h = w / r;
      svg.setAttribute('viewBox', [cx - w / 2, cy - h / 2, w, h].map(v => v.toFixed(1)).join(' ')); mp.classList.toggle('is-near', e > .75);
    };
    const zoom = () => { const t0 = performance.now(); const f = (n) => { t = Math.min(1, (n - t0) / 2200); frame(t); if (t < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    cs.forEach((g, n) => { g.onclick = g.onmouseenter = () => { if (i !== n) go(n); }; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(n); } }; });
    box.onpointerenter = () => { hold = true; }; box.onpointerleave = e => { if (e.pointerType === 'mouse') hold = false; }; box.addEventListener('focusin', () => { hold = true; });
    bs.forEach((x, n) => { x.onclick = () => go(n); });
    if (reduce) t = 1; frame(t); go(0);
    let started = reduce;
    new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !started) { started = true; zoom(); } }, { threshold: .35 }).observe(mp);
    addEventListener('resize', () => frame(t));
    if (!reduce) setInterval(() => { if (!hold && seen && t >= 1) go((i + 1) % cs.length); }, 3600);
  }

  /* ---------- Pestañas (Servicios) ---------- */
  $$('[data-tabs]').forEach(w => {
    const tabs = $$('[role=tab]', w), pn = $$('[role=tabpanel]', w);
    const go = (n, focus) => { tabs.forEach((t, i) => { t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; }); pn.forEach((p, i) => { p.hidden = i !== n; if (i === n) { p.classList.remove('swap'); void p.offsetWidth; p.classList.add('swap'); } }); if (focus) tabs[n].focus(); };
    tabs.forEach((t, i) => { t.onclick = () => { go(i); history.replaceState(null, '', '#' + t.dataset.hash); }; t.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); go((i + d + tabs.length) % tabs.length, true); } }; });
    const fromHash = () => { const n = tabs.findIndex(t => '#' + t.dataset.hash === location.hash); if (n > -1) { go(n); w.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); } };
    go(0); fromHash(); addEventListener('hashchange', fromHash);
  });

  /* ---------- Camino al éxito (Nosotros): botones, sin scroll largo ---------- */
  const cam = $('.camino');
  if (cam) {
    const f = $$('.tower i', cam), txt = $$('.camino__src p', cam), out = $('.camino__txt', cam), nav = $('.pasos', cam); let k = 0, hold = false, seen = false;
    nav.innerHTML = txt.map((_, i) => '<button type="button" aria-label="Paso ' + (i + 1) + ' de ' + txt.length + '">' + (i + 1) + '</button>').join('');
    const bt = $$('button', nav);
    const go = (n) => { k = (n + txt.length) % txt.length; f.forEach((x, i) => { x.classList.toggle('is-on', i <= k); x.classList.toggle('is-now', i === k); }); bt.forEach((b, i) => i === k ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); out.textContent = txt[k].textContent; out.style.animation = 'none'; void out.offsetWidth; out.style.animation = ''; };
    bt.forEach((b, i) => { b.onclick = () => { hold = true; go(i); }; });
    $('[data-l]', cam).onclick = () => { hold = true; go(k - 1); }; $('[data-r]', cam).onclick = () => { hold = true; go(k + 1); };
    new IntersectionObserver(e => { seen = e[0].isIntersecting; }, { threshold: .4 }).observe(cam);
    go(0); if (!reduce) setInterval(() => { if (seen && !hold) go(k + 1); }, 4800);
  }

  /* ---------- Testimonios: baraja ---------- */
  const tw = $('.tst__w');
  if (tw && tw.children.length) {
    const t = $$('.tc', tw); let i = 0, hold = false; const go = (n) => { i = (n + t.length) % t.length; t.forEach((x, j) => { const o = (j - i + t.length) % t.length; x.style.setProperty('--o', o); x.classList.toggle('is-out', o === t.length - 1 && t.length > 2); x.inert = o !== 0; }); };
    $('[data-l]', tw).onclick = () => go(i - 1); $('[data-r]', tw).onclick = () => go(i + 1); tw.onpointerenter = () => { hold = true; }; tw.onpointerleave = () => { hold = false; }; tw.addEventListener('focusin', () => { hold = true; }); tw.addEventListener('focusout', () => { hold = false; }); go(0); if (!reduce) setInterval(() => { if (!hold) go(i + 1); }, 4500);
  }

  /* ---------- Áreas comunes ---------- */
  const areas = $('.areas');
  if (areas) {
    const a = $$('.area', areas); let i = 0;
    const go = (k) => { i = k; a.forEach((x, j) => { x.classList.toggle('is-on', j === k); x.setAttribute('aria-expanded', j === k); }); };
    const canHover = matchMedia('(hover: hover)').matches;
    a.forEach((x, k) => { x.onclick = x.onfocus = () => { if (i !== k) go(k); }; if (canHover) x.onmouseenter = x.onfocus; $('.area__bar', x).addEventListener('animationend', () => { if (!reduce) go((i + 1) % a.length); }); });
    if (canHover) { areas.onmouseenter = () => areas.classList.add('is-hold'); areas.onmouseleave = () => areas.classList.remove('is-hold'); }
    new IntersectionObserver(e => { areas.classList.toggle('is-hold', !e[0].isIntersecting); }, { threshold: .2 }).observe(areas);
    go(0);
  }

  /* ---------- Carrusel y directorio ---------- */
  $$('[data-car]').forEach(c => { const t = $('.car__t', c), step = (d) => { const m = t.scrollWidth - t.clientWidth, w = t.children[0].offsetWidth + 18; let to = t.scrollLeft + d * w; if (d > 0 && t.scrollLeft > m - 10) to = 0; t.scrollTo({ left: to, behavior: 'smooth' }); }; let hold = false; $('[data-l]', c).onclick = () => step(-1); $('[data-r]', c).onclick = () => step(1); c.onpointerenter = () => { hold = true; }; c.onpointerleave = () => { hold = false; }; if (!reduce) setInterval(() => { const r = c.getBoundingClientRect(); if (!hold && r.top < innerHeight && r.bottom > 0) step(1); }, 3800); });
  const dir = $('.dir');
  if (dir) { const pk = $('.dir__peek', dir); $$('a', dir).forEach(a => { a.onmouseenter = () => { pk.style.backgroundImage = 'url("' + a.dataset.img + '")'; pk.style.top = (a.offsetTop + a.offsetHeight / 2 - 144) + 'px'; pk.classList.add('is-on'); }; }); dir.onmouseleave = () => pk.classList.remove('is-on'); }

  /* ---------- Visor de fotos ---------- */
  let md, back;
  const viewer = (title, logo, list, start) => {
    back = document.activeElement; let i = start || 0;
    document.body.insertAdjacentHTML('beforeend', '<div class="modal" role="dialog" aria-modal="true" aria-label="' + title + '"><div class="modal__h">' + (logo ? '<img src="' + logo + '" alt="">' : '') + '<h2>' + title + '</h2><button class="round" data-x aria-label="Cerrar">' + icon('x') + '</button></div><div class="modal__s"><img alt="' + title + '">' + (list.length > 1 ? '<button class="round" data-p aria-label="Anterior">' + icon('left') + '</button><button class="round" data-n aria-label="Siguiente">' + icon('arrow') + '</button>' : '') + '</div><div class="modal__t">' + (list.length > 1 ? list.map((s, k) => '<button aria-label="Foto ' + (k + 1) + '"><img loading="lazy" src="' + s + '" alt=""></button>').join('') : '') + '</div></div>');
    md = $('.modal'); const th = $$('.modal__t button', md);
    const go = (k) => { i = (k + list.length) % list.length; const old = $('.modal__s > img', md), n = old.cloneNode(); n.src = list[i]; old.replaceWith(n); th.forEach((t, j) => t.classList.toggle('is-on', j === i)); if (th[i]) th[i].parentElement.scrollTo({ left: th[i].offsetLeft - th[i].parentElement.clientWidth / 2, behavior: 'smooth' }); };
    const close = () => { removeEventListener('keydown', key); root.style.overflow = ''; md.remove(); md = null; if (page === 'condominios' && AL.CONDOS.some(c => '#' + c[0] === location.hash)) history.replaceState(null, '', location.pathname + location.search); back && back.focus(); };
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'Tab') { const b = $$('button', md), k = b.indexOf(document.activeElement); e.preventDefault(); b[(k + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus(); } };
    addEventListener('keydown', key); $('[data-x]', md).onclick = close; md.onclick = e => { if (e.target.matches('.modal, .modal__s')) close(); };
    if (th.length) { $('[data-p]', md).onclick = () => go(i - 1); $('[data-n]', md).onclick = () => go(i + 1); th.forEach((t, k) => { t.onclick = () => go(k); }); }
    let sx; $('.modal__s', md).addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); $('.modal__s', md).addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); });
    root.style.overflow = 'hidden'; go(i); requestAnimationFrame(() => md && md.classList.add('is-open')); $('[data-x]', md).focus();
  };
  AL.openCondo = (s) => { const c = AL.CONDOS.find(x => x[0] === s); if (!c) return false; viewer(c[1], c[3] ? 'assets/logos/' + s + '.webp' : '', c[3] ? Array.from({ length: c[3] }, (_, i) => 'assets/condominios/' + s + '-' + (i + 1) + '.webp') : ['assets/logos/' + s + '.webp']); if (page === 'condominios') history.replaceState(null, '', '#' + s); return true; };
  AL.isOpen = () => !!md;
  document.addEventListener('click', e => { const c = e.target.closest('[data-condo]'); if (c) AL.openCondo(c.dataset.condo); const g = e.target.closest('[data-gal] button'); if (g) { const b = $$('button', g.parentElement); viewer('Nuestras oficinas', '', b.map(x => $('img', x).src), b.indexOf(g)); } });

  /* ---------- Formularios → WhatsApp o correo (sin servidor) ---------- */
  $$('form[data-asunto]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const m = [...new FormData(f)].filter(x => String(x[1]).trim()).map(x => x[0] + ': ' + x[1]).join('\n');
    if (e.submitter && e.submitter.value === 'correo') location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent(f.dataset.asunto) + '&body=' + encodeURIComponent(m);
    else window.open(AL.wa(f.dataset.asunto + '\n' + m), '_blank', 'noopener');
  }));

  /* ---------- Títulos: cada palabra sube desde su renglón ---------- */
  if (!reduce) $$('h1, h2.title').forEach(h => {
    let k = 0; const cut = (n) => [...n.childNodes].forEach(c => { if (c.nodeType === 1) return cut(c); if (c.nodeType !== 3 || !c.textContent.trim()) return; const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w); const o = document.createElement('span'), i = document.createElement('span'); o.className = 'w'; i.style.setProperty('--k', k++); i.textContent = w; o.append(i); f.append(o); }); c.replaceWith(f); });
    cut(h); h.removeAttribute('data-reveal'); h.classList.add('words');
  });

  /* ---------- Reveal + contadores ---------- */
  $$('[data-stagger]').forEach(g => [...g.children].forEach((c, i) => { c.setAttribute('data-reveal', ''); c.style.setProperty('--d', i * 90 + 'ms'); }));
  const count = (el) => { const to = +el.dataset.count, t0 = performance.now(), pre = el.dataset.pre || ''; const f = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / 1600)); el.textContent = pre + Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('es-MX', { useGrouping: 'always' }); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('is-in'); if (e.target.dataset.count && !reduce) count(e.target); }), { threshold: .12 });
  $$('[data-reveal], [data-count], .words, .foto').forEach(e => io.observe(e));
  onScroll();
})();
