/* ui.js: ikon dan fungsi kecil penghasil HTML. Tidak perlu diubah untuk menambah materi. */

const svgIcon = (path) =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;

const ICONS = {
  cv:      svgIcon('<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="9" r="2.5"/><path d="M8 17c1-3 7-3 8 0"/>'),
  project: svgIcon('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>'),
  book:    svgIcon('<path d="M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z"/>'),
  it:      svgIcon('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9 9l-2 2 2 2M15 9l2 2-2 2"/>'),
  circuit: svgIcon('<path d="M3 12h4l2-5 4 10 2-5h6"/>'),
  rocket:  svgIcon('<path d="M12 3c3 3 4 7 3 12H9c-1-5 0-9 3-12zM9 15l-3 4M15 15l3 4M12 15v5"/><circle cx="12" cy="9" r="1.2"/>'),
};

/** Kartu navigasi. Tanpa href → kartu biasa (bukan link). */
const card = ({ href, icon, title, desc }) => {
  const inner = `${icon ? `<span class="ico-wrap">${ICONS[icon]}</span>` : ''}<h3>${title}</h3><p>${desc}</p>`;
  return href ? `<a class="card" href="#${href}">${inner}</a>` : `<div class="card">${inner}</div>`;
};
const grid   = (items) => `<div class="grid">${items.map(card).join('')}</div>`;
const figure = (svg, caption) => `<figure class="fig">${svg}<figcaption>${caption}</figcaption></figure>`;
const note   = (html) => `<div class="note">${html}</div>`;
const badges = (list) => list.map((b) => `<span class="badge">${b}</span>`).join('');

/** Halaman template untuk materi yang belum ditulis. */
const stub = (title, extra = '') => `
  <h1>${title}</h1>${extra}
  ${note('<p>Halaman template. Salin entri ini di <code>content.js</code> untuk membuat materi baru.</p>')}
  <h2>Ringkasan</h2><p>Tulis ringkasan di sini.</p>
  <h2>Konsep utama</h2><ul><li>Konsep 1</li><li>Konsep 2</li></ul>
  <h2>Referensi</h2><ul><li>[Buku atau artikel]</li></ul>`;

/** Video YouTube: terima link apa saja (watch, youtu.be, embed). Kosong → tempat kosong. */
function youtube(url, title = 'Video penjelasan') {
  const id = (url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || [])[1];
  if (!id) {
    return `<div class="video"><div>${ICONS.book}<p><b>Tempat video YouTube</b><br>Tempel link di <code>YOUTUBE_URL</code> pada file <code>chomsky.js</code>.</p></div></div>`;
  }
  return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${title}" loading="lazy" allowfullscreen
    allow="accelerometer;encrypted-media;picture-in-picture"></iframe></div>
    <p>Video tidak tampil? <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Buka di YouTube</a>.</p>`;
}
