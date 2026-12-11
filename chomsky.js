/* chomsky.js: halaman hub "Teori Bahasa dan Automata".
   Tempel link YouTube (format apa saja) di bawah ini. */
const YOUTUBE_URL = 'https://www.youtube.com/watch?v=dtNjgu-FUgg'; // contoh: 'https://www.youtube.com/watch?v=XXXXXXXXXXX'

/* ---------- Diagram ---------- */
const LAYERS_HTML = `
<figure class="fig">
  <p class="stack-hint"><b>Contoh:</b> kamu mengetik huruf A. Perintahnya turun lapis demi lapis sampai menjadi sinyal listrik.</p>
  <ol class="stack">
    ${[
      ['Model matematis', 'Aturan main ditulis sebagai rumus, tanpa peduli mesinnya. Contoh: pintu putar.', 'Kita belajar di sini'],
      ['Program dan OS', 'Aplikasi yang kamu pakai, misalnya editor teks atau browser.', 'Menerima huruf A'],
      ['Instruksi prosesor', 'Perintah dasar yang dimengerti prosesor: jumlahkan, pindahkan data.', 'Huruf A jadi angka 65'],
      ['Gerbang logika', 'Rangkaian kecil yang memutuskan sesuatu dari 0 dan 1 (AND, OR, NOT).', 'Angka 65 diolah'],
      ['Transistor dan listrik', 'Saklar mikroskopis: hidup = 1, mati = 0.', 'Menjadi 01000001'],
    ].map(([t, d, e], i) => `<li class="${i === 0 ? 'top' : ''}"><div><b>${t}</b><span>${d}</span></div><em>${e}</em></li>`).join('')}
  </ol>
  <p class="stack-axis"><span>Lebih abstrak (ide)</span><span>Lebih fisik (benda nyata)</span></p>
  <figcaption>Gambar 1. Lima lapisan komputer. Teori automata ada di lapisan paling atas.</figcaption>
</figure>`;

const DIAGRAM_CHOMSKY = `
<div class="hier" role="group" aria-label="Peta interaktif Hierarki Chomsky">
  <div class="grid">
    <svg viewBox="0 0 340 340" role="group" aria-label="Empat lingkaran konsentris Hierarki Chomsky">
      <a href="#/materi/it/teori-komputasi/automata/tipe0" role="link" tabindex="0" aria-label="Buka materi Tipe 0, tanpa batasan" data-type="tipe0" class="soon">
        <circle cx="170" cy="170" r="145" fill="color-mix(in srgb,var(--accent) 6%,transparent)" stroke="var(--border)"/>
        <text class="hier-label" x="170" y="40" text-anchor="middle" fill="var(--text)">Tipe 0</text>
        <text class="hier-status" x="170" y="54" text-anchor="middle" fill="var(--muted)">segera hadir</text>
      </a>
      <a href="#/materi/it/teori-komputasi/automata/tipe1" role="link" tabindex="0" aria-label="Buka materi Tipe 1, sensitif konteks" data-type="tipe1" class="soon">
        <circle cx="170" cy="170" r="110" fill="color-mix(in srgb,var(--accent) 12%,transparent)" stroke="var(--border)"/>
        <text class="hier-label" x="170" y="77" text-anchor="middle" fill="var(--text)">Tipe 1</text>
        <text class="hier-status" x="170" y="91" text-anchor="middle" fill="var(--muted)">segera hadir</text>
      </a>
      <a href="#/materi/it/teori-komputasi/automata/tipe2" role="link" tabindex="0" aria-label="Buka materi Tipe 2, bahasa bebas konteks" data-type="tipe2">
        <circle cx="170" cy="170" r="75" fill="color-mix(in srgb,var(--accent) 22%,transparent)" stroke="var(--border)"/>
        <text class="hier-label" x="170" y="119" text-anchor="middle" fill="var(--text)">Tipe 2</text>
      </a>
      <a href="#/materi/it/teori-komputasi/automata/tipe3" role="link" tabindex="0" aria-label="Buka materi Tipe 3, bahasa reguler" data-type="tipe3">
        <circle cx="170" cy="170" r="40" fill="color-mix(in srgb,var(--accent) 45%,transparent)" stroke="var(--accent)" stroke-width="2"/>
        <text class="hier-label" x="170" y="174" text-anchor="middle" fill="var(--text)">Tipe 3</text>
      </a>
    </svg>
    <nav aria-label="Daftar materi Hierarki Chomsky">
      <a class="card hier-link soon" href="#/materi/it/teori-komputasi/automata/tipe0" data-type="tipe0"><span class="hier-label"><b>Tipe 0: Tanpa batasan</b><br><small class="hier-status">segera hadir</small></span></a>
      <a class="card hier-link soon" href="#/materi/it/teori-komputasi/automata/tipe1" data-type="tipe1"><span class="hier-label"><b>Tipe 1: Sensitif konteks</b><br><small class="hier-status">segera hadir</small></span></a>
      <a class="card hier-link" href="#/materi/it/teori-komputasi/automata/tipe2" data-type="tipe2"><span class="hier-label"><b>Tipe 2: Bebas konteks</b><br><small class="hier-status">Sudah ada materi</small></span></a>
      <a class="card hier-link" href="#/materi/it/teori-komputasi/automata/tipe3" data-type="tipe3"><span class="hier-label"><b>Tipe 3: Bahasa reguler</b><br><small class="hier-status">Sudah ada materi</small></span></a>
    </nav>
  </div>
</div>`;

