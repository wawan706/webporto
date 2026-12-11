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
  compiler:svgIcon('<path d="M9 5H6a2 2 0 00-2 2v3l3 2-3 2v3a2 2 0 002 2h3M15 5h3a2 2 0 012 2v3l-3 2 3 2v3a2 2 0 01-2 2h-3"/>'),
  regex:   svgIcon('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7v7M7 10.5h7M8 8l5 5M13 8l-5 5"/>'),
  chip:    svgIcon('<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 10h4v4h-4z"/>'),
  robot:   svgIcon('<rect x="5" y="8" width="14" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6M3 12v4M21 12v4"/><circle cx="12" cy="3" r="1"/>'),
  shield:  svgIcon('<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="M9 12l2 2 4-4"/>'),
};

/** Kartu navigasi. Tanpa href → kartu biasa (bukan link). */
const card = ({ href, icon, title, desc, featured, tag, art }) => {
  const inner = `${tag ? `<span class="tag-top">${tag}</span>` : ''}${icon ? `<span class="ico-wrap">${ICONS[icon]}</span>` : ''}${art ? `<div class="art">${art}</div>` : ''}<h3>${title}</h3><p>${desc}</p>`;
  const classes = featured ? 'card featured' : 'card';
  return href ? `<a class="${classes}" href="#${href}">${inner}</a>` : `<div class="${classes}">${inner}</div>`;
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
    return `<div class="video"><div>${ICONS.book}<p><b>Tempat video YouTube</b><br>Tempel link di <code>YOUTUBE_URL</code> pada halaman materi.</p></div></div>`;
  }
  return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${title}" loading="lazy" allowfullscreen
    allow="accelerometer;encrypted-media;picture-in-picture"></iframe></div>
    <p>Video tidak tampil? <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Buka di YouTube</a>.</p>`;
}
