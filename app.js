/* ============================================================================
   LOGIKA HALAMAN & INTERAKSI — JEF GROUP RKAT 2027 DOCUMENT HUB
   ============================================================================
   Catatan: Data link divisi berada di file terpisah (`data.js`).

   DAFTAR SECTION:
   1. Koleksi Ikon SVG
   2. Fungsi Helper (Utility)
   3. State & Referensi Elemen DOM
   4. Render Metrik Ringkasan (Animasi Count-Up)
   5. Render Filter, Kartu Divisi & Akordeon
   6. Notifikasi Toast
   7. Event Listener (Akordeon, Filter, Pencarian, Salin Link)
   8. Efek Interaktif (Card Spotlight & Hero Parallax)
   9. Efek Klik Ringan (Ripple)
   10. Inisialisasi Halaman
   ============================================================================ */

// ============================================================================
// [SECTION 1] KOLEKSI IKON SVG
// ============================================================================
const paths = {
  people:    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M15 3.2a4 4 0 0 1 0 7.6"/><circle cx="9" cy="7" r="4"/>',
  box:       '<path d="M3 7 12 3l9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10M7.5 5l9 4"/>',
  chart:     '<path d="M3 3v18h18M7 15l4-4 4 3 6-7m-5 0h5v5"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18"/>',
  sparkles:  '<path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4L12 3Z"/><path d="M19 3v4m2-2h-4"/>',
  layers:    '<path d="M12 3 3 7.5 12 12l9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
  slides:    '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M7 8h10v7H7zM8 18h8"/>',
  sheets:    '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M7 8h10v9H7zM7 11h10m-10 3h10m-5-6v9"/>',
  external:  '<path d="M13 5h6v6m0-6-9 9m8 0v5H5V6h5"/>',
  copy:      '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
  folder:    '<path d="M3 7V5h6l2 2h10v12H3z"/>',
  file:      '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  search:    '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  clock:     '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chevron:   '<path d="m6 9 6 6 6-6"/>',
  chevrons:  '<path d="m7 13 5 5 5-5M7 6l5 5 5-5"/>',
};

