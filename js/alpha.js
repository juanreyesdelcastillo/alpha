/* Alpha Administración — comportamiento compartido por todas las páginas */
(() => {
  const WA = '529993944671';
  const waLink = (m) => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(m || 'Hola Alpha Administración, me gustaría recibir información.');
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (t) => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CIU = { merida: 'Mérida', cancun: 'Cancún', playa: 'Playa del Carmen', tulum: 'Tulum' };
  const DATA = (window.ALPHA_CONDOS || []).map(([s, n, c, f]) => ({ s, n, c, f }));

  const bindWa = (root = document) => $$('.js-wa', root).forEach(a => { a.href = waLink(a.dataset.msg); a.target = '_blank'; a.rel = 'noopener'; });
  bindWa();
  const y = $('#y'); if (y) y.textContent = new Date().getFullYear();

  // Página activa en el menú
  const here = (location.pathname.split('/').pop() || 'index.html');
  $$('#menu a').forEach(a => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });

  // Cortina de entrada: solo la primera vez en la sesión
  const cortina = $('.cortina');
  let visto = false; try { visto = sessionStorage.getItem('alpha-intro') === '1'; sessionStorage.setItem('alpha-intro', '1'); } catch (e) { visto = true; }
  const arranca = () => document.documentElement.classList.add('ready');
  if (cortina && !visto && !reduce) {
    cortina.classList.add('on');
    setTimeout(() => cortina.classList.add('out'), 650);
    setTimeout(arranca, 900);
    setTimeout(() => cortina.remove(), 1900);
  } else { cortina && cortina.remove(); setTimeout(arranca, 120); }
  setTimeout(arranca, 2500); // respaldo: nunca dejar la página sin mostrarse

  // Banda de logos
  const mq = $('#mq');
  if (mq) { const h = DATA.map(d => `<a href="condominios.html#${esc(d.c)}" title="${esc(d.n)}"><img src="assets/logos/${esc(d.s)}.webp" alt="${esc(d.n)}" loading="lazy"></a>`).join(''); mq.innerHTML = h + h.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"'); }

  // Encabezado, botón flotante, parallax y avance del método
  const top = $('#top'), flot = $('.wa-flot'), foto = $('.hero-foto'), pasos = $('.pasos'), pasoEls = $$('.paso'), prog = $('.progreso'), sedes = $$('.sede-head img');
  const onScroll = () => {
    const sy = scrollY;
    top.classList.toggle('solid', sy > 40);
    if (flot) flot.classList.toggle('show', sy > innerHeight * .6);
    if (foto && !reduce && sy < innerHeight) foto.style.backgroundPositionY = 'calc(50% + ' + (sy * .18) + 'px)';
    if (prog) prog.style.transform = 'scaleX(' + Math.min(1, sy / Math.max(1, document.documentElement.scrollHeight - innerHeight)) + ')';
    if (!reduce) sedes.forEach(im => { const r = im.parentNode.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) im.style.transform = 'translateY(' + ((r.top - innerHeight / 2) * -.12) + 'px) scale(1.15)'; });
    if (pasos) {
      const r = pasos.getBoundingClientRect(), start = innerHeight * .8, end = innerHeight * .35;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      pasos.style.setProperty('--avance', (p * 100) + '%');
      pasoEls.forEach((el, i) => el.classList.toggle('on', p >= i / (pasoEls.length - 1) - .02));
    }
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Menú móvil
  const burger = $('.burger');
  if (burger) {
    burger.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); });
    $$('#menu a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', false); }));
  }

  // Revelado y contadores
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv,.wipe').forEach(el => io.observe(el));
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    const el = e.target, n = +el.dataset.n, pre = el.dataset.pre || '';
    if (reduce) return;
    const t0 = performance.now(), d = 1400;
    const step = t => { const k = Math.min(1, (t - t0) / d), v = Math.round(n * (1 - Math.pow(1 - k, 3))); el.textContent = pre + v.toLocaleString('en-US'); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-n]').forEach(el => co.observe(el));

  // Conteos por ciudad en cualquier página (data-cuenta="merida")
  $$('[data-cuenta]').forEach(el => { const n = DATA.filter(d => d.c === el.dataset.cuenta).length; el.textContent = n + (n === 1 ? ' condominio' : ' condominios'); });
  $$('[data-logos]').forEach(el => { el.innerHTML = DATA.filter(d => d.c === el.dataset.logos).slice(0, 4).map(d => `<img src="assets/logos/${esc(d.s)}.webp" alt="" loading="lazy">`).join(''); });

  // Directorio por ciudad (condominios.html)
  const dir = $('#directorio');
  if (dir) {
    const order = ['merida', 'cancun', 'playa', 'tulum'];
    const card = (d, i) => d.f
      ? `<button class="cc" data-s="${esc(d.s)}" style="animation-delay:${Math.min(i, 12) * 30}ms"><span class="ft"><img src="assets/condominios/mini/${esc(d.s)}.webp" onerror="this.src='assets/condominios/${esc(d.s)}-1.webp'" alt="" loading="lazy"><span class="badge"><img src="assets/logos/${esc(d.s)}.webp" alt="" loading="lazy"></span><span class="ver">Ver galería</span></span><b>${esc(d.n)}</b><small>${CIU[d.c]}</small></button>`
      : `<button class="cc solo" data-s="${esc(d.s)}" style="animation-delay:${Math.min(i, 12) * 30}ms"><span class="ft"><img src="assets/logos/${esc(d.s)}.webp" alt="" loading="lazy"></span><b>${esc(d.n)}</b><small>${CIU[d.c]}</small></button>`;
    const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const render = (q = '') => {
      let total = 0;
      order.forEach(k => {
        const sec = $('#' + k), grid = $('.cgrid', sec);
        const list = DATA.filter(d => d.c === k && (!q || norm(d.n).includes(q)));
        total += list.length;
        sec.hidden = !list.length;
        grid.innerHTML = list.map(card).join('');
      });
      $('#vacio').hidden = total > 0;
    };
    render();
    const qi = $('#q');
    qi.addEventListener('input', () => render(norm(qi.value.trim())));
    $$('.barra .chip').forEach(c => { const k = c.getAttribute('href').slice(1); const sm = $('small', c); if (sm) sm.textContent = DATA.filter(d => d.c === k).length; });
  }

  // Visor de galería
  const visor = $('#visor');
  if (visor) {
    const vImg = $('#v-img'); let cur = null, idx = 0;
    const show = () => {
      const fotos = cur.f ? Array.from({ length: cur.f }, (_, i) => `assets/condominios/${cur.s}-${i + 1}.webp`) : [`assets/logos/${cur.s}.webp`];
      idx = (idx + fotos.length) % fotos.length;
      vImg.src = fotos[idx]; vImg.classList.toggle('solo', !cur.f);
      vImg.alt = cur.f ? `${cur.n}, foto ${idx + 1} de ${fotos.length}` : `Logotipo de ${cur.n}`;
      $('#v-cnt').textContent = cur.f ? `${idx + 1} / ${fotos.length}` : 'Galería en preparación';
      $$('.nav-v', visor).forEach(b => b.hidden = !cur.f || cur.f < 2);
    };
    const open = (s) => {
      cur = DATA.find(d => d.s === s); if (!cur) return; idx = 0;
      $('#v-logo').src = `assets/logos/${cur.s}.webp`; $('#v-n').textContent = cur.n; $('#v-c').textContent = CIU[cur.c];
      $('#v-wa').href = waLink(`Hola Alpha Administración, vivo en ${cur.n} y quiero contactar a la administración.`);
      show(); visor.showModal();
    };
    document.addEventListener('click', e => { const b = e.target.closest('.cc'); if (b) open(b.dataset.s); });
    $('#v-x').onclick = () => visor.close();
    $('#v-prev').onclick = () => { idx--; show(); };
    $('#v-next').onclick = () => { idx++; show(); };
    visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
    visor.addEventListener('keydown', e => { if (!cur || !cur.f) return; if (e.key === 'ArrowLeft') { idx--; show(); } if (e.key === 'ArrowRight') { idx++; show(); } });
  }

  // Testimonios: solo con reseñas reales
  const T = window.ALPHA_TESTIMONIOS || [], ts = $('#testimonios');
  if (ts && T.length) {
    ts.hidden = false;
    $('#testi').innerHTML = T.map(t => `<blockquote><p>${esc(t.t)}</p><cite>${esc(t.n)}${t.c ? ', ' + esc(t.c) : ''}</cite></blockquote>`).join('');
  }

  // Formulario → WhatsApp
  const form = $('#form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const f = form.elements; let ok = true;
    ['n', 'c'].forEach(k => { const i = f[k], err = i.nextElementSibling; const bad = !i.value.trim(); err.textContent = bad ? (k === 'n' ? 'Escribe tu nombre.' : 'Escribe el nombre de tu condominio.') : ''; if (bad && ok) { i.focus(); ok = false; } });
    if (!ok) return;
    const m = `Hola Alpha Administración.\nSoy ${f.n.value.trim()} (${f.r.value}).\nCondominio: ${f.c.value.trim()}, ${f.ci.value}.` + (f.m.value.trim() ? `\n\n${f.m.value.trim()}` : '');
    const a = $('#form-wa'); a.href = waLink(m); a.click();
  });
})();
