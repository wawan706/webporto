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

const topicArt = (type) => {
  const commonStart = '<svg viewBox="0 0 420 180" role="img" aria-hidden="true">';
  const commonEnd = '</svg>';
  const art = {
    power: '<path d="M210 24v132M168 156h84M178 156l32-132M242 156l-32-132M182 76h56M174 112h72" fill="none" stroke="var(--accent)" stroke-width="5"/><path d="M210 24l-32 52m32-52l32 52M178 76l32 36m32-36l-32 36" fill="none" stroke="var(--text)" stroke-width="3"/>',
    electronics: '<rect x="145" y="48" width="130" height="84" rx="12" fill="var(--surface)" stroke="var(--accent)" stroke-width="4"/><path d="M170 72h80M170 108h80M210 48v84M145 72H78M275 108h67" fill="none" stroke="var(--text)" stroke-width="4"/><circle cx="210" cy="90" r="18" fill="var(--soft)" stroke="var(--accent)" stroke-width="4"/>',
    telecom: '<circle cx="210" cy="138" r="8" fill="var(--accent)"/><path d="M210 138V52M210 52c-22 22-22 58 0 86M210 52c22 22 22 58 0 86M210 52c-42 42-42 86 0 86M210 52c42 42 42 86 0 86" fill="none" stroke="var(--accent)" stroke-width="4"/>',
    control: '<circle cx="210" cy="92" r="58" fill="var(--surface)" stroke="var(--accent)" stroke-width="5"/><path d="M210 92l34-38M210 92l-52 10" fill="none" stroke="var(--text)" stroke-width="5"/><circle cx="210" cy="92" r="8" fill="var(--accent)"/><path d="M150 120h120" stroke="var(--muted)" stroke-width="3"/>',
    computer: '<rect x="92" y="38" width="236" height="112" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="5"/><rect x="112" y="58" width="196" height="72" rx="5" fill="var(--surface-2)"/><path d="M76 150h268l-18 18H94z" fill="var(--soft)" stroke="var(--text)" stroke-width="4"/>',
    code: '<rect x="70" y="34" width="280" height="112" rx="12" fill="var(--surface)" stroke="var(--accent)" stroke-width="4"/><path d="M150 70l-38 30 38 30M270 70l38 30-38 30M230 58l-40 84" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round"/>',
    data: '<rect x="82" y="42" width="256" height="96" rx="12" fill="var(--surface)" stroke="var(--accent)" stroke-width="4"/><ellipse cx="210" cy="58" rx="128" ry="24" fill="var(--soft)" stroke="var(--accent)" stroke-width="4"/><path d="M82 58v62c0 13 57 24 128 24s128-11 128-24V58" fill="none" stroke="var(--text)" stroke-width="4"/>',
    chip: '<rect x="150" y="50" width="120" height="80" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="5"/><rect x="178" y="78" width="64" height="24" rx="4" fill="var(--soft)" stroke="var(--text)" stroke-width="3"/><path d="M170 50V20M210 50V20M250 50V20M170 130v30M210 130v30M250 130v30M150 70H120M150 110H120M270 70h30M270 110h30" stroke="var(--text)" stroke-width="4"/>',
    oop: '<circle cx="210" cy="68" r="28" fill="var(--soft)" stroke="var(--accent)" stroke-width="4"/><circle cx="150" cy="128" r="28" fill="var(--surface)" stroke="var(--text)" stroke-width="4"/><circle cx="270" cy="128" r="28" fill="var(--surface)" stroke="var(--text)" stroke-width="4"/><path d="M210 96l-60 32M210 96l60 32" stroke="var(--accent)" stroke-width="4"/>',
    automata: '<circle cx="100" cy="130" r="30" fill="var(--surface)" stroke="var(--text)" stroke-width="4"/><circle cx="210" cy="70" r="30" fill="var(--soft)" stroke="var(--accent)" stroke-width="4"/><circle cx="320" cy="130" r="30" fill="var(--surface)" stroke="var(--text)" stroke-width="4"/><path d="M128 112l54-30M238 88l54 24M130 130h160" fill="none" stroke="var(--accent)" stroke-width="4"/>',
    os: '<rect x="100" y="40" width="220" height="100" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="4"/><path d="M100 78h220M150 78v62M210 78v62M270 78v62" stroke="var(--text)" stroke-width="4"/>',
    network: '<circle cx="210" cy="90" r="24" fill="var(--soft)" stroke="var(--accent)" stroke-width="4"/><circle cx="90" cy="140" r="18" fill="var(--surface)" stroke="var(--text)" stroke-width="4"/><circle cx="330" cy="140" r="18" fill="var(--surface)" stroke="var(--text)" stroke-width="4"/><path d="M190 108l-82 24M230 108l82 24M210 114v34" stroke="var(--accent)" stroke-width="4"/>',
    airflow: '<path d="M80 90c70-60 100 60 180 0s90 20 90 20M80 130c80-40 120 40 220-20" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>',
    structure: '<path d="M80 130l80-80 70 80 110-100M80 130h260M160 50v80M230 130V50" fill="none" stroke="var(--text)" stroke-width="5"/><circle cx="160" cy="50" r="8" fill="var(--accent)"/>',
    propulsion: '<path d="M130 60h150l60 30-60 30H130z" fill="var(--surface)" stroke="var(--accent)" stroke-width="5"/><path d="M130 70H90v40h40M130 90H60" fill="none" stroke="var(--text)" stroke-width="5"/>',
    avionics: '<rect x="145" y="48" width="130" height="84" rx="12" fill="var(--surface)" stroke="var(--accent)" stroke-width="5"/><circle cx="210" cy="90" r="22" fill="var(--soft)" stroke="var(--text)" stroke-width="4"/><path d="M210 68v44M188 90h44" stroke="var(--accent)" stroke-width="3"/>',
    ai: '<circle cx="210" cy="90" r="48" fill="var(--surface)" stroke="var(--accent)" stroke-width="5"/><circle cx="210" cy="90" r="8" fill="var(--accent)"/><path d="M210 42v-18M210 138v18M162 90h-18M258 90h18M176 56l-14-14M244 124l14 14" stroke="var(--text)" stroke-width="4"/>',
    math: '<text x="210" y="118" text-anchor="middle" fill="var(--accent)" font-size="82" font-family="var(--mono)">1+1</text>',
    calculus: '<path d="M70 145C120 145 130 38 210 38s90 107 140 107" fill="none" stroke="var(--accent)" stroke-width="6"/><path d="M70 145h280M210 38v107" fill="none" stroke="var(--text)" stroke-width="3"/>',
    algebra: '<rect x="128" y="42" width="164" height="96" rx="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="4"/><text x="210" y="112" text-anchor="middle" fill="var(--text)" font-size="54" font-family="var(--mono)">x, y</text>',
    probability: '<rect x="175" y="45" width="70" height="90" rx="12" fill="var(--surface)" stroke="var(--accent)" stroke-width="5"/><circle cx="195" cy="70" r="6" fill="var(--accent)"/><circle cx="225" cy="105" r="6" fill="var(--accent)"/><circle cx="210" cy="88" r="6" fill="var(--accent)"/>',
  };
  return commonStart + (art[type] || art.computer) + commonEnd;
};

const topicCard = (href, title, art) =>
  `<a class="topic-box topic-link topic-card" href="#${href}"><h3>${title}</h3><div class="topic-art">${topicArt(art)}</div></a>`;

const subtopicPage = (title, description) => `
  <h1>${title}</h1>
  <p class="lead">${description}</p>
  <h2>Ringkasan</h2>
  <p>Materi ini membahas konsep dasar, hubungan antarbagian, dan penerapannya dalam bidang terkait.</p>
  <h2>Konsep utama</h2>
  <ul><li>Konsep dasar dan terminologi</li><li>Prinsip kerja atau metode utama</li><li>Contoh penerapan dan latihan</li></ul>
  <h2>Referensi</h2>
  <ul><li>[Buku, artikel, atau dokumentasi teknis]</li></ul>`;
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