// ============================================================================
// [SECTION 2] FUNGSI HELPER (UTILITY)
// ============================================================================
const icon = (key) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[key] || paths.file}</svg>`;

const escapeHtml = (str) =>
  String(str ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));

const safeUrl = (str) => {
  try {
    const url = new URL(str);
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
};

const sectionsFor = (division) =>
  sections.filter((sec) => Boolean(division[sec.id]));

const docsFor = (division, section) => {
  const group = division[section.id];
  if (!group) return [];

  return [
    {
      title: 'Deck Presentasi',
      type: 'Google Slides',
      icon: 'slides',
      url: safeUrl(group.deck),
    },
    {
      title: section.sheet,
      type: 'Google Sheets',
      icon: 'sheets',
      url: safeUrl(group.sheet),
    },
  ];
};

const totalCount = (division) =>
  sectionsFor(division).flatMap((sec) => docsFor(division, sec)).length;

const readyCount = (division) =>
  sectionsFor(division).flatMap((sec) => docsFor(division, sec)).filter((doc) => doc.url).length;

// Animasi hitung naik angka pada kotak metrik
function animateCounter(el, target) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || target <= 0) {
    el.textContent = String(target).padStart(2, '0');
    return;
  }

  const duration = 620;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(eased * target);
    el.textContent = String(val).padStart(2, '0');
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

// ============================================================================
// [SECTION 3] STATE & REFERENSI ELEMEN DOM
// ============================================================================
let activeDivision = 'all';
let activePeriod = 'all';
let query = '';

// Menyimpan akordeon yang sedang terbuka (format: "idDivisi:idSection")
// Kosong di awal agar tampilan tetap compact dan pas di layar saat dibuka.
const openSections = new Set();

const grid = document.getElementById('grid');
const metricsEl = document.getElementById('metrics');
const divFiltersEl = document.getElementById('divFilters');
const periodFiltersEl = document.getElementById('periodFilters');
const toggleAllBtn = document.getElementById('toggleAllBtn');
const searchInput = document.getElementById('search');
const clearButton = document.getElementById('clear');
const toastEl = document.getElementById('toast');
const heroMainEl = document.querySelector('.hero-main');

// ============================================================================
// [SECTION 4] RENDER METRIK RINGKASAN (ANIMASI COUNT-UP)
// ============================================================================
function renderMetrics() {
  const allReady = divisions.reduce((sum, d) => sum + readyCount(d), 0);
  const total = divisions.reduce((sum, d) => sum + totalCount(d), 0);
  const pending = Math.max(total - allReady, 0);

  metricsEl.innerHTML = `
    <div class="metric">
      <div class="metric-icon">${icon('people')} Total divisi</div>
      <strong data-count="${divisions.length}">00</strong>
      <small>Ruang kerja divisi</small>
    </div>
    <div class="metric">
      <div class="metric-icon">${icon('file')} Tersedia</div>
      <strong data-count="${allReady}">00</strong>
      <small>Tautan materi</small>
    </div>
    <div class="metric">
      <div class="metric-icon">${icon('clock')} Belum ada</div>
      <strong data-count="${pending}">00</strong>
      <small>Menunggu tautan</small>
    </div>
  `;

  metricsEl.querySelectorAll('[data-count]').forEach((el) => {
    animateCounter(el, Number(el.dataset.count));
  });
}

// ============================================================================
// [SECTION 5] RENDER FILTER, KARTU DIVISI & AKORDEON
// ============================================================================
function renderFilters() {
  const divisionButtons = [{ id: 'all', code: 'Semua Divisi' }, ...divisions];
  divFiltersEl.innerHTML = divisionButtons
    .map((d) => `
      <button
        class="chip ${activeDivision === d.id ? 'active' : ''}"
        data-div="${escapeHtml(d.id)}"
        data-cursor="Filter"
        aria-pressed="${activeDivision === d.id}"
      >
        ${escapeHtml(d.code)}
      </button>
    `)
    .join('');

  const periodButtons = [
    ['all', 'Semua Materi'],
    ['report', 'Report 2026'],
    ['plan', 'Plan 2027'],
  ];
  periodFiltersEl.innerHTML = periodButtons
    .map(([id, label]) => `
      <button
        class="chip ${activePeriod === id ? 'active' : ''}"
        data-period="${id}"
        data-cursor="Periode"
        aria-pressed="${activePeriod === id}"
      >
        ${label}
      </button>
    `)
    .join('');
}

// Sinkronisasi teks & ikon tombol "Buka Semua / Tutup Semua"
function syncToggleAllButton() {
  if (!toggleAllBtn) return;
  const allTriggers = [...grid.querySelectorAll('.section-trigger')];
  const allOpen =
    allTriggers.length > 0 &&
    allTriggers.every((btn) => btn.getAttribute('aria-expanded') === 'true');

  toggleAllBtn.classList.toggle('is-expanded', allOpen);
  toggleAllBtn.setAttribute('aria-pressed', String(allOpen));
  toggleAllBtn.dataset.cursor = allOpen ? 'Tutup' : 'Buka';
  toggleAllBtn.innerHTML = `${icon('chevrons')}<span>${allOpen ? 'Tutup Semua' : 'Buka Semua'}</span>`;
}

// Template HTML untuk satu baris dokumen
function documentRow(doc) {
  const title = escapeHtml(doc.title);
  const url = escapeHtml(doc.url);

  return `
    <div class="doc ${url ? 'ready' : 'pending'}">
      <span class="file-icon ${doc.icon}">${icon(doc.icon)}</span>

      <span class="doc-label">
        ${
          url
            ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}<small>${doc.type}</small></a>`
            : `${title}<small>${doc.type}</small>`
        }
      </span>

      ${
        url
          ? `<span class="doc-actions">
              <button
                class="icon-btn"
                data-copy="${url}"
                data-cursor="Salin"
                title="Salin tautan"
                aria-label="Salin tautan ${title}"
              >
                ${icon('copy')}
              </button>
              <a
                class="icon-btn open-btn"
                href="${url}"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Buka ↗"
                title="Buka dokumen"
                aria-label="Buka ${title} di tab baru"
              >
                ${icon('external')}
              </a>
            </span>`
          : '<span class="pending-label">Belum ada</span>'
      }
    </div>
  `;
}

