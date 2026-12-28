const clinicsGrid = document.getElementById('clinicsGrid');
  const indexPanels = document.querySelectorAll('.index-panel');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('searchInput');
  const reportViewer = document.getElementById('reportViewer');
  const reportTitle = document.getElementById('reportTitle');
  const reportBody = document.getElementById('reportBody');

  let currentClinicId = null;
const clinicTipBox = document.getElementById('clinicTipBox');
  const clinicTipText = document.getElementById('clinicTipText');
  const loadingQuote = '<em>"Si una puerta está abierta, es porque alguien la abrió..."</em>';

  const FRASES_CIRUGIA = [
    { tipo: 'texto', valor: 'Jesús mix estuvo aquí' },
    { tipo: 'texto', valor: 'Esta es la señal que buscabas, ¡Deja la carrera!' },
    { tipo: 'texto', valor: '¡No boten las hamburguesas!' },
    { tipo: 'glitch', prefijo: 'Explora temas desde hernias hasta ' }
  ];

  const CARACTERES_GLITCH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&?';
  let ultimoIndiceCirugia = -1;
  let intervaloGlitchCirugia = null;

  function limpiarGlitchCirugia() {
    if (intervaloGlitchCirugia) {
      clearInterval(intervaloGlitchCirugia);
      intervaloGlitchCirugia = null;
    }
  }

  function generarGlitch5() {
    let out = '';
    for (let i = 0; i < 5; i++) {
      out += CARACTERES_GLITCH[Math.floor(Math.random() * CARACTERES_GLITCH.length)];
    }
    return out;
  }

  function obtenerFraseCirugiaAleatoria() {
    if (FRASES_CIRUGIA.length <= 1) return FRASES_CIRUGIA[0];
    let idx;
    do {
      idx = Math.floor(Math.random() * FRASES_CIRUGIA.length);
    } while (idx === ultimoIndiceCirugia);
    ultimoIndiceCirugia = idx;
    return FRASES_CIRUGIA[idx];
  }
const FRASES_MEDICINA_INTERNA = [
    "¿Que harias con ese paciente?",
    "¡Jesús Mix estuvo aqui!",
    "¿Que es crucial para una vida feliz?",
    "Por favor alguien digale que no existen las guerras de empujones",
    "Pongale que diga DIABETES MELLITUS 1 Y 2",
    "Tienen que verse eso"
  ];

  function obtenerFraseMedicinaInternaAleatoria() {
    return FRASES_MEDICINA_INTERNA[
      Math.floor(Math.random() * FRASES_MEDICINA_INTERNA.length)
    ];
  }

  const FRASES_PEDIATRIA = [
    "¡Jesus Mix estuvo aqui! (por desgracia...)",
    "Si el niño llora, al menos respira",
    "Que no rien a carcajadas yaaa",
    "Ah si?, y a mi que me importa!",
    "Pero ya hiciste una ficha al respecto?",
    "Un sellito que me regales por ahi no tendras",
    "¿Será que le dieron de alta al chichobelo?"
  ];

  let ultimoIndicePediatria = -1;

  function obtenerFrasePediatriaAleatoria() {
    if (FRASES_PEDIATRIA.length <= 1) return FRASES_PEDIATRIA[0];
    let idx;
    do {
      idx = Math.floor(Math.random() * FRASES_PEDIATRIA.length);
    } while (idx === ultimoIndicePediatria);
    ultimoIndicePediatria = idx;
    return FRASES_PEDIATRIA[idx];
  }

 function showClinicTip() {
    limpiarGlitchCirugia();
    if (!clinicTipBox || !clinicTipText) return;

    if (currentClinicId === 'cirugia') {
      const elegida = obtenerFraseCirugiaAleatoria();
      if (elegida.tipo === 'glitch') {
        clinicTipText.innerHTML = `${elegida.prefijo}<span id="glitch-5-slot" class="glitch-5">${generarGlitch5()}</span>`;
        intervaloGlitchCirugia = setInterval(() => {
          const slot = document.getElementById('glitch-5-slot');
          if (slot) slot.textContent = generarGlitch5();
        }, 65);
      } else {
        clinicTipText.textContent = elegida.valor;
      }
    } else if (currentClinicId === 'medicina-interna') {
      clinicTipText.textContent = obtenerFraseMedicinaInternaAleatoria();
    } else if (currentClinicId === 'pediatria') {
      clinicTipText.textContent = obtenerFrasePediatriaAleatoria();
    } else {
      clinicTipText.innerHTML = loadingQuote;
    }

    clinicTipBox.classList.remove('hidden');
  }

  function hideClinicTip() {
    limpiarGlitchCirugia();
    if (clinicTipBox) clinicTipBox.classList.add('hidden');
  }

