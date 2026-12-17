/* ============================================================================
   LOGIKA HALAMAN & INTERAKSI — JEF GROUP RKAT 2027 DOCUMENT HUB
   ============================================================================
   Catatan: Data divisi dan link berada di file terpisah (`data.js`).

   DAFTAR SECTION:
   1.  Koleksi Ikon SVG
   2.  Fungsi Helper & Deteksi Platform Dokumen
   3.  State, LocalStorage & Referensi Elemen DOM
   4.  Sinkronisasi URL Parameter (?div=, ?period=, ?status=)
   5.  Mode Tema Gelap / Terang (Dark Mode)
   6.  Riwayat Terakhir Dibuka (Recent Links)
   7.  Render Global Progress & Metrik Interaktif
   8.  Render Filter, View Switcher, Grid & List View
   9.  Notifikasi Toast & Clipboard Helper
   10. Event Listener (Akordeon, Filter, Pencarian, Shortcut, Share)
   11. Efek Interaktif (Card Spotlight, Hero Parallax & Ripple Ringan)
   12. Inisialisasi Halaman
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
  lark:      '<path d="M5 4h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"/><path d="M14 4v5h5M8 13h8M8 17h5"/>',
  external:  '<path d="M13 5h6v6m0-6-9 9m8 0v5H5V6h5"/>',
  copy:      '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
  share:     '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4m0-11-6.8 4"/>',
  folder:    '<path d="M3 7V5h6l2 2h10v12H3z"/>',
  file:      '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  search:    '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  clock:     '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  history:   '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
  chevron:   '<path d="m6 9 6 6 6-6"/>',
  chevrons:  '<path d="m7 13 5 5 5-5M7 6l5 5 5-5"/>',
  grid:      '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  list:      '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  sun:       '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/>',
  moon:      '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
};

// ============================================================================
// [SECTION 2] FUNGSI HELPER & DETEKSI PLATFORM DOKUMEN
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

// Deteksi otomatis label platform berdasarkan URL (Google Slides/Sheets / Lark)
function detectPlatform(url, defaultType, defaultIcon) {
  if (!url) return { type: defaultType, icon: defaultIcon };
  const lower = url.toLowerCase();
  if (lower.includes('larksuite.com') || lower.includes('feishu.cn')) {
    return { type: 'Lark Wiki', icon: 'lark' };
  }
  return { type: defaultType, icon: defaultIcon };
}

const sectionsFor = (division) =>
  sections.filter((sec) => Boolean(division[sec.id]));

const docsFor = (division, section) => {
  const group = division[section.id];
  if (!group) return [];

  const deckUrl = safeUrl(group.deck);
  const sheetUrl = safeUrl(group.sheet);
  const deckMeta = detectPlatform(deckUrl, 'Google Slides', 'slides');
  const sheetMeta = detectPlatform(sheetUrl, 'Google Sheets', 'sheets');

  return [
    {
      title: 'Deck Presentasi',
      shortTitle: 'Deck',
      type: deckMeta.type,
      icon: deckMeta.icon,
      url: deckUrl,
    },
    {
      title: section.sheet,
      shortTitle: 'Sheet',
      type: sheetMeta.type,
      icon: sheetMeta.icon,
      url: sheetUrl,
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

  const duration = 560;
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

// Helper localStorage yang aman (tidak error di mode private/sandbox)
const storage = {
  get(key, fallback = '') {
    try {
      const v = localStorage.getItem(key);
      return v !== null ? v : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {}
  },
};

// ============================================================================
// [SECTION 3] STATE, LOCALSTORAGE & REFERENSI ELEMEN DOM
// ============================================================================
const STORAGE_KEYS = {
  theme:  'jef_rkat_theme',
  view:   'jef_rkat_view',
  recent: 'jef_rkat_recent',
};

let activeDivision = 'all';
let activePeriod = 'all';
let activeStatus = 'all'; // 'all' | 'ready' | 'pending'
let activeView = storage.get(STORAGE_KEYS.view, 'grid') === 'list' ? 'list' : 'grid';
let query = '';
let metricsRenderedOnce = false;

// Menyimpan akordeon yang terbuka ("idDivisi:idSection")
const openSections = new Set();

const grid = document.getElementById('grid');
const masterSpotlightEl = document.getElementById('masterSpotlight');
const metricsEl = document.getElementById('metrics');
const globalProgressEl = document.getElementById('globalProgress');
const divFiltersEl = document.getElementById('divFilters');
const periodFiltersEl = document.getElementById('periodFilters');
const viewToggleEl = document.getElementById('viewToggle');
const toggleAllBtn = document.getElementById('toggleAllBtn');
const recentBarEl = document.getElementById('recentBar');
const searchInput = document.getElementById('search');
const searchBox = searchInput.closest('.search');
const clearButton = document.getElementById('clear');
const toastEl = document.getElementById('toast');
const themeToggleBtn = document.getElementById('themeToggle');
const themeColorMeta = document.getElementById('themeColorMeta');
const heroMainEl = document.querySelector('.hero-main');

// ============================================================================
// [SECTION 4] SINKRONISASI URL PARAMETER (?div=, ?period=, ?status=)
// ============================================================================
function loadStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const hashId = window.location.hash.replace(/^#/, '').trim();
  const requestedDiv = params.get('div') || (hashId && hashId !== 'top' ? hashId : '');

  if (requestedDiv && divisions.some((d) => d.id === requestedDiv)) {
    activeDivision = requestedDiv;
    // Otomatis buka akordeon divisi yang dibagikan lewat link khusus
    const targetDiv = divisions.find((d) => d.id === requestedDiv);
    sectionsFor(targetDiv).forEach((s) => openSections.add(`${targetDiv.id}:${s.id}`));
  }

  const reqPeriod = params.get('period');
  if (reqPeriod === 'report' || reqPeriod === 'plan') {
    activePeriod = reqPeriod;
  }

  const reqStatus = params.get('status');
  if (reqStatus === 'ready' || reqStatus === 'pending') {
    activeStatus = reqStatus;
  }

  const reqQuery = params.get('q');
  if (reqQuery) {
    query = reqQuery;
    searchInput.value = reqQuery;
    clearButton.classList.add('show');
    searchBox?.classList.add('has-query');
  }
}

function syncUrl() {
  try {
    const url = new URL(window.location.href);
    if (activeDivision !== 'all') url.searchParams.set('div', activeDivision);
    else url.searchParams.delete('div');

    if (activePeriod !== 'all') url.searchParams.set('period', activePeriod);
    else url.searchParams.delete('period');

    if (activeStatus !== 'all') url.searchParams.set('status', activeStatus);
    else url.searchParams.delete('status');

    if (query.trim()) url.searchParams.set('q', query.trim());
    else url.searchParams.delete('q');

    window.history.replaceState(null, '', url.toString());
  } catch {}
}

function buildDivisionShareUrl(divisionId) {
  try {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      const url = new URL(window.location.origin + window.location.pathname);
      url.searchParams.set('div', divisionId);
      return url.toString();
    }
  } catch {}
  return `${window.location.href.split('#')[0].split('?')[0]}?div=${encodeURIComponent(divisionId)}`;
}

// ============================================================================
// [SECTION 5] MODE TEMA GELAP / TERANG (DARK MODE)
// ============================================================================
function applyTheme(theme) {
  const isDark = theme === 'dark';
  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isDark ? '#0e1511' : '#f5f5ef');
  }

  if (themeToggleBtn) {
    themeToggleBtn.innerHTML = icon(isDark ? 'sun' : 'moon');
    themeToggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'
    );
    themeToggleBtn.title = isDark ? 'Mode Terang' : 'Mode Gelap';
  }

  storage.set(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
}

function initTheme() {
  const saved = storage.get(STORAGE_KEYS.theme, 'light');
  applyTheme(saved);

  themeToggleBtn?.addEventListener('click', () => {
    const currentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(currentlyDark ? 'light' : 'dark');
    notify(currentlyDark ? 'Mode terang aktif.' : 'Mode gelap aktif.');
  });
}

// ============================================================================
// [SECTION 6] RIWAYAT TERAKHIR DIBUKA (RECENT LINKS)
// ============================================================================
function getRecentLinks() {
  try {
    const raw = storage.get(STORAGE_KEYS.recent, '[]');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 4) : [];
  } catch {
    return [];
  }
}

function recordRecentLink(entry) {
  if (!entry || !entry.url) return;
  const current = getRecentLinks().filter((item) => item.url !== entry.url);
  current.unshift(entry);
  storage.set(STORAGE_KEYS.recent, JSON.stringify(current.slice(0, 4)));
  renderRecentBar();
}

function renderRecentBar() {
  if (!recentBarEl) return;
  const items = getRecentLinks();

  if (!items.length) {
    recentBarEl.hidden = true;
    recentBarEl.innerHTML = '';
    return;
  }

  recentBarEl.hidden = false;
  recentBarEl.innerHTML = `
    <span class="recent-label">${icon('history')} Terakhir dibuka</span>
    <div class="recent-list">
      ${items
        .map((item) => `
          <a
            class="recent-pill"
            href="${escapeHtml(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span
              class="recent-tag"
              style="--tag-bg:${escapeHtml(item.color || '#e6eae0')};--tag-ink:${escapeHtml(item.ink || '#17251e')}"
            >
              ${escapeHtml(item.code)}
            </span>
            <span>${escapeHtml(item.label)}</span>
          </a>
        `)
        .join('')}
    </div>
    <button type="button" class="recent-clear" id="clearRecentBtn">Bersihkan</button>
  `;
}

// ============================================================================
// [SECTION 7] RENDER MASTER SPOTLIGHT, GLOBAL PROGRESS & METRIK INTERAKTIF
// ============================================================================
function resolveMasterMeta(item, url) {
  const lower = (url || '').toLowerCase();
  let fallbackPlatform = 'Google Sheets';
  let fallbackIcon = 'sheets';
  let fallbackCta = 'Buka Dokumen';

  if (lower.includes('drive.google.com')) {
    fallbackPlatform = 'Google Drive';
    fallbackIcon = 'folder';
    fallbackCta = 'Buka Folder';
  } else if (lower.includes('larksuite.com') || lower.includes('feishu.cn')) {
    fallbackPlatform = lower.includes('/sheets/') ? 'Lark Sheets' : 'Lark Wiki';
    fallbackIcon = 'lark';
    fallbackCta = 'Buka Dokumen';
  } else if (lower.includes('docs.google.com/spreadsheets')) {
    fallbackPlatform = 'Google Sheets';
    fallbackIcon = 'sheets';
    fallbackCta = 'Buka Sheet';
  } else if (lower.includes('docs.google.com/presentation')) {
    fallbackPlatform = 'Google Slides';
    fallbackIcon = 'slides';
    fallbackCta = 'Buka Deck';
  }

  return {
    platform: item.platform || fallbackPlatform,
    iconKey:  item.icon || fallbackIcon,
    cta:      item.cta || fallbackCta,
  };
}

function renderMasterSpotlight() {
  if (!masterSpotlightEl) return;
  const list =
    typeof masterLinks !== 'undefined' && Array.isArray(masterLinks)
      ? masterLinks
      : typeof masterSheet !== 'undefined'
        ? [masterSheet]
        : [];

  if (!list.length) {
    masterSpotlightEl.innerHTML = '';
    return;
  }

  const cardsHtml = list
    .map((item, idx) => {
      const url = safeUrl(item.url);
      const meta = resolveMasterMeta(item, url);
      const titleHtml = escapeHtml(item.title).replace(
        /(2026|2027)/g,
        '<span>$1</span>'
      );
      const trackCode = item.code || 'MASTER';

      return `
        <article class="master-card" style="--delay:${idx * 45}ms">
          <div class="master-card-top">
            <div class="master-card-icon is-${escapeHtml(meta.iconKey)}" aria-hidden="true">${icon(meta.iconKey)}</div>
            <div class="master-card-badges">
              <span class="master-pill">
                <span class="master-pill-dot" aria-hidden="true"></span>
                ${escapeHtml(item.badge || 'MASTER DOCUMENT')}
              </span>
              <span class="master-platform">${escapeHtml(meta.platform)}</span>
            </div>
          </div>

          <div class="master-card-info">
            <h2 class="master-card-title">${titleHtml}</h2>
            ${item.desc ? `<p class="master-card-desc">${escapeHtml(item.desc)}</p>` : ''}
          </div>

          <div class="master-card-actions">
            ${
              url
                ? `<a
                    class="master-cta-btn"
                    href="${escapeHtml(url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-code="${escapeHtml(trackCode)}"
                    data-track-label="${escapeHtml(item.title)}"
                    data-track-color="#173827"
                    data-track-ink="#d9f76a"
                  >
                    <span>${escapeHtml(meta.cta)}</span>${icon('external')}
                  </a>
                  <button
                    type="button"
                    class="master-copy-btn"
                    data-copy="${escapeHtml(url)}"
                    data-copy-title="${escapeHtml(item.title)}"
                    title="Salin tautan ${escapeHtml(item.title)}"
                    aria-label="Salin tautan ${escapeHtml(item.title)}"
                  >
                    ${icon('copy')}
                  </button>`
                : `<span class="master-cta-btn unavailable">Tautan belum tersedia</span>`
            }
          </div>
        </article>
      `;
    })
    .join('');

  masterSpotlightEl.innerHTML = `
    <div class="master-grid ${list.length === 1 ? 'is-single' : ''}">
      ${cardsHtml}
    </div>
  `;
}

function renderMetrics() {
  const allReady = divisions.reduce((sum, d) => sum + readyCount(d), 0);
  const total = divisions.reduce((sum, d) => sum + totalCount(d), 0);
  const pending = Math.max(total - allReady, 0);
  const pct = total ? Math.round((allReady / total) * 100) : 0;

  if (globalProgressEl) {
    globalProgressEl.innerHTML = `
      <div class="global-progress-meta">
        <span>Kelengkapan total seluruh divisi</span>
        <strong>${allReady}/${total} materi (${pct}%)</strong>
      </div>
      <div
        class="global-track"
        role="progressbar"
        aria-label="Kelengkapan total materi RKAT 2027"
        aria-valuenow="${pct}"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <span style="width:${pct}%"></span>
      </div>
    `;
  }

  metricsEl.innerHTML = `
    <button
      type="button"
      class="metric ${activeStatus === 'all' ? 'is-active' : ''}"
      data-status="all"
      aria-pressed="${activeStatus === 'all'}"
      title="Tampilkan semua materi"
    >
      <div class="metric-icon">${icon('people')} Total divisi</div>
      <strong data-count="${divisions.length}">${String(divisions.length).padStart(2, '0')}</strong>
      <small>Tampilkan semua</small>
    </button>

    <button
      type="button"
      class="metric ${activeStatus === 'ready' ? 'is-active' : ''}"
      data-status="ready"
      aria-pressed="${activeStatus === 'ready'}"
      title="Filter materi yang sudah tersedia"
    >
      <div class="metric-icon">${icon('file')} Tersedia</div>
      <strong data-count="${allReady}">${String(allReady).padStart(2, '0')}</strong>
      <small>${activeStatus === 'ready' ? 'Filter aktif ✓' : 'Klik untuk filter'}</small>
    </button>

    <button
      type="button"
      class="metric ${activeStatus === 'pending' ? 'is-active' : ''}"
      data-status="pending"
      aria-pressed="${activeStatus === 'pending'}"
      title="Filter materi yang belum ada"
    >
      <div class="metric-icon">${icon('clock')} Belum ada</div>
      <strong data-count="${pending}">${String(pending).padStart(2, '0')}</strong>
      <small>${activeStatus === 'pending' ? 'Filter aktif ✓' : 'Klik untuk cek'}</small>
    </button>
  `;

  if (!metricsRenderedOnce) {
    metricsEl.querySelectorAll('[data-count]').forEach((el) => {
      animateCounter(el, Number(el.dataset.count));
    });
    metricsRenderedOnce = true;
  }
}

// ============================================================================
// [SECTION 8] RENDER FILTER, VIEW SWITCHER, GRID & LIST VIEW
// ============================================================================
function renderFilters() {
  const divisionButtons = [{ id: 'all', code: 'Semua' }, ...divisions];
  divFiltersEl.innerHTML = divisionButtons
    .map((d) => `
      <button
        type="button"
        class="chip ${activeDivision === d.id ? 'active' : ''}"
        data-div="${escapeHtml(d.id)}"
        aria-pressed="${activeDivision === d.id}"
      >
        ${escapeHtml(d.code)}
      </button>
    `)
    .join('');

  const periodButtons = [
    ['all', 'Semua'],
    ['report', 'Report 2026'],
    ['plan', 'Plan 2027'],
  ];
  periodFiltersEl.innerHTML = periodButtons
    .map(([id, label]) => `
      <button
        type="button"
        class="chip ${activePeriod === id ? 'active' : ''}"
        data-period="${id}"
        aria-pressed="${activePeriod === id}"
      >
        ${label}
      </button>
    `)
    .join('');

  if (viewToggleEl) {
    viewToggleEl.innerHTML = `
      <button
        type="button"
        class="view-btn ${activeView === 'grid' ? 'active' : ''}"
        data-view="grid"
        aria-pressed="${activeView === 'grid'}"
        title="Tampilan Kartu (Grid)"
      >
        ${icon('grid')}<span>Grid</span>
      </button>
      <button
        type="button"
        class="view-btn ${activeView === 'list' ? 'active' : ''}"
        data-view="list"
        aria-pressed="${activeView === 'list'}"
        title="Tampilan Baris Ringkas (List)"
      >
        ${icon('list')}<span>List</span>
      </button>
    `;
  }

  if (toggleAllBtn) {
    toggleAllBtn.classList.toggle('is-hidden', activeView === 'list');
  }
}

function syncToggleAllButton() {
  if (!toggleAllBtn || activeView === 'list') return;
  const allTriggers = [...grid.querySelectorAll('.section-trigger')];
  const allOpen =
    allTriggers.length > 0 &&
    allTriggers.every((btn) => btn.getAttribute('aria-expanded') === 'true');

  toggleAllBtn.classList.toggle('is-expanded', allOpen);
  toggleAllBtn.setAttribute('aria-pressed', String(allOpen));
  toggleAllBtn.innerHTML = `${icon('chevrons')}<span>${allOpen ? 'Tutup Semua' : 'Buka Semua'}</span>`;
}

function matchesStatus(doc) {
  if (activeStatus === 'ready') return Boolean(doc.url);
  if (activeStatus === 'pending') return !doc.url;
  return true;
}

// Template satu baris dokumen di dalam Grid Card
function documentRow(doc, division, section) {
  const title = escapeHtml(doc.title);
  const url = escapeHtml(doc.url);
  const recentLabel = `${section.id === 'report' ? 'Report' : 'Plan'} · ${doc.shortTitle}`;

  return `
    <div class="doc ${url ? 'ready' : 'pending'}">
      <span class="file-icon ${doc.icon}">${icon(doc.icon)}</span>

      <span class="doc-label">
        ${
          url
            ? `<a
                href="${url}"
                target="_blank"
                rel="noopener noreferrer"
                data-track-code="${escapeHtml(division.code)}"
                data-track-label="${escapeHtml(recentLabel)}"
                data-track-color="${escapeHtml(division.color)}"
                data-track-ink="${escapeHtml(division.ink)}"
              >${title}<small>${doc.type}</small></a>`
            : `${title}<small>${doc.type}</small>`
        }
      </span>

      ${
        url
          ? `<span class="doc-actions">
              <button
                type="button"
                class="icon-btn"
                data-copy="${url}"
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
                data-track-code="${escapeHtml(division.code)}"
                data-track-label="${escapeHtml(recentLabel)}"
                data-track-color="${escapeHtml(division.color)}"
                data-track-ink="${escapeHtml(division.ink)}"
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

// Template satu baris ringkas di dalam List View
function renderListRow(d, secs, master, count, totalPerDivision, index) {
  const metaText = [d.schedule, d.pic ? `PIC: ${d.pic}` : ''].filter(Boolean).join(' · ');

  const docPills = secs
    .flatMap(({ s, docs }) =>
      docs.map((doc) => {
        const prefix = s.id === 'report' ? 'R26' : 'P27';
        const pillText = `${prefix} ${doc.shortTitle}`;
        const recentLabel = `${s.id === 'report' ? 'Report' : 'Plan'} · ${doc.shortTitle}`;

        if (doc.url) {
          return `
            <a
              class="list-doc-pill ready ${doc.icon}"
              href="${escapeHtml(doc.url)}"
              target="_blank"
              rel="noopener noreferrer"
              data-track-code="${escapeHtml(d.code)}"
              data-track-label="${escapeHtml(recentLabel)}"
              data-track-color="${escapeHtml(d.color)}"
              data-track-ink="${escapeHtml(d.ink)}"
              title="${escapeHtml(s.name)} — ${escapeHtml(doc.title)} (${doc.type})"
            >
              <span class="list-doc-badge">${prefix}</span>
              <span>${escapeHtml(doc.shortTitle)}</span>
              ${icon('external')}
            </a>
          `;
        }

        return `
          <span
            class="list-doc-pill pending"
            title="${escapeHtml(s.name)} — ${escapeHtml(doc.title)} belum tersedia"
          >
            <span class="list-doc-badge">${prefix}</span>
            <span>${escapeHtml(doc.shortTitle)} · Belum ada</span>
          </span>
        `;
      })
    )
    .join('');

  return `
    <article
      class="list-row"
      style="--color:${d.color};--icon-ink:${d.ink};--progress:${d.progress};--delay:${index * 45}ms"
    >
      <div class="list-identity">
        <div class="division-icon">${icon(d.icon)}</div>
        <div class="division-title-group">
          <div class="division-code-row">
            <span class="code">DIV. ${escapeHtml(d.code)}</span>
            <span class="list-progress">${count}/${totalPerDivision}</span>
          </div>
          <h3 title="${escapeHtml(d.name)}">${escapeHtml(d.name)}</h3>
          ${metaText ? `<div class="list-progress">${escapeHtml(metaText)}</div>` : ''}
        </div>
      </div>

      <div class="list-docs">${docPills}</div>

      <div class="list-right">
        ${
          master
            ? `<a
                class="list-master-btn"
                href="${escapeHtml(master)}"
                target="_blank"
                rel="noopener noreferrer"
                data-track-code="${escapeHtml(d.code)}"
                data-track-label="Master Drive"
                data-track-color="${escapeHtml(d.color)}"
                data-track-ink="${escapeHtml(d.ink)}"
              >
                ${icon('folder')}<span>Drive</span>
              </a>`
            : `<span class="list-master-btn unavailable">${icon('folder')}<span>Belum ada</span></span>`
        }
        <button
          type="button"
          class="share-btn"
          data-share-div="${escapeHtml(d.id)}"
          title="Salin link khusus divisi ${escapeHtml(d.name)}"
          aria-label="Salin link khusus divisi ${escapeHtml(d.name)}"
        >
          ${icon('share')}
        </button>
      </div>
    </article>
  `;
}

// Render seluruh Grid atau List Divisi
function render() {
  const q = query.trim().toLocaleLowerCase('id');
  const autoExpand = Boolean(q) || activePeriod !== 'all' || activeStatus !== 'all';
  const items = [];

  grid.classList.toggle('list-view', activeView === 'list');

  divisions
    .filter((d) => activeDivision === 'all' || d.id === activeDivision)
    .forEach((d) => {
      const matchDiv = `${d.name} ${d.code} ${d.pic || ''} ${d.schedule || ''} divisi`
        .toLowerCase()
        .includes(q);

      const divSections = sectionsFor(d);
      const secs = divSections
        .filter((s) => activePeriod === 'all' || activePeriod === s.id)
        .map((s) => ({
          s,
          secNumber: String(divSections.findIndex((x) => x.id === s.id) + 1).padStart(2, '0'),
          docs: docsFor(d, s).filter((doc) => {
            if (!matchesStatus(doc)) return false;
            if (!q || matchDiv) return true;
            return `${s.name} ${s.desc} ${doc.title} ${doc.type} ${doc.url ? 'tersedia' : 'belum tersedia'}`
              .toLowerCase()
              .includes(q);
          }),
        }))
        .filter((item) => item.docs.length);

      const master = safeUrl(d.masterDrive);
      const masterMatch =
        activeStatus === 'all' && q && 'link master drive divisi folder'.includes(q);

      if (!secs.length && !masterMatch) return;

      const count = readyCount(d);
      const totalPerDivision = totalCount(d);
      const progressPct = totalPerDivision ? (count / totalPerDivision) * 100 : 0;

      if (activeView === 'list') {
        items.push(renderListRow(d, secs, master, count, totalPerDivision, items.length));
        return;
      }

      const metaTags = [
        d.schedule ? `<span class="meta-tag">${escapeHtml(d.schedule)}</span>` : '',
        d.pic ? `<span class="meta-tag">PIC: ${escapeHtml(d.pic)}</span>` : '',
      ]
        .filter(Boolean)
        .join('');

      items.push(`
        <article
          class="division"
          style="--tint:${d.tint};--color:${d.color};--icon-ink:${d.ink};--progress:${d.progress};--delay:${items.length * 55}ms"
        >
          <header class="division-header">
            <div class="division-top">
              <div class="division-icon">${icon(d.icon)}</div>
              <div class="division-title-group">
                <div class="division-code-row">
                  <span class="code">DIV. ${escapeHtml(d.code)}</span>
                  <button
                    type="button"
                    class="share-btn"
                    data-share-div="${escapeHtml(d.id)}"
                    title="Salin link khusus divisi ${escapeHtml(d.name)}"
                    aria-label="Salin link khusus divisi ${escapeHtml(d.name)}"
                  >
                    ${icon('share')}
                  </button>
                </div>
                <h3 title="${escapeHtml(d.name)}">${escapeHtml(d.name)}</h3>
              </div>
            </div>

            ${metaTags ? `<div class="division-meta-tags">${metaTags}</div>` : ''}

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
                        ${docs.map((doc) => documentRow(doc, d, s)).join('')}
                      </div>
                    </div>
                  </section>
                `;
              })
              .join('')}

            <div class="master">
              ${
                master
                  ? `<a
                      class="master-link"
                      href="${escapeHtml(master)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-code="${escapeHtml(d.code)}"
                      data-track-label="Master Drive"
                      data-track-color="${escapeHtml(d.color)}"
                      data-track-ink="${escapeHtml(d.ink)}"
                    >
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
    items.join('') ||
    `<div class="empty">
      ${icon('search')}
      <strong>Dokumen tidak ditemukan</strong>
      Coba kata kunci atau ubah filter yang sedang aktif.
      <div><button type="button" class="empty-reset" id="resetFiltersBtn">Reset semua filter</button></div>
    </div>`;

  syncToggleAllButton();
}

// ============================================================================
// [SECTION 9] NOTIFIKASI TOAST & CLIPBOARD HELPER
// ============================================================================
function notify(message) {
  toastEl.textContent = message;
  toastEl.classList.add('visible');
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toastEl.classList.remove('visible'), 2400);
}

async function copyText(text, successMsg, focusEl) {
  try {
    if (!navigator.clipboard) throw new Error();
    await navigator.clipboard.writeText(text);
    notify(successMsg);
  } catch {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.append(el);
    el.select();

    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {}

    el.remove();
    focusEl?.focus();
    notify(ok ? successMsg : 'Gagal menyalin tautan.');
  }
}

function resetAllFilters() {
  activeDivision = 'all';
  activePeriod = 'all';
  activeStatus = 'all';
  query = '';
  searchInput.value = '';
  clearButton.classList.remove('show');
  searchBox?.classList.remove('has-query');
  renderMetrics();
  renderFilters();
  render();
  syncUrl();
}

// ============================================================================
// [SECTION 10] EVENT LISTENER (AKORDEON, FILTER, PENCARIAN, SHORTCUT, SHARE)
// ============================================================================

// Klik pada Kartu Khusus Dokumen Master & Referensi Utama (Salin Link & Track Recent)
masterSpotlightEl?.addEventListener('click', (e) => {
  const copyBtn = e.target.closest('[data-copy]');
  if (copyBtn) {
    const label = copyBtn.dataset.copyTitle || 'dokumen';
    copyText(
      copyBtn.dataset.copy,
      `Tautan ${label} berhasil disalin.`,
      copyBtn
    );
    return;
  }

  const trackedLink = e.target.closest('a[data-track-code]');
  if (trackedLink) {
    recordRecentLink({
      code:  trackedLink.dataset.trackCode,
      label: trackedLink.dataset.trackLabel,
      color: trackedLink.dataset.trackColor,
      ink:   trackedLink.dataset.trackInk,
      url:   trackedLink.href,
    });
  }
});

// Spotlight halus mengikuti cursor di atas kartu khusus
masterSpotlightEl?.addEventListener('pointermove', (e) => {
  const card = e.target.closest('.master-card');
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  card.style.setProperty('--my', `${e.clientY - rect.top}px`);
});

// Klik Kotak Metrik Hero untuk Filter Status (Semua / Tersedia / Belum Ada)
metricsEl.addEventListener('click', (e) => {
  const card = e.target.closest('[data-status]');
  if (!card) return;
  const targetStatus = card.dataset.status;
  activeStatus = activeStatus === targetStatus && targetStatus !== 'all' ? 'all' : targetStatus;
  renderMetrics();
  render();
  syncUrl();
});

// Filter Divisi
divFiltersEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-div]');
  if (!btn) return;
  activeDivision = btn.dataset.div;
  renderFilters();
  render();
  syncUrl();
  document.querySelector(`[data-div="${activeDivision}"]`)?.focus();
});

// Filter Periode (Report 2026 / Plan 2027)
periodFiltersEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-period]');
  if (!btn) return;
  activePeriod = btn.dataset.period;
  renderFilters();
  render();
  syncUrl();
  document.querySelector(`[data-period="${activePeriod}"]`)?.focus();
});

// Switcher Mode Tampilan (Grid / List)
viewToggleEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-view]');
  if (!btn) return;
  activeView = btn.dataset.view;
  storage.set(STORAGE_KEYS.view, activeView);
  renderFilters();
  render();
});

// Tombol Buka Semua / Tutup Semua Akordeon
toggleAllBtn?.addEventListener('click', () => {
  const sectionsInDom = [...grid.querySelectorAll('.section[data-sec-key]')];
  const shouldClose = sectionsInDom.every((sec) => sec.classList.contains('is-open'));

  sectionsInDom.forEach((sec) => {
    const key = sec.dataset.secKey;
    const trigger = sec.querySelector('.section-trigger');
    if (shouldClose) {
      openSections.delete(key);
      sec.classList.remove('is-open');
      trigger?.setAttribute('aria-expanded', 'false');
    } else {
      openSections.add(key);
      sec.classList.add('is-open');
      trigger?.setAttribute('aria-expanded', 'true');
    }
  });

  syncToggleAllButton();
});

// Pencarian Dokumen
searchInput.addEventListener('input', () => {
  query = searchInput.value;
  clearButton.classList.toggle('show', !!query);
  searchBox?.classList.toggle('has-query', !!query);
  render();
  syncUrl();
});

// Hapus Pencarian
clearButton.addEventListener('click', () => {
  searchInput.value = '';
  query = '';
  clearButton.classList.remove('show');
  searchBox?.classList.remove('has-query');
  render();
  syncUrl();
  searchInput.focus();
});

// Bersihkan Riwayat Terakhir Dibuka
recentBarEl?.addEventListener('click', (e) => {
  if (e.target.closest('#clearRecentBtn')) {
    storage.remove(STORAGE_KEYS.recent);
    renderRecentBar();
    notify('Riwayat terakhir dibuka dibersihkan.');
  }
});

// Keyboard Shortcuts ('/' untuk cari, 'Esc' untuk hapus/reset)
window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;

  if (e.key === '/' && !isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
    return;
  }

  if (e.key === 'Escape') {
    if (query) {
      searchInput.value = '';
      query = '';
      clearButton.classList.remove('show');
      searchBox?.classList.remove('has-query');
      render();
      syncUrl();
    } else if (activeDivision !== 'all' || activePeriod !== 'all' || activeStatus !== 'all') {
      resetAllFilters();
      notify('Semua filter direset.');
    } else if (document.activeElement === searchInput) {
      searchInput.blur();
    }
  }
});

// Delegasi Klik di Grid: Reset, Akordeon, Share Divisi, Salin Link & Track Recent
grid.addEventListener('click', (e) => {
  // 1. Tombol Reset pada Empty State
  if (e.target.closest('#resetFiltersBtn')) {
    resetAllFilters();
    return;
  }

  // 2. Toggle Akordeon ANNUAL REPORT / ANNUAL PLAN
  const trigger = e.target.closest('[data-toggle-sec]');
  if (trigger) {
    const key = trigger.dataset.toggleSec;
    const sectionEl = trigger.closest('.section');
    const willOpen = !sectionEl.classList.contains('is-open');

    sectionEl.classList.toggle('is-open', willOpen);
    trigger.setAttribute('aria-expanded', String(willOpen));

    if (willOpen) openSections.add(key);
    else openSections.delete(key);

    syncToggleAllButton();
    return;
  }

  // 3. Bagikan Link Khusus Divisi (?div=...)
  const shareBtn = e.target.closest('[data-share-div]');
  if (shareBtn) {
    const divId = shareBtn.dataset.shareDiv;
    const divObj = divisions.find((d) => d.id === divId);
    const shareUrl = buildDivisionShareUrl(divId);
    copyText(
      shareUrl,
      `Link khusus ${divObj ? divObj.name : 'divisi'} berhasil disalin.`,
      shareBtn
    );
    return;
  }

  // 4. Salin Tautan Dokumen
  const copyBtn = e.target.closest('[data-copy]');
  if (copyBtn) {
    copyText(copyBtn.dataset.copy, 'Tautan berhasil disalin.', copyBtn);
    return;
  }

  // 5. Catat ke Riwayat "Terakhir Dibuka" saat membuka link dokumen / drive
  const trackedLink = e.target.closest('a[data-track-code]');
  if (trackedLink) {
    recordRecentLink({
      code:  trackedLink.dataset.trackCode,
      label: trackedLink.dataset.trackLabel,
      color: trackedLink.dataset.trackColor,
      ink:   trackedLink.dataset.trackInk,
      url:   trackedLink.href,
    });
  }
});

// ============================================================================
// [SECTION 11] EFEK INTERAKTIF (CARD SPOTLIGHT, HERO PARALLAX & RIPPLE RINGAN)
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
// [SECTION 12] INISIALISASI HALAMAN
// ============================================================================
initTheme();
loadStateFromUrl();
renderMasterSpotlight();
renderMetrics();
renderFilters();
renderRecentBar();
render();
initClickRipple();