// Render seluruh grid kartu divisi
function render() {
  const q = query.trim().toLocaleLowerCase('id');
  const autoExpand = Boolean(q) || activePeriod !== 'all';
  const cards = [];

  divisions
    .filter((d) => activeDivision === 'all' || d.id === activeDivision)
    .forEach((d) => {
      const matchDiv = `${d.name} ${d.code} divisi`.toLowerCase().includes(q);

      const divSections = sectionsFor(d);
      const secs = divSections
        .filter((s) => activePeriod === 'all' || activePeriod === s.id)
        .map((s) => ({
          s,
          secNumber: String(divSections.findIndex((x) => x.id === s.id) + 1).padStart(2, '0'),
          docs: docsFor(d, s).filter((doc) =>
            !q ||
            matchDiv ||
            `${s.name} ${s.desc} ${doc.title} ${doc.type} ${doc.url ? 'tersedia' : 'belum tersedia'}`
              .toLowerCase()
              .includes(q)
          ),
        }))
        .filter((item) => item.docs.length);

      const master = safeUrl(d.masterDrive);
      const masterMatch = q && 'link master drive divisi folder'.includes(q);

      if (!secs.length && !masterMatch) return;

      const count = readyCount(d);
      const totalPerDivision = totalCount(d);
      const progressPct = totalPerDivision ? (count / totalPerDivision) * 100 : 0;

      cards.push(`
        <article
          class="division"
          style="--tint:${d.tint};--color:${d.color};--icon-ink:${d.ink};--progress:${d.progress};--delay:${cards.length * 70}ms"
        >
          <header class="division-header">
            <div class="division-top">
              <div class="division-icon">${icon(d.icon)}</div>
              <div class="division-title-group">
                <div class="division-code-row">
                  <span class="code">DIV. ${escapeHtml(d.code)}</span>
                </div>
                <h3 title="${escapeHtml(d.name)}">${escapeHtml(d.name)}</h3>
              </div>
            </div>

            <div class="progress-label">
              <span>Kelengkapan materi</span>
              <strong>${count}/${totalPerDivision}</strong>
            </div>
            <div
              class="track"
              role="progressbar"
              aria-label="Kelengkapan tautan materi ${escapeHtml(d.name)}"
              aria-valuenow="${count}"
              aria-valuemin="0"
              aria-valuemax="${totalPerDivision}"
            >
              <span style="width:${progressPct}%"></span>
            </div>
          </header>

          <div class="division-body">
            ${secs
              .map(({ s, secNumber, docs }) => {
                const secKey = `${d.id}:${s.id}`;
                const panelId = `panel-${escapeHtml(d.id)}-${escapeHtml(s.id)}`;
                const isOpen = autoExpand || openSections.has(secKey);
                const readyInSec = docs.filter((item) => item.url).length;
                const allSecReady = readyInSec === docs.length && docs.length > 0;

                return `
                  <section class="section ${isOpen ? 'is-open' : ''}" data-sec-key="${escapeHtml(secKey)}">
                    <button
                      type="button"
                      class="section-trigger"
                      data-toggle-sec="${escapeHtml(secKey)}"
                      data-cursor="${isOpen ? 'Tutup' : 'Buka'}"
                      aria-expanded="${isOpen}"
                      aria-controls="${panelId}"
                    >
                      <span class="section-number">${secNumber}</span>
                      <span class="section-title">
                        ${s.name}
                        <small>${s.desc}</small>
                      </span>
                      <span class="section-pill ${allSecReady ? 'all-ready' : ''}">
                        ${readyInSec}/${docs.length}
                      </span>
                      <span class="section-chevron">${icon('chevron')}</span>
                    </button>

                    <div id="${panelId}" class="section-panel">
                      <div class="section-panel-inner">
                        ${docs.map(documentRow).join('')}
                      </div>
                    </div>
                  </section>
                `;
              })
              .join('')}

            <div class="master">
              ${
                master
                  ? `<a class="master-link" href="${escapeHtml(master)}" target="_blank" rel="noopener noreferrer" data-cursor="Drive ↗">
                      ${icon('folder')} Master Drive Divisi <span class="end">${icon('external')}</span>
                    </a>`
                  : `<div class="master-link unavailable" aria-label="Master Drive Divisi belum tersedia">
                      ${icon('folder')} Master Drive Divisi <small>Belum ada</small>
                    </div>`
              }
            </div>
          </div>
        </article>
      `);
    });

  grid.innerHTML =
    cards.join('') ||
    `<div class="empty">${icon('search')}<strong>Dokumen tidak ditemukan</strong>Coba kata kunci atau filter yang berbeda.</div>`;

  syncToggleAllButton();
}

// ============================================================================
// [SECTION 6] NOTIFIKASI TOAST
// ============================================================================
function notify(message) {
  toastEl.textContent = message;
  toastEl.classList.add('visible');
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toastEl.classList.remove('visible'), 2400);
}

// ============================================================================
// [SECTION 7] EVENT LISTENER (AKORDEON, FILTER, PENCARIAN, SALIN LINK)
// ============================================================================

// Filter Divisi
divFiltersEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-div]');
  if (!btn) return;
  activeDivision = btn.dataset.div;
  renderFilters();
  render();
  document.querySelector(`[data-div="${activeDivision}"]`)?.focus();
});