document.querySelectorAll('.dlc-card[data-dlc]').forEach((card) => {
    card.addEventListener('click', () => {
      const dlcKey = card.getAttribute('data-dlc');
      const reportKey = `dlc-${dlcKey}`;
      if (informes[reportKey]) {
        openReport(reportKey);
      }
    });
  });

  function getDefaultReportHtml(topicName) {
    return `
      <h3>${topicName}</h3>
      <p>Pega aquí el contenido del informe correspondiente a <b>${topicName}</b>.</p>
      <h3>Puntos Clave</h3>
      <p>Usa etiquetas <b>&lt;h3&gt;</b> para títulos en negrita, <b>&lt;p&gt;</b> para párrafos y <b>&lt;b&gt;</b> para resaltar términos en Arial tamaño 12.</p>
    `;
  }

  function setActiveButton(target) {
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-target') === target);
    });
  }

  function showAllClinics() {
    currentClinicId = null;
    reportViewer.classList.add('hidden');
    indexPanels.forEach(panel => panel.classList.add('hidden'));
    clinicsGrid.classList.remove('hidden');
    setActiveButton('all');
    resetSearch();
    hideClinicTip();
  }

  function openIndex(clinicId) {
    currentClinicId = clinicId;
    reportViewer.classList.add('hidden');
    clinicsGrid.classList.add('hidden');
    indexPanels.forEach(panel => panel.classList.add('hidden'));
    const selected = document.getElementById('index-' + clinicId);
    if (selected) selected.classList.remove('hidden');
    setActiveButton(clinicId);
    resetSearch();
    showClinicTip();
  }

  function openReport(topicKey) {
    hideClinicTip();
    reportFromSearch = searchOn;
    searchOn = false;
    searchResults.classList.add('hidden');
    const entry = getIndex().find(x => x.key === topicKey);
    const topicLabel = entry ? entry.label : 'Informe';

    indexPanels.forEach(panel => panel.classList.add('hidden'));
    clinicsGrid.classList.add('hidden');

    if (informes[topicKey]) {
      reportTitle.innerText = informes[topicKey].title;
      reportBody.innerHTML = informes[topicKey].html;
    } else {
      reportTitle.innerText = topicLabel;
      reportBody.innerHTML = getDefaultReportHtml(topicLabel);
    }

    reportViewer.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    enhanceReport(reportFromSearch ? lastQuery : '');
  }

  function closeReport() {
    reportViewer.classList.add('hidden');
    if (reportFromSearch && norm(searchInput.value.trim()).length >= 2) {
      reportFromSearch = false;
      filterItems();
      return;
    }
    reportFromSearch = false;

    if (currentClinicId) {
      openIndex(currentClinicId);
    } else {
      showAllClinics();
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      if (target === 'all') {
        showAllClinics();
      } else {
        openIndex(target);
      }
    });
  });


  /* ===== MEJORAS: buscador global + índice del informe + flashcards ===== */
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const $ = id => document.getElementById(id);
  const searchResults = $('searchResults');
  let searchOn = false, reportFromSearch = false, lastQuery = '', searchIdx = null;

  function resetSearch() {
    searchOn = false;
    searchResults.classList.add('hidden');
    searchInput.value = '';
  }

  function hlText(text, nq) {
    const n = norm(text);
    let out = '', last = 0, p;
    while (nq && (p = n.indexOf(nq, last)) !== -1) {
      out += esc(text.slice(last, p)) + '<mark class="hl">' + esc(text.slice(p, p + nq.length)) + '</mark>';
      last = p + nq.length;
    }
    return out + esc(text.slice(last));
  }

  function getIndex() {
    if (searchIdx) return searchIdx;
    const names = {};
    filterBtns.forEach(b => names[b.dataset.target] = b.textContent.trim());
    const plain = html => {
      const d = document.createElement('div');
      d.innerHTML = html.replace(/<\/(li|p|h[1-6]|div|ul|ol)>/gi, '$& ');
      return d.textContent.replace(/\s+/g, ' ').trim();
    };
    const clinicOf = el => {
      const p = el.closest('.index-panel');
      return p ? (names[p.id.replace('index-', '')] || '') : '';
    };
    const add = (key, label, clinic) => {
      const text = informes[key] ? plain(informes[key].html) : '';
      searchIdx.push({ key, label, clinic, text, nt: norm(text) });
    };
    searchIdx = [];
    document.querySelectorAll('.topic-item').forEach(item => {
      const m = (item.innerHTML.match(/openReport\('([^']+)'\)/) || [])[1];
      const st = item.querySelector('strong');
      if (m && st) add(m, st.textContent.trim(), clinicOf(item));
    });
    document.querySelectorAll('.dlc-card[data-dlc]').forEach(card => {
      const st = card.querySelector('.dlc-title');
      add('dlc-' + card.dataset.dlc, st ? st.textContent.trim() : 'DLC', (clinicOf(card) || 'Cirugía') + ' · DLC');
    });
    return searchIdx;
  }

  function filterItems() {
    const q = norm(searchInput.value.trim());
    if (q.length < 2) {
      if (searchOn && q.length === 0) {
        searchOn = false;
        searchResults.classList.add('hidden');
        currentClinicId ? openIndex(currentClinicId) : showAllClinics();
      }
      return;
    }
    searchOn = true;
    lastQuery = q;
    hideClinicTip();
    reportViewer.classList.add('hidden');
    clinicsGrid.classList.add('hidden');
    indexPanels.forEach(p => p.classList.add('hidden'));

    const found = [];
    getIndex().forEach(e => {
      const inT = norm(e.label).includes(q);
      let c = 0, p = -1, first = -1;
      while ((p = e.nt.indexOf(q, p + 1)) !== -1) { if (first < 0) first = p; c++; }
      if (inT || c) found.push({ e, inT, c, first });
    });
    found.sort((a, b) => (b.inT - a.inT) || (b.c - a.c));

    let html = found.length
      ? `<div class="sr-info">${found.length} tema(s) con «${esc(searchInput.value.trim())}»</div>`
      : `<div class="sr-info">Sin resultados para «${esc(searchInput.value.trim())}». Los temas sin informe solo se buscan por título.</div>`;
    found.forEach(({ e, c, first }) => {
      let snip = '';
      if (c) {
        const s = Math.max(0, first - 60);
        snip = (s > 0 ? '…' : '') + hlText(e.text.slice(s, first + q.length + 100), q) + '…';
      }
      html += `<div class="sr-item"><div class="sr-main">
        <span class="sr-chip">${esc(e.clinic)}</span>
        <h3 class="sr-title">${hlText(e.label, q)}</h3>
        ${snip ? `<p class="sr-snip">${snip}</p>` : ''}
        ${c ? `<p class="sr-snip"><b>${c}</b> coincidencia(s) en el informe</p>` : ''}
      </div><button class="sr-btn" data-key="${esc(e.key)}">Leer informe</button></div>`;
    });
    searchResults.innerHTML = html;
    searchResults.classList.remove('hidden');
  }
  searchResults.addEventListener('click', ev => {
    const b = ev.target.closest('[data-key]');
    if (b) openReport(b.dataset.key);
  });
  searchInput.addEventListener('input', filterItems);

  /* ---- Índice interno, resaltado y botón de subir ---- */
  const toTop = document.createElement('button');
  toTop.className = 'to-top hidden';
  toTop.textContent = '↑';
  toTop.title = 'Volver arriba';
  toTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(toTop);
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('hidden', reportViewer.classList.contains('hidden') || window.scrollY < 400);
  });

  function highlightReport(nq, tools) {
    const w = document.createTreeWalker(reportBody, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest('.report-tools') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n => {
      if (!norm(n.nodeValue).includes(nq)) return;
      const s = document.createElement('span');
      s.innerHTML = hlText(n.nodeValue, nq);
      n.replaceWith(...s.childNodes);
    });
    const marks = [...reportBody.querySelectorAll('mark.hl')];
    if (!marks.length) return;
    let i = marks.length - 1;
    const nav = document.createElement('div');
    nav.className = 'hl-nav';
    const lab = document.createElement('span');
    const mk = (txt, d) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.onclick = () => go(d); return b; };
    const go = d => {
      marks.forEach(m => m.classList.remove('cur'));
      i = (i + d + marks.length) % marks.length;
      marks[i].classList.add('cur');
      marks[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
      lab.textContent = `«${searchInput.value.trim()}» · ${i + 1}/${marks.length}`;
    };
    nav.append(mk('↑', -1), mk('↓', 1), lab);
    tools.appendChild(nav);
    setTimeout(() => go(1), 120);
  }

  function enhanceReport(q) {
    reportBody.querySelectorAll('.report-tools').forEach(x => x.remove());
    const cards = buildCards();
    const tools = document.createElement('div');
    tools.className = 'report-tools';
    const fb = document.createElement('button');
    fb.type = 'button';
    fb.className = 'btn-flash';
    fb.disabled = cards.length < 3;
    fb.textContent = cards.length >= 3 ? `🃏 Repasar con flashcards (${cards.length})` : '🃏 Sin tarjetas en este informe';
    fb.onclick = () => openFlash(cards);
    tools.appendChild(fb);

    const hs = [...reportBody.querySelectorAll('h3, h4')];
    if (hs.length >= 3) {
      const det = document.createElement('details');
      det.className = 'report-toc';
      if (window.innerWidth > 768) det.open = true;
      det.innerHTML = `<summary>📑 Índice del informe (${hs.length})</summary><nav></nav>`;
      const nav = det.querySelector('nav');
      hs.forEach((h, k) => {
        h.id = 'sec-' + k;
        const a = document.createElement('a');
        a.href = '#sec-' + k;
        a.textContent = h.textContent.trim();
        if (h.tagName === 'H4') a.className = 'toc-h4';
        a.onclick = e => { e.preventDefault(); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
        nav.appendChild(a);
      });
      tools.appendChild(det);
    }
    reportBody.prepend(tools);
    if (q) highlightReport(q, tools);
  }

  /* ---- Flashcards: se generan solas con los "<b>Término:</b> definición" del informe ---- */
  function buildCards() {
    const out = [], seen = new Set();
    let sec = '';
    reportBody.querySelectorAll('h3, h4, li, p').forEach(el => {
      if (el.tagName === 'H3' || el.tagName === 'H4') { sec = el.textContent.trim(); return; }
      const c = el.cloneNode(true);
      c.querySelectorAll('ul, ol').forEach(x => x.remove());
      const b = c.firstElementChild;
      if (!b || !/^(B|STRONG)$/.test(b.tagName)) return;
      if (c.firstChild !== b && c.firstChild.textContent.trim()) return;
      const bt = b.textContent.trim();
      const term = bt.replace(/[:：\s]+$/, '');
      const def = c.textContent.trim().slice(bt.length).replace(/^[\s:：.–-]+/, '').replace(/\s+/g, ' ');
      if (term.length < 2 || term.length > 90 || def.length < 20) return;
      const k = term + '|' + sec;
      if (seen.has(k)) return;
      seen.add(k);
      out.push({ term, def: def.slice(0, 700), ctx: sec });
    });
    return out;
  }

  const fc = { all: [], q: [], total: 0, known: 0, missed: new Set(), rev: false, shown: false };
  const fcModal = document.createElement('div');
  fcModal.className = 'fc-modal hidden';
  fcModal.innerHTML = `<div class="fc-box">
    <div class="fc-top"><span id="fcProg"></span>
      <label><input type="checkbox" id="fcRev"> Invertir</label>
      <span><button id="fcShuf" type="button">🔀 Mezclar</button> <button id="fcClose" type="button">✕</button></span></div>
    <div class="fc-bar"><i id="fcBar"></i></div>
    <div class="fc-card" id="fcCard"></div>
    <div class="fc-actions">
      <button id="fcShow" type="button">Mostrar respuesta</button>
      <button id="fcNo" type="button" hidden>✗ Repasar otra vez</button>
      <button id="fcYes" type="button" hidden>✓ Lo sabía</button>
      <button id="fcAgain" type="button" hidden>Repetir todo</button>
    </div></div>`;
  document.body.appendChild(fcModal);

  function fcRender() {
    const card = $('fcCard');
    $('fcBar').style.width = (fc.total ? fc.known / fc.total * 100 : 0) + '%';
    $('fcProg').textContent = `${fc.known}/${fc.total} dominadas`;
    const done = !fc.q.length;
    $('fcShow').hidden = done || fc.shown;
    $('fcNo').hidden = done || !fc.shown;
    $('fcYes').hidden = done || !fc.shown;
    $('fcAgain').hidden = !done;
    if (done) {
      card.className = 'fc-card back';
      card.innerHTML = `<div class="fc-face">🎉 ¡Terminaste!</div><div class="fc-hint">Dominaste ${fc.total} tarjetas. ${fc.missed.size ? 'Fallaste ' + fc.missed.size + ' al menos una vez.' : '¡Sin fallos!'}</div>`;
      return;
    }
    const c = fc.q[0];
    const front = fc.rev ? c.def : c.term, back = fc.rev ? c.term : c.def;
    card.className = 'fc-card' + (fc.shown ? ' back' : '');
    card.innerHTML = fc.shown
      ? `<div class="fc-ctx">${esc(front.length > 90 ? front.slice(0, 90) + '…' : front)}</div><div class="fc-face">${esc(back)}</div>`
      : `<div class="fc-ctx">${esc(c.ctx)}</div><div class="fc-face">${esc(front)}</div><div class="fc-hint">Toca para ver la respuesta</div>`;
  }
  function fcStart(list) { fc.q = list.slice(); fc.total = list.length; fc.known = 0; fc.missed = new Set(); fc.shown = false; fcRender(); }
  function openFlash(cards) {
    fc.all = cards;
    $('fcRev').checked = fc.rev = false;
    fcStart(cards);
    fcModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeFlash() { fcModal.classList.add('hidden'); document.body.style.overflow = ''; }
  const fcReveal = () => { if (fc.q.length && !fc.shown) { fc.shown = true; fcRender(); } };
  const fcYes = () => { if (!fc.shown) return; fc.known++; fc.q.shift(); fc.shown = false; fcRender(); };
  const fcNo = () => { if (!fc.shown) return; fc.missed.add(fc.q[0]); fc.q.push(fc.q.shift()); fc.shown = false; fcRender(); };
  $('fcShow').onclick = fcReveal;
  $('fcCard').onclick = fcReveal;
  $('fcYes').onclick = fcYes;
  $('fcNo').onclick = fcNo;
  $('fcAgain').onclick = () => fcStart(fc.all);
  $('fcClose').onclick = closeFlash;
  $('fcRev').onchange = e => { fc.rev = e.target.checked; fc.shown = false; fcRender(); };
  $('fcShuf').onclick = () => {
    for (let i = fc.q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [fc.q[i], fc.q[j]] = [fc.q[j], fc.q[i]]; }
    fc.shown = false; fcRender();
  };
  document.addEventListener('keydown', e => {
    if (fcModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') return closeFlash();
    if (/^(BUTTON|INPUT)$/.test(e.target.tagName)) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fcReveal(); }
    else if (e.key === 'ArrowRight') fcYes();
    else if (e.key === 'ArrowLeft') fcNo();
  });

  /* Las tarjetas DLC eran <article> sin teclado: ahora se pueden abrir con Tab + Enter/Espacio */
  document.querySelectorAll('.dlc-card[data-dlc]').forEach(c => {
    c.tabIndex = 0;
    c.setAttribute('role', 'button');
    c.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); }
    });
  });

  /* ===== DISEÑO: modo oscuro, barra de progreso de lectura, tarjetas con ícono y contador ===== */
  const themeBtn = document.createElement('button');
  themeBtn.className = 'theme-toggle';
  themeBtn.type = 'button';
  function paintTheme(m) {
    document.documentElement.dataset.theme = m;
    themeBtn.textContent = m === 'dark' ? '☀️' : '🌙';
    themeBtn.title = m === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    themeBtn.setAttribute('aria-label', themeBtn.title);
  }
  /* Animación al cambiar de tema: chispas que brillan y se apagan (oscuro) / destello dorado (claro) */
  function themeFx(toDark) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const b = themeBtn.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:300;overflow:hidden';
    document.body.appendChild(box);
    const mk = (txt, css) => {
      const s = document.createElement('span');
      s.textContent = txt;
      s.style.cssText = 'position:absolute;line-height:1;' + css;
      box.appendChild(s);
      return s;
    };
    if (toDark) {
      for (let i = 0; i < 22; i++) {            // chispas que salen del botón
        const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 180;
        const at = f => `translate(calc(-50% + ${Math.cos(a) * d * f}px), calc(-50% + ${Math.sin(a) * d * f}px))`;
        const s = mk('✦', `left:${cx}px;top:${cy}px;opacity:0;font-size:${10 + Math.random() * 14}px;color:#fde047;text-shadow:0 0 8px #fde047,0 0 16px #60a5fa`);
        s.animate([
          { transform: at(0) + ' scale(.2)', opacity: 0 },
          { transform: at(.5) + ' scale(1.2)', opacity: 1, offset: .35 },
          { transform: at(1) + ' scale(.3)', opacity: 0 }
        ], { duration: 900 + Math.random() * 700, easing: 'ease-out', fill: 'forwards' });
      }
      for (let i = 0; i < 26; i++) {            // estrellas que titilan por la pantalla y se apagan
        const s = mk(Math.random() < .5 ? '✦' : '✧', `left:${Math.random() * 100}%;top:${Math.random() * 100}%;opacity:0;font-size:${12 + Math.random() * 18}px;color:#fff;text-shadow:0 0 10px #fff,0 0 22px #93c5fd`);
        s.animate([
          { opacity: 0, transform: 'scale(.3)' },
          { opacity: 1, transform: 'scale(1.25)', offset: .25 },
          { opacity: .35, transform: 'scale(.9)', offset: .45 },
          { opacity: 1, transform: 'scale(1.1)', offset: .6 },
          { opacity: 0, transform: 'scale(.4)' }
        ], { duration: 1600 + Math.random() * 900, delay: Math.random() * 700, easing: 'ease-in-out', fill: 'forwards' });
      }
    } else {                                    // al volver al modo claro: destello dorado
      const s = mk('', `left:${cx}px;top:${cy}px;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,150,.95),rgba(255,208,0,.5) 45%,transparent 70%)`);
      s.animate([{ transform: 'scale(.3)', opacity: .9 }, { transform: 'scale(60)', opacity: 0 }], { duration: 1100, easing: 'ease-out', fill: 'forwards' });
    }
    setTimeout(() => box.remove(), 3400);
  }
  themeBtn.onclick = () => {
    const m = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.add('theme-fade');
    setTimeout(() => document.documentElement.classList.remove('theme-fade'), 800);
    paintTheme(m);
    themeFx(m === 'dark');
    try { localStorage.setItem('mms-theme', m); } catch (e) {}
  };
  document.body.appendChild(themeBtn);
  paintTheme(document.documentElement.dataset.theme || 'light');

  const readBar = document.createElement('div');
  readBar.className = 'read-progress hidden';
  readBar.innerHTML = '<i></i>';
  const readPct = document.createElement('div');
  readPct.className = 'read-pct hidden';
  document.body.append(readBar, readPct);
  function updateProgress() {
    if (reportViewer.classList.contains('hidden')) {
      readBar.classList.add('hidden'); readPct.classList.add('hidden'); return;
    }
    const r = reportViewer.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
    readBar.firstChild.style.width = (p * 100) + '%';
    readPct.textContent = 'Lectura ' + Math.round(p * 100) + '%';
    readBar.classList.remove('hidden'); readPct.classList.remove('hidden');
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  new MutationObserver(updateProgress).observe(reportViewer, { attributes: true, attributeFilter: ['class'] });

  const ICONOS = { 'cirugia': '🔪', 'medicina-interna': '🩺', 'pediatria': '🧸', 'ginecologia': '🤰' };
  document.querySelectorAll('#clinicsGrid .card').forEach(card => {
    const id = ((card.getAttribute('onclick') || '').match(/openIndex\('([^']+)'\)/) || [])[1];
    const box = card.firstElementChild;
    if (!id || !box) return;
    const n = document.querySelectorAll('#index-' + id + ' .topic-item').length;
    const ico = document.createElement('div');
    ico.className = 'card-ico';
    ico.textContent = ICONOS[id] || '📘';
    const cnt = document.createElement('span');
    cnt.className = 'card-count';
    cnt.textContent = n + (n === 1 ? ' tema' : ' temas');
    box.prepend(ico);
    box.appendChild(cnt);
  });

/* ===== ANCHO AJUSTABLE DEL INFORME (pegar al FINAL de js/app.js) =====
   El rectángulo blanco tiene un ancho mínimo (916px) y se puede ensanchar
   arrastrando sus bordes izquierdo o derecho. Doble clic en un borde = volver al mínimo.
   Se recuerda la última medida usada en este navegador. */
(function () {
  const MIN = 916, KEY = 'mms-report-width';
  const viewer = document.getElementById('reportViewer');
  if (!viewer) return;

  const maxW = () => document.documentElement.clientWidth - 56;   // 28px de margen a cada lado
  let width = MIN;

  function apply(w) {
    width = Math.max(MIN, Math.min(w, maxW()));
    viewer.style.setProperty('--rv-w', width + 'px');
    viewer.classList.toggle('no-resize', maxW() <= MIN + 4);
  }
  function save() { try { localStorage.setItem(KEY, String(Math.round(width))); } catch (e) {} }
  function reset() { apply(MIN); try { localStorage.removeItem(KEY); } catch (e) {} }

  ['l', 'r'].forEach(side => {
    const g = document.createElement('div');
    g.className = 'rv-grip ' + side;
    g.title = 'Arrastra para ensanchar · doble clic para volver al tamaño mínimo';
    let x0 = 0, w0 = 0;
    g.addEventListener('pointerdown', e => {
      x0 = e.clientX; w0 = viewer.getBoundingClientRect().width;
      g.setPointerCapture(e.pointerId);
      g.classList.add('drag');
      document.body.style.userSelect = 'none';
      e.preventDefault();
    });
    g.addEventListener('pointermove', e => {
      if (!g.classList.contains('drag')) return;
      const dx = (e.clientX - x0) * (side === 'r' ? 1 : -1);
      apply(w0 + dx * 2);                       // crece hacia los dos lados (queda centrado)
    });
    const end = () => { if (!g.classList.contains('drag')) return; g.classList.remove('drag'); document.body.style.userSelect = ''; save(); };
    g.addEventListener('pointerup', end);
    g.addEventListener('pointercancel', end);
    g.addEventListener('dblclick', reset);
    viewer.appendChild(g);
  });

  let saved = NaN;
  try { saved = parseInt(localStorage.getItem(KEY), 10); } catch (e) {}
  apply(isNaN(saved) ? MIN : saved);
  window.addEventListener('resize', () => apply(width));
})();

/* ===== ATAJO DEL BUSCADOR (pegar al FINAL de js/app.js, después de mejoras-ancho) =====
   Tecla "/" = ir al buscador desde cualquier parte · Esc dentro del buscador = borrar y salir */
(function () {
  const box = document.getElementById('searchInput');
  if (!box) return;
  if (window.matchMedia('(hover: hover)').matches) {   // solo en compu (con teclado/mouse)
    box.placeholder = 'Buscar en todos los informes...  (presiona / )';
  }
  document.addEventListener('keydown', e => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    const fc = document.querySelector('.fc-modal');
    if (fc && !fc.classList.contains('hidden')) return;   // no interrumpir las flashcards
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    box.focus();
    box.select();
  });
  box.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    box.value = '';
    box.dispatchEvent(new Event('input'));
    box.blur();
  });
})();

