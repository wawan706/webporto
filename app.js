/* app.js: router berbasis hash + breadcrumb otomatis. Biasanya tidak perlu diedit. */
const appEl = document.getElementById('app');
const crumbEl = document.getElementById('crumb');
const NOT_FOUND = { title: '404', render: () => '<h1>Halaman tidak ditemukan</h1><p><a href="#/">Kembali ke beranda</a></p>' };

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

  // Warna aksen mengikuti bidang materi (it / elektronika / aerospace)
  document.body.dataset.a = segments[0] === 'materi' ? segments[1] || '' : '';

  crumbEl.innerHTML = path ? buildBreadcrumb(segments) : '';
  appEl.innerHTML = page.render();
  if (page.init) page.init();

  document.title = (path ? page.title + ' | ' : '') + 'Portofolio';
  window.scrollTo(0, 0);
  appEl.focus({ preventScroll: true });
}

addEventListener('hashchange', renderRoute);
renderRoute();
