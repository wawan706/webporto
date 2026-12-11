/* app.js: router berbasis hash + breadcrumb otomatis. Biasanya tidak perlu diedit. */
const appEl = document.getElementById('app');
const crumbEl = document.getElementById('crumb');
const themeToggleEl = document.getElementById('theme-toggle');
const themeLabelEl = themeToggleEl.querySelector('.theme-label');
const THEME_STORAGE_KEY = 'webporto-theme';
const NOT_FOUND = { title: '404', render: () => '<h1>Halaman tidak ditemukan</h1><p><a href="#/">Kembali ke beranda</a></p>' };
let currentPage = null;

function setTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  themeLabelEl.textContent = isDark ? 'Terang' : 'Gelap';
  themeToggleEl.setAttribute('aria-label', `Aktifkan tema ${isDark ? 'terang' : 'gelap'}`);
  themeToggleEl.title = `Aktifkan tema ${isDark ? 'terang' : 'gelap'}`;
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
} catch (error) {
  console.warn('Preferensi tema tidak dapat dibaca; menggunakan tema gelap.', error);
}
setTheme(savedTheme === 'light' ? 'light' : 'dark');

themeToggleEl.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (error) {
    console.warn('Preferensi tema tidak dapat disimpan; perubahan hanya berlaku sampai halaman dimuat ulang.', error);
  }
});

function buildBreadcrumb(segments) {
  let path = '';
  const parts = ['<a href="#/">Beranda</a>'];
  segments.forEach((seg, i) => {
    path += '/' + seg;
    const title = (PAGES[path] || {}).title || seg;
    parts.push(i === segments.length - 1 ? `<span aria-current="page">${title}</span>` : `<a href="#${path}">${title}</a>`);
  });
  return parts.join('<i>/</i>');
}

function renderRoute() {
  const path = location.hash.replace(/^#/, '').replace(/^\/$/, '');
  const page = PAGES[path] || NOT_FOUND;
  const segments = path.split('/').filter(Boolean);

  if (currentPage && currentPage.cleanup) currentPage.cleanup();

  // Warna aksen mengikuti bidang materi (it / elektronika / aerospace)
  const materiIndex = segments.indexOf('materi');
  document.body.dataset.a = materiIndex >= 0 ? segments[materiIndex + 1] || '' : '';

  crumbEl.innerHTML = path ? buildBreadcrumb(segments) : '';
  appEl.innerHTML = page.render();
  appEl.classList.toggle('home-page', path === '');
  currentPage = page;
  if (page.init) page.init();

  document.title = (path ? page.title + ' | ' : '') + 'Portofolio';
  window.scrollTo(0, 0);
  appEl.focus({ preventScroll: true });
}

addEventListener('hashchange', renderRoute);
renderRoute();