// Filter Periode (Report 2026 / Plan 2027)
periodFiltersEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-period]');
  if (!btn) return;
  activePeriod = btn.dataset.period;
  renderFilters();
  render();
  document.querySelector(`[data-period="${activePeriod}"]`)?.focus();
});

// Tombol Buka Semua / Tutup Semua Akordeon
if (toggleAllBtn) {
  toggleAllBtn.addEventListener('click', () => {
    const sectionsInDom = [...grid.querySelectorAll('.section[data-sec-key]')];
    const shouldClose = sectionsInDom.every((sec) => sec.classList.contains('is-open'));

    sectionsInDom.forEach((sec) => {
      const key = sec.dataset.secKey;
      const trigger = sec.querySelector('.section-trigger');
      if (shouldClose) {
        openSections.delete(key);
        sec.classList.remove('is-open');
        trigger?.setAttribute('aria-expanded', 'false');
        if (trigger) trigger.dataset.cursor = 'Buka';
      } else {
        openSections.add(key);
        sec.classList.add('is-open');
        trigger?.setAttribute('aria-expanded', 'true');
        if (trigger) trigger.dataset.cursor = 'Tutup';
      }
    });

    syncToggleAllButton();
  });
}

// Pencarian Dokumen
searchInput.addEventListener('input', () => {
  query = searchInput.value;
  clearButton.classList.toggle('show', !!query);
  render();
});

// Hapus Pencarian
clearButton.addEventListener('click', () => {
  searchInput.value = '';
  query = '';
  clearButton.classList.remove('show');
  render();
  searchInput.focus();
});

// Delegasi Klik di Grid: Buka/Tutup Akordeon & Salin Tautan
grid.addEventListener('click', async (e) => {
  // 1. Toggle Akordeon ANNUAL REPORT / ANNUAL PLAN (animasi halus tanpa re-render)
  const trigger = e.target.closest('[data-toggle-sec]');
  if (trigger) {
    const key = trigger.dataset.toggleSec;
    const sectionEl = trigger.closest('.section');
    const willOpen = !sectionEl.classList.contains('is-open');

    sectionEl.classList.toggle('is-open', willOpen);
    trigger.setAttribute('aria-expanded', String(willOpen));
    trigger.dataset.cursor = willOpen ? 'Tutup' : 'Buka';

    if (willOpen) {
      openSections.add(key);
    } else {
      openSections.delete(key);
    }

    syncToggleAllButton();
    return;
  }

  // 2. Salin Tautan Dokumen
  const copyBtn = e.target.closest('[data-copy]');
  if (!copyBtn) return;

  try {
    if (!navigator.clipboard) throw new Error();
    await navigator.clipboard.writeText(copyBtn.dataset.copy);
    notify('Tautan berhasil disalin.');
  } catch {
    const el = document.createElement('textarea');
    el.value = copyBtn.dataset.copy;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.append(el);
    el.select();

    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {}

    el.remove();
    copyBtn.focus();
    notify(
      ok
        ? 'Tautan berhasil disalin.'
        : 'Gagal menyalin. Buka dokumen untuk menyalin alamatnya.'
    );
  }
});

// ============================================================================
// [SECTION 8] EFEK INTERAKTIF (CARD SPOTLIGHT & HERO PARALLAX)
// ============================================================================
grid.addEventListener('pointermove', (e) => {
  const card = e.target.closest('.division');
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  card.style.setProperty('--my', `${e.clientY - rect.top}px`);
});

if (heroMainEl) {
  heroMainEl.addEventListener('pointermove', (e) => {
    const rect = heroMainEl.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    heroMainEl.style.setProperty('--px', `${relX * 22}px`);
    heroMainEl.style.setProperty('--py', `${relY * 18}px`);
  });

  heroMainEl.addEventListener('pointerleave', () => {
    heroMainEl.style.setProperty('--px', '0px');
    heroMainEl.style.setProperty('--py', '0px');
  });
}

// ============================================================================
// [SECTION 9] EFEK KLIK RINGAN (RIPPLE TANPA LOOP BERAT)
// ============================================================================
function initClickRipple() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  window.addEventListener('pointerdown', (e) => {
    const ripple = document.createElement('span');
    ripple.className = 'cursor-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.append(ripple);

    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    setTimeout(() => ripple.remove(), 400);
  });
}

// ============================================================================
// [SECTION 10] INISIALISASI HALAMAN
// ============================================================================
renderMetrics();
renderFilters();
render();
initClickRipple();
