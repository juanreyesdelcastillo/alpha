/* Piezas nuestras montadas sobre el sitio del jefe: áreas comunes, mapa, carrusel,
   "¿A qué piso vas?" y "Camino al éxito". Lee la misma lista: window.ALPHA_CONDOS (js/condominios.js). */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DATA = (window.ALPHA_CONDOS || []).map(([s, n, c, f]) => ({ s, n, c, f }));
  const CIU = {
    playa: { n: 'Playa del Carmen', img: 'assets/condominios/bali-mallorca-2.webp' },
    merida: { n: 'Mérida', img: 'assets/condominios/la-rejoyada-3.webp' },
    tulum: { n: 'Tulum', img: 'assets/condominios/mistiq-gardens-2.webp' },
    cancun: { n: 'Cancún', img: 'assets/condominios/midtown-3.webp' }
  };
  const seen = (el, fn, th = .3) => new IntersectionObserver(e => fn(e[0].isIntersecting), { threshold: th }).observe(el);

  /* a) Áreas comunes */
  const areas = $('.x-areas');
  if (areas) {
    const a = $$('.x-area', areas); let i = 0;
    const go = k => { i = k; a.forEach((x, j) => { x.classList.toggle('on', j === k); x.setAttribute('aria-expanded', j === k); }); };
    const hover = matchMedia('(hover: hover)').matches;
    a.forEach((x, k) => { x.onclick = x.onfocus = () => { if (i !== k) go(k); }; if (hover) x.onmouseenter = x.onfocus; $('.x-area__bar', x).addEventListener('animationend', () => { if (!reduce) go((i + 1) % a.length); }); });
    if (hover) { areas.onmouseenter = () => areas.classList.add('hold'); areas.onmouseleave = () => areas.classList.remove('hold'); }
    seen(areas, v => areas.classList.toggle('hold', !v), .2); go(0);
  }

  /* b) Mapa: se acerca solo, una vez, al aparecer en pantalla */
  const mp = $('#mapa');
  if (mp && window.AL && AL.MAPA) {
    const M = AL.MAPA, keys = Object.keys(CIU), off = { playa: [18, 7], merida: [0, -24, 'middle'], tulum: [18, 14], cancun: [18, 5] };
    mp.innerHTML = '<svg role="group" aria-label="Mapa de México"><g class="mx mx--v">' + M.vec.map(p => '<path d="' + p + '"/>').join('') + '</g><g class="mx">' + M.mx.map(p => '<path d="' + p + '"/>').join('') + '</g><g class="mx mx--on">' + M.on.map(p => '<path d="' + p + '"/>').join('') + '</g>' +
      keys.map(k => { const c = M.c[k], o = off[k]; return '<g class="x-c" tabindex="0" role="button" data-k="' + k + '" aria-label="' + CIU[k].n + '"><circle class="hit" cx="' + c[0] + '" cy="' + c[1] + '" r="30"/><circle class="pul" cx="' + c[0] + '" cy="' + c[1] + '" r="10"/><circle class="dot" cx="' + c[0] + '" cy="' + c[1] + '" r="9"/><text x="' + (c[0] + o[0]) + '" y="' + (c[1] + o[1]) + '" text-anchor="' + (o[2] || 'start') + '">' + CIU[k].n + '</text></g>'; }).join('') + '</svg>';
    const bar = $('.x-mapa__b'); bar.innerHTML = keys.map(k => '<button type="button">' + CIU[k].n + '</button>').join('');
    const cs = $$('.x-c', mp), bs = $$('button', bar), out = $('.x-mapa__i'), box = $('.x-mapa'), svg = $('svg', mp); let i = -1, hold = false, vis = false, t = reduce ? 1 : 0, started = reduce;
    const go = n => {
      i = n; const k = keys[n], l = DATA.filter(d => d.c === k);
      cs.forEach((x, j) => x.classList.toggle('on', j === n)); bs.forEach((x, j) => x.setAttribute('aria-pressed', j === n));
      out.innerHTML = '<div class="x-mapa__f"><img src="' + CIU[k].img + '" alt=""><div><strong>' + CIU[k].n + '</strong><span>' + l.length + (l.length === 1 ? ' condominio' : ' condominios') + '</span></div></div><div class="x-mapa__l">' + l.slice(0, l.length > 4 ? 3 : 4).map(d => '<a href="condominios.html#' + k + '" title="' + d.n + '"><img src="assets/logos/' + d.s + '.webp" alt="' + d.n + '" loading="lazy"></a>').join('') + (l.length > 4 ? '<a class="more" href="condominios.html#' + k + '" aria-label="Ver los ' + l.length + ' condominios de ' + CIU[k].n + '">+' + (l.length - 3) + '</a>' : '') + '</div>';
    };
    const frame = p => {
      const e = p * p * (3 - 2 * p), r = mp.clientWidth / mp.clientHeight, w0 = Math.max(4600, 3050 * r), w1 = Math.max(1000, 660 * r), w = w0 * Math.pow(w1 / w0, e), f = (w - w1) / (w0 - w1), cx = 560 + (-1300 - 560) * f, cy = 300 + (-250 - 300) * f, h = w / r;
      svg.setAttribute('viewBox', [cx - w / 2, cy - h / 2, w, h].map(v => v.toFixed(1)).join(' ')); mp.classList.toggle('near', e > .75);
    };
    const zoom = () => { const t0 = performance.now(); const f = n => { t = Math.min(1, (n - t0) / 2200); frame(t); if (t < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    cs.forEach((g, n) => { g.onclick = g.onmouseenter = () => { if (i !== n) go(n); }; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(n); } }; });
    bs.forEach((x, n) => { x.onclick = () => go(n); });
    box.onpointerenter = () => { hold = true; }; box.onpointerleave = e => { if (e.pointerType === 'mouse') hold = false; }; box.addEventListener('focusin', () => { hold = true; });
    frame(t); go(0); addEventListener('resize', () => frame(t));
    seen(mp, v => { vis = v; if (v && !started) { started = true; zoom(); } }, .35);
    if (!reduce) setInterval(() => { if (!hold && vis && t >= 1) go((i + 1) % keys.length); }, 3600);
  }

  /* c) Carrusel de clientes: mismas tarjetas .cc y mismo visor del jefe */
  const car = $('#car');
  if (car) {
    const pick = ['mistiq-gardens', 'lirium', 'prana', 'midtown', 'menesse', 'la-rejoyada', 'bali-mallorca', 'naab', 'capri', 'palmara'];
    car.innerHTML = pick.map(s => DATA.find(d => d.s === s)).filter(Boolean).map(d => `<button class="cc" data-s="${d.s}"><span class="ft"><img src="assets/condominios/mini/${d.s}.webp" alt="" loading="lazy"><span class="badge"><img src="assets/logos/${d.s}.webp" alt="" loading="lazy"></span><span class="ver">Ver galería</span></span><b>${d.n}</b><small>${CIU[d.c].n}</small></button>`).join('');
    const sec = car.closest('section'), step = d => { const m = car.scrollWidth - car.clientWidth, w = car.children[0].offsetWidth + 18; let to = car.scrollLeft + d * w; if (d > 0 && car.scrollLeft > m - 10) to = 0; car.scrollTo({ left: to, behavior: 'smooth' }); };
    let hold = false, vis = false; $('[data-l]', sec).onclick = () => step(-1); $('[data-r]', sec).onclick = () => step(1);
    sec.onpointerenter = () => { hold = true; }; sec.onpointerleave = () => { hold = false; }; seen(sec, v => { vis = v; }, .3);
    if (!reduce) setInterval(() => { if (!hold && vis && !$('#visor')?.open) step(1); }, 3800);
  }

  /* d) ¿A qué piso vas? — foto que asoma al pasar */
  const dir = $('.x-dir');
  if (dir) { const pk = $('.x-peek', dir); $$('a', dir).forEach(a => { a.onmouseenter = () => { pk.style.backgroundImage = 'url("' + a.dataset.img + '")'; pk.style.top = (a.offsetTop + a.offsetHeight / 2 - 137) + 'px'; pk.classList.add('on'); }; }); dir.onmouseleave = () => pk.classList.remove('on'); }

  /* f) Camino al éxito: botones; avanza solo mientras está en pantalla */
  const cam = $('.x-cam');
  if (cam) {
    $('.x-tower', cam).innerHTML = Array.from({ length: 7 }, () => '<i>' + Array.from({ length: 8 }, (_, j) => '<s style="--j:' + j + '"></s>').join('') + '</i>').join('');
    const fl = $$('.x-tower i', cam), txt = $$('.x-cam__src p', cam), out = $('.x-cam__txt', cam), nav = $('.x-pasos', cam); let k = 0, hold = false, vis = false;
    nav.innerHTML = txt.map((_, i) => '<button type="button" aria-label="Objetivo ' + (i + 1) + ' de ' + txt.length + '">' + (i + 1) + '</button>').join('');
    const bt = $$('button', nav);
    const go = n => { k = (n + txt.length) % txt.length; fl.forEach((x, i) => { x.classList.toggle('on', i <= k); x.classList.toggle('now', i === k); }); bt.forEach((b, i) => i === k ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); out.textContent = txt[k].textContent; out.style.animation = 'none'; void out.offsetWidth; out.style.animation = ''; };
    bt.forEach((b, i) => { b.onclick = () => { hold = true; go(i); }; });
    $('[data-l]', cam).onclick = () => { hold = true; go(k - 1); }; $('[data-r]', cam).onclick = () => { hold = true; go(k + 1); };
    seen(cam, v => { vis = v; }, .4); go(0);
    if (!reduce) setInterval(() => { if (vis && !hold) go(k + 1); }, 4800);
  }
})();