/* ---------- Artikel hub ---------- */
const ARTIKEL_CHOMSKY = `
<h1>Teori Bahasa dan Automata</h1>
<p class="lead">Ini peta besar tentang cara komputer mengenali pola. Ada empat tingkat kemampuan, dan tiap tipe punya halaman sendiri untuk dipelajari pelan-pelan.</p>

<h2>Video penjelasan 4 layer Chomsky</h2>
<p>Tonton ini dulu untuk gambaran singkat, lalu baca detailnya di bawah.</p>
${youtube(YOUTUBE_URL, 'Penjelasan sederhana 4 layer Hierarki Chomsky')}

<h2>Gambaran besar, komputer itu berlapis</h2>
<p>Bayangkan komputer seperti gedung bertingkat. Tiap lantai hanya peduli pada lantai di bawahnya.</p>
<ul>
  <li><b>Listrik dan transistor:</b> saklar super kecil yang hidup (1) atau mati (0).</li>
  <li><b>Gerbang logika:</b> beberapa saklar digabung agar bisa memutuskan sesuatu, misalnya AND dan OR.</li>
  <li><b>Instruksi prosesor:</b> daftar perintah dasar seperti "jumlahkan" dan "pindahkan data".</li>
  <li><b>Program dan OS:</b> aplikasi yang kita pakai, tersusun dari perintah-perintah tadi.</li>
  <li><b>Model matematis:</b> lantai teratas. Semua detail fisik dibuang, tinggal aturan mainnya.</li>
</ul>
${LAYERS_HTML}

<h2>Kenapa butuh mesin abstrak?</h2>
<p>Komputer asli terlalu rumit untuk dianalisis. Jadi para ilmuwan membuat <b>mesin bayangan</b> yang disebut <b>automata</b>. Contoh nyata yang mirip: pintu putar (turnstile) stasiun. Ia punya dua keadaan, <i>terkunci</i> dan <i>terbuka</i>. Koin membuatnya terbuka, dorongan membuatnya terkunci lagi. Itu sudah sebuah automata.</p>
${note(`<p><b>Istilah penting.</b> <b>String</b> = deretan simbol (misal <code>0110</code>). <b>Bahasa</b> = kumpulan string yang dianggap valid. <b>Automata</b> = mesin yang membaca string lalu menjawab <i>diterima</i> atau <i>ditolak</i>.</p>`)}
<p>Jadi "mengenali pola" berarti memeriksa: apakah string ini anggota bahasa tertentu? Email valid, kata kunci pemrograman, dan nomor telepon semuanya contoh bahasa.</p>

<h2>Hierarki Chomsky, empat tingkat kemampuan</h2>
<p>Tidak semua pola sama sulitnya. Noam Chomsky mengelompokkan bahasa menjadi 4 tingkat menurut <b>seberapa kuat mesin yang dibutuhkan</b>. Tingkat yang lebih dalam lebih sederhana, dan semuanya tercakup oleh tingkat di luarnya.</p>
${DIAGRAM_CHOMSKY}
<table>
  <tr><th>Tipe</th><th>Nama</th><th>Mesin</th><th>Analogi memori</th></tr>
  <tr><td><a href="#/materi/it/teori-komputasi/automata/tipe3" aria-label="Buka materi Tipe 3, bahasa reguler">Tipe 3</a></td><td>Reguler</td><td>Finite automaton</td><td>Hanya ingat posisi sekarang</td></tr>
  <tr><td><a href="#/materi/it/teori-komputasi/automata/tipe2" aria-label="Buka materi Tipe 2, bahasa bebas konteks">Tipe 2</a></td><td>Bebas konteks</td><td>Pushdown</td><td>Punya tumpukan catatan</td></tr>
  <tr><td><a href="#/materi/it/teori-komputasi/automata/tipe1" aria-label="Buka materi Tipe 1, sensitif konteks">Tipe 1</a></td><td>Sensitif konteks</td><td>Linear-bounded</td><td>Pita catatan terbatas</td></tr>
  <tr><td><a href="#/materi/it/teori-komputasi/automata/tipe0" aria-label="Buka materi Tipe 0, tanpa batasan">Tipe 0</a></td><td>Tanpa batasan</td><td>Mesin Turing</td><td>Pita catatan tak terbatas</td></tr>
</table>
<p>Klik lingkaran untuk membuka materinya. Daftar tautan di samping juga bisa dipakai, terutama di layar HP.</p>
<p>Urutan ini dibaca dari dalam ke luar: makin ke luar, mesin makin kuat tetapi makin sulit dianalisis. Mulai dari Tipe 3 untuk melihat contoh paling sederhana.</p>

<h2>Pemanfaatan pengetahuan teori bahasa dan automata</h2>
<p>Teori ini bukan hanya untuk ujian. Teori ini dipakai di compiler, pencarian teks, rangkaian digital, game dan robot, serta keamanan jaringan.</p>
<div id="hub-app-grid"></div>
<p><a class="btn ghost" href="#/materi/it/teori-komputasi/automata/pemanfaatan">Lihat semua penerapan</a></p>`;

function initHub() {
  const appGridContainer = document.getElementById('hub-app-grid');
  if (appGridContainer) appGridContainer.innerHTML = appGrid();
  const links = [...document.querySelectorAll('.hier [data-type]')];
  const updateType = (type) => {
    const active = links.some((link) =>
      link.dataset.type === type && (link.matches(':hover') || link === document.activeElement));
    links.filter((link) => link.dataset.type === type)
      .forEach((link) => link.classList.toggle('on', active));
  };

  links.forEach((link) => {
    ['mouseenter', 'mouseleave', 'focus', 'blur'].forEach((eventName) => {
      link.addEventListener(eventName, () => updateType(link.dataset.type));
    });
  });
}