/* ===== MÚSICA DE FONDO CON LISTA DE CANCIONES (pegar al FINAL de js/app.js) =====
   1) Pon tus canciones en la carpeta  audio/
   2) Escribe sus nombres en la lista CANCIONES de aquí abajo (en el orden que quieras).
   Botón 🎵 abajo a la izquierda: play/pausa · ⏮ ⏭ cambian de canción · deslizador = volumen.
   En modo ALEATORIO, reproduce todas las canciones sin repetir ninguna hasta completar la lista. */
(function () {
  const CANCIONES = [
    { archivo: '¡NewJeans never die!.mp3' },                              
    { archivo: 'Aria Math — C418.mp3' },   
    { archivo: 'BANG BANG — IVE.mp3' },
    { archivo: 'Bloody Paradise — ENHYPEN.mp3' },
    { archivo: 'Cherish (My Love) — ILLIT.mp3' },
    { archivo: 'DeBÍ TiRAR MáS FOToS — Bad bunny.mp3' },
    { archivo: 'Ditto — NewJeans.mp3' },
    { archivo: 'EoO — Bad bunny.mp3' },
    { archivo: 'Fiesta — IZ＊ONE.mp3' },
    { archivo: 'Hootie Frutti — Katseye.mp3' },
    { archivo: 'Into the woods — LIS2.mp3' },
    { archivo: 'Killswitch lullaby — flawed mangoes.mp3' },
    { archivo: 'Mice on Venus — C418.mp3' },
    { archivo: 'Mystery of Love — Sufjan Stevens.mp3' },
    { archivo: 'New Jeans — NewJeans.mp3' },
    { archivo: 'Red swan — AOT.mp3' },
    { archivo: 'RUDE! — Hearts2Hearts.mp3' },
    { archivo: 'Shoukei to Shikabane no Michi — AOT.mp3' },
    { archivo: 'Supernatural — NewJeans.mp3' },
    { archivo: 'Supernova — Aespa.mp3' },
    { archivo: 'Tick-Tack — ILLIT.mp3' },
    { archivo: 'Tinnitus — TXT.mp3' },
    { archivo: 'To All of You — Syd Matters.mp3' },
    { archivo: 'Touch — Katseye.mp3' },
    { archivo: 'Veneka — Rawayana.mp3' },
    { archivo: 'What is Love？ — TWICE.mp3' },
    { archivo: 'Get up — NewJeans.mp3' },
    { archivo: 'OMG — NewJeans.mp3' },
    { archivo: 'ASAP — NewJeans.mp3' },
    { archivo: 'Perfect Night — Le sserafim.mp3' },
    { archivo: 'Whiplash — Aespa.mp3' },
    { archivo: 'The Avatars Love.mp3' },
    { archivo: 'Neon — A20 Lite.mp3' },
    { archivo: 'Debut — Katseye.mp3' },
    { archivo: 'Angel bite  — TXT.mp3' },
    { archivo: 'Looks can kill — IVE.mp3' },
    { archivo: 'Miniskirt — AOA.mp3' },
    { archivo: 'Snakeskin — IVE.mp3' },
    { archivo: 'POP — ILLIT.mp3' },

  ];
  const ALEATORIO = true;      // true = reproduce todas sin repetir hasta acabar la lista

  const CARPETA = './audio/';
  const K_ON = 'mms-music', K_VOL = 'mms-music-vol', K_IDX = 'mms-music-idx', K_COLA = 'mms-music-cola';
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  if (!CANCIONES.length) return;

  const nombre = c => c.titulo || c.archivo.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
  const solo = CANCIONES.length === 1;
  let idx = Math.min(CANCIONES.length - 1, Math.max(0, parseInt(get(K_IDX, '0'), 10) || 0));
  let fallos = 0;

  // --- Lógica de cola inteligente sin repeticiones ---
  let historial = [];
  let cola = [];
  try {
    const guardada = JSON.parse(get(K_COLA, '[]'));
    if (Array.isArray(guardada)) cola = guardada.filter(i => Number.isInteger(i) && i >= 0 && i < CANCIONES.length && i !== idx);
  } catch (e) {}

  function rellenarCola(evitarIdx) {
    const indices = CANCIONES.map((_, i) => i).filter(i => i !== evitarIdx);
    // Algoritmo Fisher-Yates para mezclar de forma uniforme
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    cola = indices;
    set(K_COLA, JSON.stringify(cola));
  }

  if (ALEATORIO && cola.length === 0 && !solo) {
    rellenarCola(idx);
  }
  // --------------------------------------------------

  const audio = new Audio();
  audio.preload = 'metadata';          // no baja toda la canción hasta darle play
  audio.loop = solo;
  audio.volume = Math.min(1, Math.max(0, parseFloat(get(K_VOL, '0.4')) || 0.4));

  const pill = document.createElement('div');
  pill.className = 'music-pill' + (solo ? ' single' : '');
  pill.innerHTML =
    '<button type="button" class="music-btn" aria-label="Música"></button>' +
    '<button type="button" class="music-nav prev" title="Anterior" aria-label="Canción anterior">⏮</button>' +
    '<button type="button" class="music-nav next" title="Siguiente" aria-label="Canción siguiente">⏭</button>' +
    '<input type="range" class="music-vol" min="0" max="1" step="0.05" aria-label="Volumen de la música">';
  const label = document.createElement('div');
  label.className = 'music-label';
  const btn = pill.querySelector('.music-btn');
  const vol = pill.querySelector('.music-vol');
  vol.value = audio.volume;
  document.body.append(pill, label);

  function paint() {
    const on = !audio.paused;
    pill.classList.toggle('on', on);
    btn.textContent = on ? '🎵' : '🔇';
    btn.title = on ? 'Pausar música' : 'Activar música';
  }
  function cargar(i) {
    idx = (i + CANCIONES.length) % CANCIONES.length;
    set(K_IDX, idx);
    audio.src = CARPETA + CANCIONES[idx].archivo;
    label.textContent = '♪ ' + nombre(CANCIONES[idx]) + (solo ? '' : '  (' + (idx + 1) + '/' + CANCIONES.length + ')');
  }
  function play() {
    const p = audio.play();
    if (p && p.catch) p.catch(() => { paint(); });     // el navegador la bloqueó: espera un clic
  }

  let dir = 1;                                   // 1 = hacia adelante, -1 = hacia atrás
  function mover(d, forzarPlay) {
    dir = d;
    const sonaba = forzarPlay || !audio.paused;
    let n = idx + d;

    if (ALEATORIO && !solo) {
      if (d === 1) {
        historial.push(idx);
        if (cola.length === 0) rellenarCola(idx);
        n = cola.shift();
        set(K_COLA, JSON.stringify(cola));
      } else if (d === -1 && historial.length > 0) {
        cola.unshift(idx); // Devuelve la actual a la cola por si vuelves a darle siguiente
        set(K_COLA, JSON.stringify(cola));
        n = historial.pop();
      }
    }

    cargar(n);
    if (sonaba) play();
  }

  btn.onclick = () => {
    if (audio.paused) { play(); set(K_ON, 'on'); } else { audio.pause(); set(K_ON, 'off'); }
  };
  pill.querySelector('.prev').onclick = () => { mover(-1); };
  pill.querySelector('.next').onclick = () => { mover(1); };
  vol.oninput = () => { audio.volume = parseFloat(vol.value); set(K_VOL, vol.value); };

  audio.addEventListener('play', () => { fallos = 0; pill.classList.remove('err'); paint(); });
  audio.addEventListener('pause', paint);
  audio.addEventListener('ended', () => { if (!solo) mover(1, true); });
  audio.addEventListener('error', () => {
    fallos++;
    if (!solo && fallos < CANCIONES.length) { mover(dir, true); return; }   // salta la que no existe
    pill.classList.add('err');
    btn.textContent = '🚫';
    btn.title = 'No se encontró la canción en la carpeta audio/';
  });

  cargar(idx);
  paint();

  // Si la dejaste prendida la última vez: intenta sonar sola; si el navegador no deja,
  // arranca con el primer clic o tecla en cualquier parte de la página.
  if (get(K_ON, 'off') === 'on') {
    play();
    const once = () => {
      if (audio.paused && get(K_ON, 'off') === 'on' && !pill.classList.contains('err')) play();
      ['pointerdown', 'keydown'].forEach(ev => document.removeEventListener(ev, once, true));
    };
    ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, once, true));
  }
})();
