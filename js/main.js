/* Rad Kaffee · prueba de moodboard: intro, hero B y la guía de cafés */
(() => {
  const D = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const plata = n => '$' + n.toLocaleString('es-AR');
  const ajustar = (el, max, min) => { el.style.fontSize = ''; let f = parseFloat(getComputedStyle(el).fontSize); const top = max || f; f = top; el.style.fontSize = f + 'px'; while (el.scrollWidth > el.clientWidth + 1 && f > min) { f -= 1; el.style.fontSize = f + 'px'; } };

  /* colores de la guía (sacados del PDF) */
  const C = { shot: '#4C2C1C', leche: '#F5EBC4', agua: '#A4DCD7', gin: '#FFFEE8', miel: '#CE9037', whisky: '#C9663A', choco: '#321F17' };
  const claro = c => [C.leche, C.agua, C.gin].includes(c);

  /* formas de vaso: borde, interior (para recortar las capas), fondo y tope del líquido */
  const FORMAS = {
    vaso: { borde: 'M38 30 L58 168 Q62 182 76 182 L124 182 Q138 182 142 168 L162 30', interior: 'M44 30 L63 166 Q66 176 77 176 L123 176 Q134 176 137 166 L156 30Z', abajo: 176, arriba: 30,
      brillo: ['M50 44 L53 66', 'M150 120 L148 136', 'M90 182.5 L100 182.5'] },
    taza: { borde: 'M30 62 L48 168 Q52 184 70 184 L130 184 Q148 184 152 168 L170 62', interior: 'M36 62 L53 166 Q57 178 71 178 L129 178 Q143 178 147 166 L164 62Z', abajo: 178, arriba: 62,
      asa: 'M163 74 L193 74 Q199 74 198 81 L193 112 Q192 119 185 119 L156 119Z', brillo: ['M40 80 L43 98', 'M95 184.5 L105 184.5', 'M182 84 L180 96'] },
    copa: { borde: 'M56 24 Q40 70 36 112 Q32 178 100 184 Q168 178 164 112 Q160 70 144 24', interior: 'M61 24 Q46 70 42 112 Q39 172 100 177 Q161 172 158 112 Q154 70 139 24Z', abajo: 177, arriba: 24,
      brillo: ['M48 80 Q45 92 44 104', 'M94 184.5 L106 184.5'] },
    llevar: { borde: 'M58 36 L70 186 L130 186 L142 36', interior: 'M63 36 L74 181 L126 181 L137 36Z', abajo: 181, arriba: 36, tapa: true, brillo: ['M66 60 L68 80'] },
  };

  /* la guía, tal cual la carta (precios del PDF del Linktree) */
  const LECHE = ['Leche regular', 'Leche vegetal'];
  const GUIA = [
    { id: 'corto', n: 'Doble espresso corto', c: 'Corto', f: 'vaso', p: 4600, r: 'doble espresso', o: 'Se sirve sin leche', capas: [['2 shots', C.shot, .5]] },
    { id: 'lungo', n: 'Doble espresso lungo', c: 'Lungo', f: 'vaso', p: 4600, r: 'doble espresso + agua', o: 'Se sirve sin leche', capas: [['2 shots', C.shot, .44], ['agua', C.agua, .38]] },
    { id: 'cortado', n: 'Cortado fuerte', c: 'Cortado', f: 'vaso', p: 5400, r: 'doble espresso + leche', o: LECHE, capas: [['2 shots', C.shot, .48], ['leche', C.leche, .36, 1]] },
    { id: 'vahala', n: 'Vahala', c: 'Vahala', f: 'vaso', p: 6200, r: 'doble espresso + gin + miel', o: 'Se sirve sin leche', capas: [['miel', C.miel, .16], ['gin', C.gin, .22], ['2 shots', C.shot, .32]] },
    { id: 'mcgregor', n: 'Mc Gregor', c: 'Mc Gregor', f: 'vaso', p: 6500, r: 'doble espresso + whisky + miel', o: 'Se sirve sin leche', capas: [['miel', C.miel, .16], ['whisky', C.whisky, .22], ['2 shots', C.shot, .32]] },
    { id: 'americano', n: 'Americano filtrado', c: 'Americano', f: 'taza', p: 5600, r: 'filtrado, con el método a elección', o: 'Método a elección en la barra', capas: [['filtrado', C.shot, .9]] },
    { id: 'capuccino', n: 'Capuccino', c: 'Capuccino', f: 'taza', p: 5600, r: 'espresso + leche cremosa', o: LECHE, capas: [['1 shot', C.shot, .2], ['leche', C.leche, .62, 1]] },
    { id: 'flat-white', n: 'Flat white', c: 'Flat white', f: 'taza', p: 5600, r: 'doble espresso + leche cremosa', o: LECHE, capas: [['2 shots', C.shot, .3], ['leche', C.leche, .52, 1]] },
    { id: 'moca', n: 'Moca', c: 'Moca', f: 'taza', p: 6000, r: 'espresso + leche + chocolate (o choco blanco)', o: LECHE, capas: [['chocolate', C.choco, .2], ['1 shot', C.shot, .2], ['leche', C.leche, .44, 1]] },
    { id: 'soft', n: 'Café soft', c: 'Soft', f: 'taza', p: 6000, r: 'espresso + leche + caramelo o DDL', o: LECHE, capas: [['caramelo/DDL', C.whisky, .2], ['1 shot', C.shot, .2], ['leche', C.leche, .44, 1]] },
    { id: 'chocomarley', n: 'Chocomarley', c: 'Chocomarley', f: 'taza', p: 6500, r: 'espresso + choco + pimienta jamaica', o: LECHE, capas: [['chocolate', C.choco, .2], ['1 shot', C.shot, .2], ['leche', C.leche, .44, 1]], pimienta: 1 },
    { id: 'submarino', n: 'Submarino', c: 'Submarino', f: 'copa', p: 5800, r: 'leche cremosa + chocolate', o: LECHE, capas: [['leche', C.leche, .8, 1]], barra: 1 },
    { id: 'latte', n: 'Latte', c: 'Latte', f: 'copa', p: 6500, r: 'espresso + leche cremosa', o: LECHE, capas: [['1 shot', C.shot, .2], ['leche', C.leche, .62, 1]] },
    { id: 'take-away', n: 'Café take away', c: 'Take away', f: 'llevar', p: 5800, r: '1 o 2 shots + leche regular o vegetal', o: [['Chico', 5800], ['Grande', 6200]], capas: [['1 o 2 shots', C.shot, .24], ['leche', C.leche, .56, 1]] },
  ];

  const el = (tag, at = {}, padre) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (padre) padre.appendChild(e); return e; };
  let uid = 0;

  /* dibuja un vaso de la guía con sus capas. conTexto: etiquetas dentro de cada capa (como la carta) */
  function dibujar(svg, cafe, { conTexto = true, demora = 0 } = {}) {
    svg.textContent = '';
    const F = FORMAS[cafe.f], id = 'rk' + (++uid), H = F.abajo - F.arriba;
    const defs = el('defs', {}, svg); el('path', { d: F.interior }, el('clipPath', { id }, defs));
    if (F.asa) el('path', { class: 'asa', d: F.asa }, svg);
    const g = el('g', { 'clip-path': `url(#${id})` }, svg);
    let y = F.abajo;
    cafe.capas.forEach(([nom, col, fr, espuma], i) => {
      const h = H * fr, top = y - h;
      const cg = el('g', { class: 'capa', style: `transform-origin: 100px ${F.abajo}px; transition-delay: ${demora + i * 380}ms` }, g);
      el('rect', { x: 0, y: top, width: 200, height: h + 2, fill: col }, cg);
      if (espuma) for (let x = 6; x < 200; x += 13) el('circle', { cx: x, cy: top + 1, r: 6 + (x % 3), fill: col }, cg);
      if (cafe.pimienta && espuma) for (let x = 70; x < 135; x += 9) el('circle', { cx: x, cy: top - 9 - (x % 4), r: 1.6, fill: C.choco }, cg);
      if (conTexto && h > 15) { const t = el('text', { x: cafe.barra ? 132 : 100, y: top + h / 2 + 1, fill: claro(col) ? '#3a2a20' : '#fff' }, cg); t.textContent = nom; }
      y = top;
    });
    if (cafe.barra) { // la barra de chocolate del submarino
      const bg = el('g', { class: 'capa', style: `transform-origin: 100px ${F.abajo}px; transition-delay: ${demora + 380}ms` }, svg);
      const b = el('g', { transform: 'rotate(-22 86 104)' }, bg);
      el('rect', { x: 74, y: 42, width: 22, height: 128, rx: 2, fill: C.choco }, b);
      if (conTexto) { const t = el('text', { x: 85, y: 106, fill: '#F5EBC4', transform: 'rotate(90 85 106)', style: 'font-size:10px;letter-spacing:.18em' }, b); t.textContent = 'CHOCOLATE'; }
    }
    el('path', { class: 'borde', d: F.borde }, svg);
    if (F.tapa) { el('rect', { class: 'tapa', x: 50, y: 16, width: 100, height: 16, rx: 7 }, svg); el('rect', { class: 'tapa', x: 55, y: 28, width: 90, height: 9, rx: 2 }, svg); }
    (F.brillo || []).forEach(d => el('path', { class: 'brillo', d }, svg));
    return svg;
  }

  function vacia(svg) {
    svg.textContent = '';
    const F = FORMAS.vaso;
    const g = el('g', { class: 'vacia' }, svg);
    el('path', { class: 'punteo', d: 'M60 120 L138 120' }, g);
    const t = el('text', { x: 100, y: 108 }, g); t.textContent = 'Tu café';
    el('path', { class: 'borde', d: F.borde }, svg);
    F.brillo.forEach(d => el('path', { class: 'brillo', d }, svg));
  }

  /* ---------- la guía ---------- */
  const taller = $('.taller'), taza = $('.taza'), chorro = $('.chorro'), ficha = $('.ficha'), estante = $('.estante');
  let actual = -1, timers = [], pedidos = {};
  vacia(taza);

  GUIA.forEach((cafe, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'vaso'; b.setAttribute('role', 'option'); b.setAttribute('aria-selected', 'false');
    b.setAttribute('aria-label', `${cafe.n}, ${plata(cafe.p)}`);
    const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 200 200'); s.setAttribute('aria-hidden', 'true');
    dibujar(s, cafe, { conTexto: false });
    s.querySelectorAll('.capa').forEach((c, k) => c.style.setProperty('--d', i * 70 + k * 120));
    s.querySelectorAll('.capa').forEach(c => { c.style.transitionDelay = ''; });
    const sp = document.createElement('span'); sp.textContent = cafe.c;
    b.append(s, sp); b.addEventListener('click', () => { if (!arrastroEstante) elegir(i); });
    estante.appendChild(b);
  });

  function opciones(cafe) {
    const box = $('.ficha__opc', ficha); box.textContent = '';
    if (typeof cafe.o === 'string') { const n = document.createElement('span'); n.className = 'nota'; n.textContent = cafe.o; box.appendChild(n); return; }
    cafe.o.forEach((o, k) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'chip';
      const nom = Array.isArray(o) ? o[0] : o; b.textContent = nom.replace('Leche ', '');
      b.dataset.v = Array.isArray(o) ? o[0].toLowerCase() : nom.replace('Leche ', '').toLowerCase();
      if (!Array.isArray(o)) b.setAttribute('aria-label', nom);
      b.setAttribute('aria-pressed', k === 0 ? 'true' : 'false');
      b.addEventListener('click', () => {
        $$('.chip', box).forEach(c => c.setAttribute('aria-pressed', c === b ? 'true' : 'false'));
        if (Array.isArray(o)) $('.ficha__precio', ficha).textContent = plata(o[1]);
      });
      box.appendChild(b);
    });
  }

  function elegir(i, dir) {
    i = (i + GUIA.length) % GUIA.length;
    if (i === actual) return;
    const lado = dir || (i > actual ? 1 : -1);
    actual = i; const cafe = GUIA[i];
    estante.classList.add('tocado');
    $$('.vaso', estante).forEach((v, k) => v.setAttribute('aria-selected', k === i ? 'true' : 'false'));
    const v = $$('.vaso', estante)[i];
    const er = estante.getBoundingClientRect(), vr = v.getBoundingClientRect();
    estante.scrollBy({ left: vr.left + vr.width / 2 - (er.left + er.width / 2), behavior: reduce ? 'auto' : 'smooth' });

    timers.forEach(clearTimeout); timers = [];
    taller.classList.remove('entra-izq', 'entra-der', 'listo'); void taller.offsetWidth;
    dibujar(taza, cafe); taza.classList.remove('servida');
    taller.classList.add(lado > 0 ? 'entra-der' : 'entra-izq');
    // se sirve capa por capa, con el chorro del color de cada una
    requestAnimationFrame(() => requestAnimationFrame(() => taza.classList.add('servida')));
    cafe.capas.forEach(([, col], k) => timers.push(setTimeout(() => {
      chorro.style.setProperty('--c', col); chorro.classList.remove('cae'); void chorro.offsetWidth; chorro.classList.add('cae');
    }, k * 380)));
    timers.push(setTimeout(() => taller.classList.add('listo'), cafe.capas.length * 380 + 360));

    ficha.classList.add('con-cafe');
    $('.ficha__num .n', ficha).textContent = `Nº ${String(i + 1).padStart(2, '0')} de ${GUIA.length} · la guía`;
    $('.ficha__cara--cafe .ficha__nom', ficha).textContent = cafe.n;

    $('.ficha__cara--cafe .ficha__rec', ficha).textContent = cafe.r;
    ajustar($('.ficha__cara--cafe .ficha__nom', ficha), 0, 20);
    if (getComputedStyle($('.ficha__cara--cafe .ficha__rec', ficha)).whiteSpace === 'nowrap') ajustar($('.ficha__cara--cafe .ficha__rec', ficha), 0, 13);
    $('.ficha__precio', ficha).textContent = plata(cafe.p);
    opciones(cafe);
    const n = pedidos[i] || 0, burbuja = $('.mas__n', ficha);
    burbuja.hidden = !n; burbuja.textContent = n;
  }

  $('.mas', ficha).addEventListener('click', (e) => {
    if (actual < 0) return;
    const cafe = GUIA[actual], chip = $('.chip[aria-pressed="true"]', ficha);
    const o = { origen: e.currentTarget };
    if (chip && Array.isArray(cafe.o) && Array.isArray(cafe.o[0])) o.variante = chip.dataset.v;
    else if (chip) o.opc = { leche: chip.dataset.v };
    const kit = window.radKit;
    if (kit && kit.carrito) kit.carrito.agregar(cafe.id, 1, o);
    pedidos[actual] = (pedidos[actual] || 0) + 1;
    const b = $('.mas__n', ficha); b.hidden = false; b.textContent = pedidos[actual];
  });
  $('.flecha--ant').addEventListener('click', () => elegir(actual < 0 ? GUIA.length - 1 : actual - 1, -1));
  $('.flecha--sig').addEventListener('click', () => elegir(actual + 1, 1));
  taller.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); elegir(actual + 1, 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); elegir(actual < 0 ? GUIA.length - 1 : actual - 1, -1); }
  });

  // deslizar la taza (dedo o mouse) para cambiar
  let px = null;
  taller.addEventListener('pointerdown', e => { px = e.clientX; taller.setPointerCapture(e.pointerId); });
  taller.addEventListener('pointerup', e => {
    if (px === null) return; const dx = e.clientX - px; px = null;
    if (Math.abs(dx) > 36) elegir(dx < 0 ? actual + 1 : (actual < 0 ? GUIA.length - 1 : actual - 1), dx < 0 ? 1 : -1);
    else if (actual < 0) elegir(0, 1);
  });
  taller.addEventListener('pointercancel', () => { px = null; });

  // arrastrar el estante con el mouse (fluido, sin agarrar imágenes)
  let arrastroEstante = false;
  (() => {
    let x0 = 0, s0 = 0, abajo = false, vel = 0, lx = 0, lt = 0, raf;
    estante.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; abajo = true; arrastroEstante = false; x0 = lx = e.clientX; lt = performance.now(); s0 = estante.scrollLeft; cancelAnimationFrame(raf); });
    addEventListener('pointermove', e => {
      if (!abajo) return; const dx = e.clientX - x0;
      if (Math.abs(dx) > 6) { arrastroEstante = true; estante.classList.add('arrastrando'); }
      if (arrastroEstante) { estante.scrollLeft = s0 - dx; const t = performance.now(); vel = (e.clientX - lx) / Math.max(1, t - lt); lx = e.clientX; lt = t; }
    });
    addEventListener('pointerup', () => {
      if (!abajo) return; abajo = false; estante.classList.remove('arrastrando');
      let v = vel * 16; const paso = () => { if (Math.abs(v) < .4) return; estante.scrollLeft -= v; v *= .92; raf = requestAnimationFrame(paso); };
      if (arrastroEstante) paso();
      setTimeout(() => { arrastroEstante = false; }, 0);
    });
    estante.addEventListener('dragstart', e => e.preventDefault());
  })();

  /* ---------- hero B: banda de fotos cortada al ritmo del rayo ---------- */
  {
    const cuadros = $$('.heroB .cuadro');
    cuadros.forEach((c, k) => {
      c.dataset.fotos.split(',').forEach((f, j) => {
        if (j === 0) return; // la primera ya viene en el HTML
        const im = new Image(); im.alt = ''; im.decoding = 'async';
        const ss = `img/${f}-640.webp 640w, img/${f}-1000.webp 1000w`;
        im.sizes = '(max-width: 760px) 330px, 33vw'; im.width = 1000; im.height = 1300;
        if (j === 0) { im.className = 'on'; im.srcset = ss; im.src = `img/${f}-640.webp`; if (k === 0) im.fetchPriority = 'high'; }
        else { im.dataset.srcset = ss; im.dataset.src = `img/${f}-640.webp`; }
        c.appendChild(im);
      });
    });
    addEventListener('load', () => setTimeout(() => $$('.heroB img[data-src]').forEach(im => { im.srcset = im.dataset.srcset; im.src = im.dataset.src; }), 300), { once: true });
    if (!reduce) {
      let t = 0;
      D._loop = () => setInterval(() => {
        const visibles = cuadros.filter(c => c.offsetParent);
        const c = visibles[t % visibles.length]; t++;
        if (!c) return;
        const ims = $$('img', c), k = ims.findIndex(x => x.classList.contains('on'));
        ims[k].classList.remove('on'); ims[(k + 1) % ims.length].classList.add('on');
        c.classList.remove('corte'); void c.offsetWidth; c.classList.add('corte');
      }, innerWidth < 761 ? 2200 : 900);
    }
  }

  /* ---------- arranque: espera fuentes y la primera foto, después abre ---------- */
  const heroSel = ['.heroB__top', '.heroB__l1', '.heroB__banda', '.heroB__l2', '.heroB__pie'];
  if (!reduce) heroSel.forEach((sel, k) => { const e = $(sel); if (e) { e.classList.add('sirve'); e.style.setProperty('--d', k * 110); } });
  const abrir = () => { D.classList.add('listo-pagina'); if (D._loop) setTimeout(D._loop, 600); };
  const fin = () => { D.classList.remove('con-intro'); abrir(); };
  if (D.classList.contains('con-intro')) {
    const corto = innerWidth < 700, t0 = performance.now();
    const primera = $('.heroB img.on');
    const foto = primera && primera.decode ? primera.decode().catch(() => {}) : Promise.resolve();
    Promise.race([Promise.all([document.fonts.ready, foto]), new Promise(r => setTimeout(r, 2600))])
      .then(() => setTimeout(fin, Math.max(0, (corto ? 1500 : 1820) - (performance.now() - t0))));
  } else abrir();

  /* entradas al hacer scroll (firma: suben como un nivel de líquido) */
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('visto'); io.unobserve(x.target); } }), { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach((e, i) => { if (!e.style.getPropertyValue('--d')) { const sib = [...e.parentElement.children].filter(x => x.classList.contains('rv')); e.style.setProperty('--d', Math.min(4, sib.indexOf(e)) * 90); } io.observe(e); });
  const ioEst = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { setTimeout(() => estante.classList.add('servido'), 250); setTimeout(() => { if (actual < 0) { elegir(3, 1); estante.classList.remove('tocado'); } }, 1100); ioEst.disconnect(); } }), { threshold: .3 });
  ioEst.observe(estante);

  /* pestañas: aparecen al pasar el hero */
  const heroEl = $('.heroB'); let rafT = 0;
  const tabs = () => { rafT = 0; D.classList.toggle('tabs-on', scrollY > heroEl.offsetHeight * 0.6); };
  addEventListener('scroll', () => { if (!rafT) rafT = requestAnimationFrame(tabs); }, { passive: true }); tabs();
  /* la píldora del panel se esconde en el hero y en la guía */
  const tapan = new Set();
  const ioPill = new IntersectionObserver(es => { es.forEach(x => x.isIntersecting ? tapan.add(x.target) : tapan.delete(x.target)); D.classList.toggle('pill-oculta', tapan.size > 0); }, { threshold: .25 });
  ioPill.observe($('.heroB')); ioPill.observe($('.guia')); if (innerWidth < 1024) ioPill.observe($('.carta__bloques'));

  /* carta: en el celu, un bloque por vez con las cintas y Anterior / Siguiente */
  const bloques = $$('.bloque'), cintas = $$('.cinta-tab');
  const celu = matchMedia('(max-width: 1023.98px)');
  const visiblesT = () => cintas.filter(c => c.offsetParent !== null || !celu.matches && !c.classList.contains('solo-celu'));
  let tActual = cintas[0];
  const verTab = (c, scroll) => {
    tActual = c;
    const b = +c.dataset.b, parte = c.dataset.parte;
    bloques.forEach((bl, k) => { bl.classList.toggle('is-on', k === b); if (k === b) bl.dataset.parte = parte; });
    cintas.forEach(x => x.setAttribute('aria-selected', x === c || (!celu.matches && x.dataset.b === c.dataset.b && !x.classList.contains('solo-celu')) ? 'true' : 'false'));
    c.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    if (scroll) $('.carta__cintas').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };
  cintas.forEach(c => c.addEventListener('click', () => verTab(c)));
  const cont = $('.carta__bloques');
  const fijarAlto = () => {
    cont.style.minHeight = '';
    const ant = tActual, vis = cintas.filter(c => celu.matches || !c.classList.contains('solo-celu'));
    let max = 0;
    vis.forEach(c => { const b = bloques[+c.dataset.b]; bloques.forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); b.dataset.parte = c.dataset.parte; b.style.animation = 'none'; max = Math.max(max, cont.offsetHeight); b.style.animation = ''; });
    const b = bloques[+ant.dataset.b]; bloques.forEach(x => x.classList.toggle('is-on', x === b)); b.dataset.parte = ant.dataset.parte;
    cont.style.minHeight = max + 'px';
  };
  let tAlto; const refijar = () => { clearTimeout(tAlto); tAlto = setTimeout(fijarAlto, 120); };
  document.addEventListener('kit:carta', refijar); addEventListener('resize', refijar); document.fonts && document.fonts.ready.then(refijar);
  const mover = (d) => { const v = visiblesT(); let i = v.indexOf(tActual); if (i < 0) i = v.findIndex(x => x.dataset.b === tActual.dataset.b); verTab(v[(i + d + v.length) % v.length], true); };
  $('.paso--ant').addEventListener('click', () => mover(-1));
  $('.paso--sig').addEventListener('click', () => mover(1));
  celu.addEventListener('change', () => { if (!celu.matches && tActual.classList.contains('solo-celu')) verTab(cintas.find(x => x.dataset.b === tActual.dataset.b)); });

  /* popup "avisame de la próxima" */
  const pop = $('#pop-avisame'); let volverA = null, sy = 0;
  const cerrarPop = () => { if (pop.hidden) return; pop.hidden = true; D.classList.remove('con-pop'); volverA && volverA.focus(); };
  $$('[data-abrir="avisame"]').forEach(b => b.addEventListener('click', () => { volverA = b; pop.hidden = false; D.classList.add('con-pop'); $('.pop__x', pop).focus(); }));
  $$('[data-cerrar]', pop).forEach(b => b.addEventListener('click', cerrarPop));
  addEventListener('keydown', e => { if (e.key === 'Escape') cerrarPop(); });

  /* el kit: vaso (contador), agenda de sessions y abierto/cerrado */
  const pintarVaso = (lineas) => { const n = (lineas || []).reduce((s, l) => s + (l.cant || 0), 0); $$('.vaso-n').forEach(e => { e.textContent = n; }); };
  document.addEventListener('kit:carrito', e => pintarVaso(e.detail && e.detail.lineas));
  const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const pintarAgenda = (prox) => {
    const box = $('.agenda'); if (!box) return;
    if (!prox || !prox.length) { box.innerHTML = '<p class="agenda__vacia">La próxima fecha se anuncia muy pronto.</p>'; return; }
    box.textContent = '';
    prox.slice(0, 3).forEach(ev => {
      const d = new Date(ev.fecha + 'T12:00:00');
      const el = document.createElement('div'); el.className = 'ev';
      const f = document.createElement('p'); f.className = 'ev__fecha'; f.innerHTML = `<span></span><small></small>`;
      f.firstChild.textContent = d.getDate(); f.lastChild.textContent = DIAS[d.getDay()];
      const n = document.createElement('p'); n.className = 'ev__nom'; n.textContent = ev.nombre || 'Motorrad Session';
      const i = document.createElement('p'); i.className = 'ev__info'; i.textContent = [ev.hora ? ev.hora + ' hs' : '', ev.descripcion || ''].filter(Boolean).join(' · ');
      el.append(f, n, i); box.appendChild(el);
    });
  };
  document.addEventListener('kit:eventos', e => pintarAgenda(e.detail && e.detail.proximos));
  const conKit = (kit) => {
    if (!kit) return;
    try { pintarVaso(kit.carrito && kit.carrito.lineas); } catch (_) {}
    try { if (kit.eventos) pintarAgenda(kit.eventos.proximos()); } catch (_) {}
    try {
      const est = kit.abierto(), box = $('[data-estado]');
      box.classList.toggle('is-abierto', !!est.abierto);
      $('.estado__txt', box).textContent = est.abierto ? `Abierto ahora · cierra a las ${est.cierra} hs` : (est.abre ? `Cerrado · abre a las ${est.abre} hs` : 'Cerrado ahora');
    } catch (_) {}
  };
  if (window.radKit) conKit(window.radKit); else document.addEventListener('rad:kit', e => conKit(e.detail), { once: true });
})();
