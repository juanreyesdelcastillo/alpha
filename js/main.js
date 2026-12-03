/* Alpha Administración — header, footer, íconos y efectos compartidos */
(function () {
  const AL = window.AL, C = AL.CONTACT, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M19 12H5M11 6l-6 6 6 6"/>', up: '<path d="M12 20V4M5 11l7-7 7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2A5.5 5.5 0 0 1 21.5 20"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>', scale: '<path d="M12 3v18M7 21h10M4 7h16M6 7l-3 7a3.2 3.2 0 0 0 6 0L6 7ZM18 7l-3 7a3.2 3.2 0 0 0 6 0l-3-7Z"/>',
    building: '<path d="M4 21V5l8-3v19M12 8l8 3v10M8 9h.01M8 13h.01M8 17h.01M16 14h.01M16 18h.01M2 21h20"/>', heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.2 4 4 7.3 4c2 0 3.5 1.1 4.7 2.7C13.2 5.1 14.7 4 16.7 4 20 4 22.4 7.2 21.2 10.7 19.5 15.4 12 20 12 20Z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    calc: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 6h8v4H8zM8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01"/>', file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>', bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>', check: '<path d="m5 12 5 5 9-10"/>', drag: '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>', pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    whatsapp: '<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3l-4.5 1.5Z"/><path d="M9 9.5c.3 2 2.5 4.3 4.5 4.8l1.2-1.2 1.8.9c-.2 1-1 1.7-2 1.7-3 0-6.5-3.5-6.5-6.5 0-1 .7-1.8 1.7-2l.9 1.8L9 9.5Z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor"/>', facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z"/>'
  };
  const icon = AL.icon = (n) => '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>';
  /* Los pisos del isotipo */
  AL.chev = (n, fill, cls) => '<svg class="' + (cls || '') + '" viewBox="0 0 200 ' + (44 + n * 18) + '" aria-hidden="true" fill="' + (fill ? 'currentColor' : 'none') + '" stroke="' + (fill ? 'none' : 'currentColor') + '">' +
    Array.from({ length: n }, (_, i) => '<path style="--i:' + i + '" d="M0 ' + (42 + i * 18) + 'L100 ' + i * 18 + 'L200 ' + (42 + i * 18) + (fill ? 'v10L100 ' + (10 + i * 18) + 'L0 ' + (52 + i * 18) + 'Z' : '') + '"/>').join('') + '</svg>';
  const page = document.body.dataset.page || 'inicio';
  const ALL = [{ href: 'index.html', key: 'inicio', label: 'Inicio', piso: 'PB' }].concat(AL.NAV);
  const cur = (n) => n.key === page ? ' aria-current="page"' : '';

  $('[data-site-header]').outerHTML = '<div class="progress" aria-hidden="true"></div><header class="site-header"><div class="container"><div class="bar"><a class="logo" href="index.html" aria-label="Alpha Administración, inicio"><img src="assets/marca/logo-color.png" width="120" height="40" alt="Alpha Administración"></a>' +
    '<nav class="site-nav" aria-label="Principal">' + AL.NAV.slice(0, 4).map(n => '<a href="' + n.href + '"' + cur(n) + '>' + n.label + '</a>').join('') + '</nav><a class="btn btn--sm" href="contacto.html">Contáctanos</a><button class="toggle" aria-label="Abrir menú" aria-expanded="false"><i></i></button></div></div></header>' +
    '<div class="menu"><nav aria-label="Menú">' + ALL.map(n => '<a href="' + n.href + '"' + cur(n) + '><span class="key">' + n.piso + '</span>' + n.label + '</a>').join('') + '<a class="btn btn--lime" href="' + AL.wa() + '" target="_blank" rel="noopener">' + icon('whatsapp') + ' WhatsApp</a></nav></div>';

  const idx = AL.NAV.findIndex(n => n.key === page), nx = page === 'inicio' ? null : ALL[(idx + 2) % ALL.length];
  $('[data-site-footer]').outerHTML = (nx ? '<a class="next" href="' + nx.href + '"><div class="container"><span class="key">' + nx.piso + '</span><span><small>' + (nx.piso === 'PB' ? 'Volver a planta baja' : 'Siguiente piso') + '</small><strong>' + nx.label + '</strong></span>' + icon(nx.piso === 'PB' ? 'arrow' : 'up') + '</div></a>' : '') +
    '<footer class="footer"><div class="container"><div class="footer__g"><div class="stack"><img src="assets/marca/logo-blanco.png" alt="Alpha Administración"><p>En Alpha Administración, nos dedicamos a garantizar la satisfacción total de nuestros clientes, trabajando incansablemente para mantener la armonía y el orden en cada comunidad que servimos.</p></div>' +
    '<div><h4>Pisos</h4><ul>' + ALL.map(n => '<li><a href="' + n.href + '">' + n.label + '</a></li>').join('') + '</ul></div><div><h4>Oficinas</h4><ul>' + AL.OFICINAS.map(o => '<li><a href="' + o.link + '" target="_blank" rel="noopener"><b>' + o.n + '.</b> ' + o.dir + '</a></li>').join('') + '</ul></div>' +
    '<div><h4>Contacto</h4><ul><li><a href="' + C.phoneHref + '">' + C.phone + '</a></li><li><a href="mailto:' + C.email + '">' + C.email + '</a></li><li><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></li><li><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></li></ul></div></div><div class="footer__b"><span>© ' + new Date().getFullYear() + ' Alpha Administración</span><span>Playa del Carmen, Cancún, Tulum y Mérida</span></div></div></footer>' +
    '<a class="wa" href="' + AL.wa() + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon('whatsapp') + '</a>';

  /* Encabezado de subpágina: <section data-sub="foto.webp"> */
  $$('[data-sub]').forEach(s => {
    const n = AL.NAV[idx]; s.className = 'sub';
    const im = (x, c) => '<img class="' + (c || '') + '" src="' + x + '" alt="">', R = (k) => Array.from({ length: k }, (_, i) => i), src = s.dataset.sub, K = 'assets/condominios/';
    /* Cada página abre distinto, según de qué trata */
    const FX = {
      nosotros: () => '<div class="arch">' + im(src) + '<div class="slats">' + R(10).map(i => '<i style="--i:' + i + '"></i>').join('') + '</div></div>',
      servicios: () => '<div class="fx-four">' + AL.SERVICIOS.map((v, i) => '<a href="#' + ['contable', 'legal', 'fiscal', 'infraestructura'][i] + '" style="--i:' + i + '">' + im(v.img) + '<span>' + icon(v.icon) + v.n + '</span></a>').join('') + '</div>',
      condominios: () => '<div class="fx-sky">' + [K + 'naab-2.webp', src, K + 'prana-4.webp'].map((x, i) => '<div style="--i:' + i + '">' + im(x) + '</div>').join('') + '</div>',
      comunidad: () => '<div class="fx-orb">' + [src, K + 'menesse-4.webp', K + 'lirium-3.webp', K + 'midtown-5.webp'].map((x, i) => '<div style="--i:' + i + '">' + im(x) + '</div>').join('') + '</div>',
      contacto: () => '<div class="fx-door">' + im('assets/oficinas/oficina-4.webp') + '<i></i><i></i></div>'
    };
    s.innerHTML = AL.chev(9, false, 'rings') + '<div class="container sub__g"><div class="stack">' + s.innerHTML + '</div><div class="sub__art">' + FX[n.key]() + '</div></div>';
  });

  /* ---------- Plantillas reutilizadas ---------- */
  AL.card = (c, k) => '<button type="button" class="condo' + (c[3] ? '' : ' condo--logo') + '" data-condo="' + c[0] + '" style="--k:' + (k % 12 || 0) + '"><img loading="lazy" src="assets/' + (c[3] ? 'condominios/mini/' : 'logos/') + c[0] + '.webp" alt="' + c[1] + '"><span class="condo__t">' + (c[3] ? '<img class="condo__logo" loading="lazy" src="assets/logos/' + c[0] + '.webp" alt="">' : '') + '<b>' + c[1] + '</b><small>' + AL.CIUDADES[c[2]].n + '</small></span></button>';
  AL.fillers = AL.fillers || []; AL.fillers.forEach(f => f());
  $$('i[data-icon]').forEach(e => { e.outerHTML = icon(e.dataset.icon); });
  $$('[data-chev]').forEach(e => { e.outerHTML = AL.chev(+e.dataset.chev, e.dataset.fill !== undefined, e.className); });
  $$('[data-wa]').forEach(e => { e.href = AL.wa(e.dataset.wa || undefined); e.target = '_blank'; e.rel = 'noopener'; });

  /* ---------- Menú ---------- */
  const tg = $('.toggle');
  const menu = (o) => { document.documentElement.classList.toggle('nav-open', o); tg.setAttribute('aria-expanded', o); tg.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); };
  tg.onclick = () => menu(tg.getAttribute('aria-expanded') !== 'true');
  addEventListener('resize', () => innerWidth > 1080 && menu(false));

  /* ---------- Scroll ---------- */
  const bar = $('.progress'), px = $$('[data-px]'), pins = $$('[data-pin]'), words = $$('.word__l');
  let tick = false;
  const onScroll = () => {
    tick = false; const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleY(' + (max > 0 ? scrollY / max : 0) + ')';
    pins.forEach(e => { const r = e.getBoundingClientRect(); e.dispatchEvent(new CustomEvent('progress', { detail: Math.min(1, Math.max(0, -r.top / (r.height - innerHeight || 1))) })); });
    if (reduce) return;
    px.forEach(e => { const r = e.parentElement.getBoundingClientRect(); e.style.transform = 'translateY(' + ((innerHeight / 2 - r.top - r.height / 2) * -e.dataset.px).toFixed(1) + 'px)'; });
    words.forEach(e => { const r = e.getBoundingClientRect(); e.style.setProperty('--bp', (100 - Math.max(0, Math.min(1, r.top / innerHeight)) * 100).toFixed(1) + '%'); });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);

  /* ---------- Hero elevador ---------- */
  const hero = $('.hero');
  if (hero) {
    const keys = Object.keys(AL.CIUDADES), fl = $$('.cab__floor'), btn = $$('.panel button'), info = $('.cab__info'), num = $('.panel__n');
    let last = -1;
    hero.addEventListener('progress', e => {
      const p = e.detail, a = Math.min(1, p / .22), k = Math.max(0, Math.min(3, Math.floor((p - .24) / .19)));
      hero.style.setProperty('--a', (a * a * (3 - 2 * a)).toFixed(4));
      $('.hero__copy').classList.toggle('is-off', a > .7); [info, $('.panel')].forEach(x => x.classList.toggle('is-off', a < .75));
      if (k !== last) {
        last = k; const c = AL.CIUDADES[keys[k]];
        fl.forEach((f, i) => { f.classList.toggle('is-on', i === k); f.classList.toggle('is-past', i < k); });
        btn.forEach((b, i) => b.classList.toggle('is-on', i === k)); num.textContent = k + 1;
        info.innerHTML = '<strong>' + c.n + '</strong><p>' + c.txt + '</p>';
      }
    });
    btn.forEach((b, i) => { b.onclick = () => scrollTo({ top: hero.offsetTop + (hero.offsetHeight - innerHeight) * (.24 + .19 * i + .09), behavior: reduce ? 'auto' : 'smooth' }); });
    setTimeout(() => document.documentElement.classList.add('is-loaded'), 150);
  }

  /* ---------- Edificio que se enciende (Nosotros) ---------- */
  const build = $('.build');
  if (build) {
    const f = $$('.tower i', build), t = $$('.build__txt p', build);
    build.addEventListener('progress', e => { const k = Math.min(f.length - 1, Math.floor(e.detail * f.length)); f.forEach((x, i) => { x.classList.toggle('is-on', i <= k); x.classList.toggle('is-now', i === k); }); t.forEach((x, i) => { x.classList.toggle('is-on', i === k); x.classList.toggle('is-past', i < k); }); });
  }

  /* ---------- Edificio de día a noche ---------- */
  const dusk = $('.dusk');
  if (dusk) {
    const S = AL.INCLUYE, w = $$('.win', dusk), pin = $('.dusk__pin'), out = $('.dusk__x'); let last = -1;
    const at = (k) => (k + .5) / S.length * .84 + .1;
    dusk.addEventListener('progress', e => {
      const p = e.detail, k = Math.max(0, Math.min(S.length - 1, Math.floor((p - .1) / .84 * S.length)));
      pin.style.setProperty('--p', p.toFixed(4)); pin.classList.toggle('is-night', p > .38);
      if (k === last) return; last = k;
      w.forEach((x, i) => { x.classList.toggle('is-on', i <= k); x.classList.toggle('is-now', i === k); });
      out.innerHTML = '<h3>' + S[k].n + '</h3><p>' + S[k].t + '</p>' + (S[k].tags ? '<div class="tags">' + S[k].tags.map(x => '<span>' + x + '</span>').join('') + '</div>' : '') + '<a class="btn btn--light" href="servicios.html' + (['#contable', '#legal', '#fiscal', '#infraestructura'][k] || '') + '">Conoce más ' + icon('arrow') + '</a>';
    });
    w.forEach((x, k) => { x.onclick = () => scrollTo({ top: dusk.offsetTop + (dusk.offsetHeight - innerHeight) * at(k), behavior: reduce ? 'auto' : 'smooth' }); });
  }

  /* ---------- Mapa ---------- */
  const mp = $('#mapa');
  if (mp) {
    const cs = $$('.mapa__c', mp), out = $('.mapa__i'), box = $('.mapa'), bs = $$('.mapa__b button'), zoom = $('.zoom'), svg = $('svg', mp); let i = -1, hold = false, seen = false;
    const go = (n) => {
      i = n; const k = cs[n].dataset.k, c = AL.CIUDADES[k], l = AL.CONDOS.filter(x => x[2] === k), foto = c.img;
      cs.forEach((x, j) => x.classList.toggle('is-on', j === n)); bs.forEach((x, j) => x.setAttribute('aria-pressed', j === n));
      out.innerHTML = '<div class="mapa__f"><img src="' + foto + '" alt="' + c.foto + '"><div><strong>' + c.n + '</strong><span>' + l.length + (l.length === 1 ? ' condominio' : ' condominios') + '</span></div></div><div class="mapa__l">' + l.slice(0, l.length > 4 ? 3 : 4).map(x => '<a href="condominios.html#' + x[0] + '" title="' + x[1] + '"><img src="assets/logos/' + x[0] + '.webp" alt="' + x[1] + '"></a>').join('') + (l.length > 4 ? '<a class="more" href="condominios.html?ciudad=' + k + '">+' + (l.length - 3) + '</a>' : '') + '</div>';
    };
    cs.forEach((g, n) => { g.onclick = g.onmouseenter = () => { if (i !== n) go(n); }; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(n); } }; });
    box.onpointerenter = () => { hold = true; }; box.onpointerleave = e => { if (e.pointerType === 'mouse') hold = false; }; box.addEventListener('focusin', () => { hold = true; });
    bs.forEach((x, n) => { x.onclick = () => go(n); });
    zoom.addEventListener('progress', e => {
      const p = Math.min(1, e.detail / .6), t = p * p * (3 - 2 * p), r = mp.clientWidth / mp.clientHeight, w0 = Math.max(4600, 3050 * r), w1 = Math.max(1000, 660 * r), w = w0 * Math.pow(w1 / w0, t), f = (w - w1) / (w0 - w1), cx = 560 + (-1300 - 560) * f, cy = 300 + (-250 - 300) * f, h = w / r;
      svg.setAttribute('viewBox', [cx - w / 2, cy - h / 2, w, h].map(v => v.toFixed(1)).join(' ')); svg.style.setProperty('--u', (w / mp.clientWidth).toFixed(3)); mp.classList.toggle('is-near', t > .75);
    });
    go(0); new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) mp.classList.add('is-in'); }, { threshold: .3 }).observe(mp);
    if (!reduce) setInterval(() => { if (!hold && seen) go((i + 1) % cs.length); }, 3600);
  }

  /* ---------- Servicios en pestañas (acordeón en pantallas chicas) ---------- */
  const svc = $('.svc');
  if (svc) {
    const nav = $$('.svc__n button', svc), pn = $$('.svc__p', svc), small = matchMedia('(max-width: 1000px), (max-height: 690px)'); let k = -1;
    const go = (n) => { k = n; nav.forEach((x, i) => { if (i === n) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); }); pn.forEach((x, i) => { x.classList.toggle('is-on', i === n); x.classList.toggle('is-past', i < n); $('.svc__h', x).setAttribute('aria-expanded', i === n); $('.svc__c', x).inert = i !== n; }); };
    const to = (n, b) => scrollTo({ top: svc.offsetTop + (svc.offsetHeight - innerHeight) * (n + .5) / 4, behavior: b || (reduce ? 'auto' : 'smooth') });
    svc.addEventListener('progress', e => { if (small.matches) return; const n = Math.min(3, Math.floor(e.detail * 4)); if (n !== k) go(n); });
    nav.forEach((x, n) => { x.onclick = () => to(n); }); pn.forEach((x, n) => { $('.svc__h', x).onclick = () => go(k === n ? -1 : n); });
    const at = () => ({ '#contable': 0, '#legal': 1, '#fiscal': 2, '#infraestructura': 3 })[location.hash], jump = (b) => { const h = at(); if (h === undefined) return; go(h); setTimeout(() => { if (small.matches) pn[h].scrollIntoView({ block: 'start', behavior: b }); else to(h, b); }, small.matches ? 560 : 60); };
    go(0); jump('instant'); $$('.fx-four a').forEach(a => { a.onclick = e => { e.preventDefault(); history.replaceState(null, '', a.hash); jump(reduce ? 'auto' : 'smooth'); }; });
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
    new IntersectionObserver(e => { if (e[0].isIntersecting) areas.classList.remove('is-hold'); else areas.classList.add('is-hold'); }, { threshold: .2 }).observe(areas);
    go(0);
  }

  /* ---------- Foto que crece / palabras a todo el ancho ---------- */
  $$('.grow').forEach(g => g.addEventListener('progress', e => { const p = Math.min(1, e.detail / .75); $('.grow__pin', g).style.setProperty('--g', (p * p * (3 - 2 * p)).toFixed(4)); }));
  const fit = () => $$('.word__l').forEach(l => { const s = l.firstElementChild; l.style.fontSize = '100px'; l.style.fontSize = (100 * l.clientWidth / s.offsetWidth * .995).toFixed(2) + 'px'; });
  if ($('.word__l')) { fit(); document.fonts && document.fonts.ready.then(fit); addEventListener('resize', fit); }

  /* ---------- Carrusel, directorio ---------- */
  $$('[data-car]').forEach(c => { const t = $('.car__t', c), step = (d) => { const m = t.scrollWidth - t.clientWidth, w = t.children[0].offsetWidth + 20; let to = t.scrollLeft + d * w; if (d > 0 && t.scrollLeft > m - 10) to = 0; t.scrollTo({ left: to, behavior: 'smooth' }); }; let hold = false; $('[data-l]', c).onclick = () => step(-1); $('[data-r]', c).onclick = () => step(1); c.onpointerenter = () => { hold = true; }; c.onpointerleave = () => { hold = false; }; if (!reduce) setInterval(() => { const r = c.getBoundingClientRect(); if (!hold && r.top < innerHeight && r.bottom > 0) step(1); }, 3800); });
  const dir = $('.dir');
  if (dir) { const pk = $('.dir__peek', dir); $$('a', dir).forEach(a => { a.onmouseenter = () => { pk.style.backgroundImage = 'url("' + a.dataset.img + '")'; pk.style.top = (a.offsetTop + a.offsetHeight / 2 - 156) + 'px'; pk.classList.add('is-on'); }; }); dir.onmouseleave = () => pk.classList.remove('is-on'); }

  /* ---------- Visor de fotos ---------- */
  let md, back;
  const viewer = (title, logo, list, start) => {
    back = document.activeElement; let i = start || 0, timer;
    document.body.insertAdjacentHTML('beforeend', '<div class="modal" role="dialog" aria-modal="true" aria-label="' + title + '"><div class="modal__h">' + (logo ? '<img src="' + logo + '" alt="">' : '') + '<h2>' + title + '</h2><button class="round" data-x aria-label="Cerrar">' + icon('x') + '</button></div><div class="modal__s"><img alt="' + title + '">' + (list.length > 1 ? '<button class="round" data-p aria-label="Anterior">' + icon('left') + '</button><button class="round" data-n aria-label="Siguiente">' + icon('arrow') + '</button>' : '') + '</div><div class="modal__t">' + (list.length > 1 ? list.map((s, k) => '<button aria-label="Foto ' + (k + 1) + '"><img loading="lazy" src="' + s + '" alt=""></button>').join('') : '') + '</div></div>');
    md = $('.modal'); const th = $$('.modal__t button', md);
    const go = (k) => { i = (k + list.length) % list.length; const old = $('.modal__s > img', md), n = old.cloneNode(); n.src = list[i]; old.replaceWith(n); th.forEach((t, j) => t.classList.toggle('is-on', j === i)); if (th[i]) th[i].parentElement.scrollTo({ left: th[i].offsetLeft - th[i].parentElement.clientWidth / 2, behavior: 'smooth' }); };
    const close = () => { removeEventListener('keydown', key); document.documentElement.style.overflow = ''; md.remove(); md = null; if (location.hash) history.replaceState(null, '', location.pathname + location.search); back && back.focus(); };
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'Tab') { const b = $$('button', md), k = b.indexOf(document.activeElement); e.preventDefault(); b[(k + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus(); } };
    addEventListener('keydown', key); $('[data-x]', md).onclick = close; md.onclick = e => { if (e.target.matches('.modal, .modal__s')) close(); };
    if (th.length) { $('[data-p]', md).onclick = () => go(i - 1); $('[data-n]', md).onclick = () => go(i + 1); th.forEach((t, k) => { t.onclick = () => go(k); }); }
    let sx; $('.modal__s', md).addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); $('.modal__s', md).addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); });
    document.documentElement.style.overflow = 'hidden'; go(i); requestAnimationFrame(() => md && md.classList.add('is-open')); $('[data-x]', md).focus();
  };
  const openCondo = (s) => { const c = AL.CONDOS.find(x => x[0] === s); if (!c) return; viewer(c[1], c[3] ? 'assets/logos/' + s + '.webp' : '', c[3] ? Array.from({ length: c[3] }, (_, i) => 'assets/condominios/' + s + '-' + (i + 1) + '.webp') : ['assets/logos/' + s + '.webp']); if (page === 'condominios') history.replaceState(null, '', '#' + s); };
  document.addEventListener('click', e => { const c = e.target.closest('[data-condo]'); if (c) openCondo(c.dataset.condo); const g = e.target.closest('[data-gal] button'); if (g) { const b = $$('button', g.parentElement); viewer('Nuestras oficinas', '', b.map(x => $('img', x).src), b.indexOf(g)); } });
  if (page === 'condominios') { const h = () => { if (location.hash && !md) openCondo(location.hash.slice(1)); }; h(); addEventListener('hashchange', h); }

  /* ---------- Formularios → WhatsApp o correo (sin servidor) ---------- */
  $$('form[data-asunto]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const m = [...new FormData(f)].filter(x => String(x[1]).trim()).map(x => x[0] + ': ' + x[1]).join('\n');
    if (e.submitter && e.submitter.value === 'correo') location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent(f.dataset.asunto) + '&body=' + encodeURIComponent(m);
    else window.open(AL.wa(f.dataset.asunto + '\n' + m), '_blank', 'noopener');
  }));

  /* ---------- Títulos: cada palabra sube desde su renglón ---------- */
  if (!reduce) $$('h2.title, .sub h1').forEach(h => {
    let k = 0; const cut = (n) => [...n.childNodes].forEach(c => { if (c.nodeType === 1) return cut(c); if (c.nodeType !== 3 || !c.textContent.trim()) return; const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w); const o = document.createElement('span'), i = document.createElement('span'); o.className = 'w'; i.style.setProperty('--k', k++); i.textContent = w; o.append(i); f.append(o); }); c.replaceWith(f); });
    cut(h); h.removeAttribute('data-reveal'); h.classList.add('words');
  });

  /* ---------- Reveal + contadores ---------- */
  $$('[data-stagger]').forEach(g => [...g.children].forEach((c, i) => { c.setAttribute('data-reveal', c.dataset.reveal || ''); c.style.setProperty('--d', i * 90 + 'ms'); }));
  const count = (el) => { const to = +el.dataset.count, t0 = performance.now(), pre = el.dataset.pre || ''; const f = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / 1600)); el.textContent = pre + Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('es-MX', { useGrouping: 'always' }); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('is-in'); if (e.target.dataset.count && !reduce) count(e.target); }), { threshold: .12 });
  $$('[data-reveal], [data-count], .floors, .blue, .words').forEach(e => io.observe(e));
  onScroll();
})();
