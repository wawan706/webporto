const APP_CARDS = [
  {
    id: 'compiler',
    title: 'Perancangan Kompiler dan Interpreter',
    desc: 'Lexer mengenali token dan parser memeriksa susunannya memakai aturan tata bahasa.',
    icon: 'compiler',
    featured: true,
    tag: 'Paling utama digunakan',
    art: '<svg viewBox="0 0 96 64" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M28 15 10 32l18 17M68 15l18 17-18 17M58 9 38 55"/><path d="M35 8h26v48H35z" opacity=".55"/></svg>',
  },
  {
    id: 'regex',
    title: 'Pencocokan Pola Teks (Regex)',
    desc: 'Regex membantu mencari pola teks, memvalidasi input, dan memproses teks.',
    icon: 'regex',
    art: '<svg viewBox="0 0 96 64" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="39" cy="27" r="17"/><path d="m52 40 19 17M30 27h18M39 18v18M71 13h14M71 25h10"/></svg>',
  },
  {
    id: 'hardware',
    title: 'Desain Perangkat Keras dan Sirkuit Digital',
    desc: 'Finite State Machine menjadi dasar rangkaian sekuensial dan unit kontrol.',
    icon: 'chip',
    art: '<svg viewBox="0 0 96 64" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="34" y="12" width="30" height="40" rx="4"/><path d="M42 20h14v12H42zM42 40h14M24 20h10M24 32h10M24 44h10M64 20h10M64 32h10M64 44h10"/></svg>',
  },
  {
    id: 'ai',
    title: 'Kecerdasan Buatan dan Robotika',
    desc: 'Finite State Machine menata perubahan perilaku karakter game dan robot.',
    icon: 'robot',
    art: '<svg viewBox="0 0 96 64" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="28" y="16" width="40" height="34" rx="10"/><path d="M48 7v9M39 31h.1M57 31h.1M39 41h18M20 27v12M76 27v12"/><circle cx="48" cy="6" r="2"/></svg>',
  },
  {
    id: 'security',
    title: 'Keamanan Siber dan Protokol Jaringan',
    desc: 'Pola otomata dan state membantu memeriksa paket serta urutan pesan.',
    icon: 'shield',
    art: '<svg viewBox="0 0 96 64" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m48 7 22 9v15c0 14-10 22-22 27-12-5-22-13-22-27V16z"/><path d="m38 32 7 7 14-15"/></svg>',
  },
  {
    id: 'bioinformatika',
    title: 'Bioinformatika: Pencarian Pola DNA',
    desc: 'Regex dan automata dapat mencari motif pada urutan DNA dari alfabet A, C, G, dan T.',
    icon: 'regex',
    art: '<svg viewBox="0 0 96 64" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 8c34 10 34 38 0 48M66 8C32 18 32 46 66 56M36 14h24M30 26h36M30 38h36M36 50h24"/><circle cx="30" cy="8" r="2"/><circle cx="66" cy="56" r="2"/></svg>',
  },
];

function appGrid() {
  const base = '/materi/it/teori-komputasi/automata/pemanfaatan';
  return grid(APP_CARDS.map(({ id, ...cardData }) => ({ ...cardData, href: `${base}/${id}` })));
}

const ARTIKEL_PEMANFAATAN = `
<h1>Pemanfaatan Teori Bahasa Formal dan Automata</h1>
<p class="lead">Gagasan tentang pola, tata bahasa, dan state muncul di banyak alat yang dipakai sehari-hari.</p>
${appGrid()}
${note('<p>Kompiler adalah penerapan paling utama. Lexer memakai Tipe 3 untuk mengenali token, sedangkan parser memakai Tipe 2 untuk memeriksa susunan token.</p>')}`;

const COMPILER_HTML = `
<h1>Perancangan Kompiler dan Interpreter</h1>
<p class="lead">Kompiler membaca kode dalam beberapa tahap. Setiap tahap memeriksa bentuk yang berbeda.</p>
<p>Lexer memakai DFA atau NFA untuk memecah kode menjadi token, misalnya kata kunci, nama variabel, dan operator. Parser memakai CFG dan PDA untuk memeriksa apakah susunan token mengikuti tata bahasa pemrograman.</p>
${figure('<svg viewBox="0 0 760 150" role="img" aria-label="Alur source code ke pohon sintaks melalui lexer dan parser"><path class="line" d="M125 75h55M270 75h55M420 75h55M575 75h55"/><rect class="box" x="10" y="45" width="115" height="60" rx="10"/><rect class="hot" x="180" y="45" width="90" height="60" rx="10"/><rect class="box" x="325" y="45" width="95" height="60" rx="10"/><rect class="hot" x="475" y="45" width="100" height="60" rx="10"/><rect class="box" x="630" y="45" width="120" height="60" rx="10"/><text x="67" y="80" text-anchor="middle">Source code</text><text x="225" y="80" text-anchor="middle">Lexer</text><text x="372" y="80" text-anchor="middle">Token</text><text x="525" y="80" text-anchor="middle">Parser</text><text x="690" y="80" text-anchor="middle">Pohon sintaks</text><text x="225" y="125" text-anchor="middle">DFA/NFA, Tipe 3</text><text x="525" y="125" text-anchor="middle">CFG/PDA, Tipe 2</text></svg>', 'Lexer mengubah teks menjadi token, lalu parser memeriksa susunan token.') }
<section class="demo" aria-label="Demo lexer dan parser sederhana">
  <h2>Demo: Lexer dan pemeriksa pasangan kurung</h2>
  <p class="demo-help">Klik <strong>Jalankan lexer</strong> untuk memecah contoh kode. Setelah token muncul, klik <strong>Langkah</strong> untuk memeriksa tanda kurung satu per satu.</p>
  <label for="cmp-source">Kode contoh</label>
  <textarea id="cmp-source" rows="3" maxlength="500">if (x &gt; 10) { y = 5; }</textarea>
  <button class="btn" id="cmp-run" type="button">Jalankan lexer</button>
  <div id="cmp-results" hidden>
    <h3>1. Lexer: bagian-bagian kode yang ditemukan</h3>
    <p>Kata kunci, nama, angka, operator, dan tanda baca ditampilkan sebagai token yang berbeda.</p>
    <div class="tape" id="cmp-tokens" aria-live="polite"></div>
    <h3>2. Parser: periksa pasangan tanda kurung</h3>
    <p id="cmp-parser-input"></p>
    <div class="stack-vis" id="cmp-stack" role="list" aria-label="Tumpukan pasangan kurung"></div>
    <div class="sim-bar" role="group" aria-label="Kontrol parser">
      <button class="btn" id="cmp-step" type="button" aria-label="Periksa karakter berikutnya" disabled>Langkah</button>
      <button class="btn ghost" id="cmp-reset" type="button" disabled>Ulang</button>
    </div>
    <p id="cmp-parser-status" aria-live="polite"></p>
  </div>
</section>`;

const REGEX_HTML = `
<h1>Pencocokan Pola Teks dengan Regex</h1>
<p class="lead">Regex adalah cara ringkas untuk menulis pola. Mesin dapat memakai pola itu untuk mencari atau memeriksa teks.</p>
<p>Fitur pencarian editor dan validasi format input dapat memakai regex yang dijalankan sebagai NFA atau DFA. Regex juga membantu tahap awal pemrosesan bahasa, seperti tokenization, stemming sederhana, dan pengecekan ejaan.</p>
${figure('<svg viewBox="0 0 620 145" role="img" aria-label="Alur pola regex ke NFA, DFA, lalu hasil cocok atau tidak"><path class="line" d="M145 70h70M315 70h70M485 70h55"/><rect class="hot" x="25" y="40" width="120" height="60" rx="12"/><circle class="box" cx="265" cy="70" r="38"/><circle class="box" cx="435" cy="70" r="38"/><rect class="box" x="540" y="40" width="70" height="60" rx="12"/><text x="85" y="75" text-anchor="middle">Regex</text><text x="265" y="75" text-anchor="middle">NFA</text><text x="435" y="75" text-anchor="middle">DFA</text><text x="575" y="66" text-anchor="middle">Cocok /</text><text x="575" y="84" text-anchor="middle">tidak</text></svg>', 'Satu pola bisa dijalankan sebagai mesin yang memeriksa teks.') }
<section class="demo" aria-label="Demo pencarian regex dan pemrosesan bahasa">
  <h2>Demo pencocokan pola</h2>
  <p class="demo-help">Pilih contoh atau ubah regex dan teks uji, lalu klik <strong>Uji pola</strong>. Hasil cocok dan bagian teks yang sesuai baru muncul setelah tombol ditekan.</p>
  <label for="rgx-preset">Contoh pola
    <select id="rgx-preset">
      <option value="email">Format email</option>
      <option value="phone">Nomor telepon Indonesia</option>
      <option value="password">Kata sandi kuat</option>
      <option value="word">Cari kata</option>
      <option value="custom">Regex sendiri</option>
    </select>
  </label>
  <label for="rgx-pattern">Regex
    <input id="rgx-pattern" type="text" maxlength="80" value="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}">
  </label>
  <label for="rgx-text">Teks uji
    <textarea id="rgx-text" rows="3" maxlength="300">Hubungi saya di belajar@example.com</textarea>
  </label>
  <button class="btn" id="rgx-run" type="button">Uji pola</button>
  <div id="rgx-result" hidden>
    <p id="rgx-status" aria-live="polite"></p>
    <div id="rgx-highlight" class="note" aria-label="Teks dengan bagian yang cocok disorot"></div>
  </div>
  <h3>Mini-demo NLP: tokenization dan stemming sederhana</h3>
  <p class="demo-help">Klik tombol untuk memisahkan kalimat menjadi kata, lalu melihat contoh pemotongan imbuhan sederhana.</p>
  <label for="rgx-nlp-text">Kalimat
    <input id="rgx-nlp-text" type="text" value="melihat dituliskan makanan">
  </label>
  <button class="btn" id="rgx-nlp-run" type="button">Pecah dan potong imbuhan</button>
  <p id="rgx-nlp-output" aria-live="polite" hidden></p>
</section>`;

const HARDWARE_HTML = `
<h1>Desain Perangkat Keras dan Sirkuit Digital</h1>
<p class="lead">Rangkaian sekuensial menyimpan state (kondisi saat ini) dan memakai logika untuk menentukan kondisi berikutnya.</p>
<p>Finite State Machine menjadi dasar counter, register, unit kontrol pada CPU, lampu lalu lintas, dan mesin penjual otomatis.</p>
${figure('<svg viewBox="0 0 620 160" role="img" aria-label="State saat ini masuk ke register, lalu logika menghitung state berikutnya"><rect class="box" x="20" y="45" width="150" height="65" rx="12"/><rect class="hot" x="235" y="45" width="150" height="65" rx="12"/><rect class="box" x="450" y="45" width="150" height="65" rx="12"/><path class="line" d="M170 77h65M385 77h65M525 110C525 145 95 145 95 110"/><text x="95" y="75" text-anchor="middle">Logika</text><text x="95" y="94" text-anchor="middle">next-state</text><text x="310" y="82" text-anchor="middle">Register</text><text x="525" y="75" text-anchor="middle">State</text><text x="525" y="94" text-anchor="middle">berikutnya</text></svg>', 'Register menyimpan state; logika memilih perubahan saat menerima input.') }
<section class="demo" aria-label="Demo counter lampu lalu lintas dan vending machine">
  <h2>Demo A: Lampu lalu lintas</h2>
  <p class="demo-help">Urutannya Merah → Hijau → Kuning → Merah. Klik <strong>Tick</strong> untuk satu pergantian, atau <strong>Mulai otomatis</strong> untuk menjalankannya setiap detik.</p>
  <div id="hw-light-fsm"></div>
  <p id="hw-light-state" aria-live="polite" hidden></p>
  <div class="sim-bar" role="group" aria-label="Kontrol lampu lalu lintas">
    <button class="btn" id="hw-light-tick" type="button">Tick</button>
    <button class="btn ghost" id="hw-light-auto" type="button" aria-pressed="false">Mulai otomatis</button>
  </div>

  <h2>Demo B: Mesin penjual otomatis</h2>
  <p class="demo-help">Saldo mulai dari 0 dan harga barang 3000. Masukkan koin 1000 atau 2000; jika saldo cukup, klik <strong>Ambil barang</strong>. Hasil saldo dan kembalian muncul setelah tindakan.</p>
  <div id="hw-vend-fsm"></div>
  <p id="hw-vend-balance" aria-live="polite" hidden></p>
  <p id="hw-vend-status" aria-live="polite" hidden></p>
  <div class="sim-bar" role="group" aria-label="Masukkan koin ke mesin">
    <button class="btn" id="hw-coin-1000" type="button" aria-label="Masukkan koin 1000">Koin 1000</button>
    <button class="btn" id="hw-coin-2000" type="button" aria-label="Masukkan koin 2000">Koin 2000</button>
    <button class="btn ghost" id="hw-vend-take" type="button">Ambil barang</button>
    <button class="btn ghost" id="hw-vend-reset" type="button">Ulang</button>
  </div>
</section>`;

const AI_HTML = `
<h1>Kecerdasan Buatan dan Robotika</h1>
<p class="lead">Mesin state (Finite State Machine) mencatat tahap yang sedang berlangsung. Masukan seperti musuh terlihat dapat memindahkan sistem ke tahap berikutnya.</p>
<p>Dalam game, karakter yang dikendalikan komputer (NPC) bisa berpatroli, mengejar, menyerang, atau kabur. Pada drone, tahap misi menentukan tindakan berikutnya berdasarkan perintah dan kondisi seperti baterai atau sinyal.</p>
${figure('<div class="ai-flow-set"><section aria-labelledby="ai-flow-npc"><h3 id="ai-flow-npc">Contoh A: Perilaku karakter game</h3><ol class="ai-flow-steps"><li><strong>Patroli</strong><span>NPC berkeliling mencari musuh.</span></li><li><strong>Kejar</strong><span>Musuh terlihat, NPC mendekat.</span></li><li><strong>Serang</strong><span>Jarak dekat, NPC menyerang.</span></li><li><strong>Kabur</strong><span>HP rendah, NPC menjauh.</span></li></ol></section><section aria-labelledby="ai-flow-drone"><h3 id="ai-flow-drone">Contoh B: Urutan misi drone</h3><ol class="ai-flow-steps"><li><strong>Siap</strong><span>Menunggu perintah mulai.</span></li><li><strong>Lepas landas</strong><span>Drone naik ke ketinggian tujuan.</span></li><li><strong>Navigasi</strong><span>Drone menuju titik rute.</span></li><li><strong>Mendarat</strong><span>Misi selesai, drone turun.</span></li></ol><p><strong>Mode aman (Failsafe):</strong> baterai lemah atau sinyal hilang membuat drone menghentikan urutan biasa.</p></section></div>', 'Dua contoh alur state: pilihan perilaku karakter game dan tahapan misi drone.') }
<section class="demo" aria-label="Demo AI untuk NPC dan drone">
  <h2>Demo A: Perilaku NPC</h2>
  <p class="demo-help">Coba centang <strong>Musuh terlihat</strong>, lalu <strong>Jarak dekat</strong>. Turunkan HP (nyawa) ke 25 atau kurang untuk melihat NPC memilih kabur.</p>
  <div id="ai-npc-fsm"></div>
  <div class="sim-bar">
    <label><input id="ai-enemy-visible" type="checkbox"> Musuh terlihat</label>
    <label><input id="ai-close-range" type="checkbox"> Jarak dekat</label>
    <label for="ai-hp">HP (0 habis, 100 penuh)
      <input id="ai-hp" type="range" min="0" max="100" value="80">
    </label>
  </div>
  <p id="ai-npc-state" aria-live="polite" hidden></p>
  <p id="ai-npc-reason" aria-live="polite" hidden></p>

  <h2>Demo B: Urutan misi drone</h2>
  <p class="demo-help">Tekan tombol berurutan: <strong>Perintah mulai → Tinggi tercapai → Titik rute selesai</strong>. Baterai lemah atau sinyal hilang akan langsung masuk Mode aman. Coba urutan yang salah untuk melihat penjelasannya.</p>
  <div id="ai-drone-fsm"></div>
  <p id="ai-drone-state" aria-live="polite" hidden></p>
  <p id="ai-drone-reason" aria-live="polite" hidden></p>
  <div class="sim-bar" id="ai-drone-events" role="group" aria-label="Kirim event misi drone">
    <button class="btn" type="button" data-event="start">Perintah mulai</button>
    <button class="btn" type="button" data-event="altitude">Tinggi tercapai</button>
    <button class="btn" type="button" data-event="waypoint">Titik rute selesai</button>
    <button class="btn ghost" type="button" data-event="battery-low">Baterai lemah</button>
    <button class="btn ghost" type="button" data-event="signal-lost">Kehilangan sinyal</button>
    <button class="btn" type="button" data-event="landed">Pendaratan selesai</button>
    <button class="btn ghost" type="button" data-event="reset">Ulang</button>
  </div>
</section>`;

const SECURITY_HTML = `
<h1>Keamanan Siber dan Protokol Jaringan</h1>
<p class="lead">Mesin state dan pencarian pola dapat memeriksa urutan pesan serta menandai teks yang perlu ditinjau.</p>
<p>Protokol komunikasi mempunyai urutan pesan yang diharapkan. IDS (sistem pendeteksi gangguan) memindai paket untuk mencari signature, yaitu pola teks yang ingin ditemukan.</p>
${figure('<svg viewBox="0 0 620 150" role="img" aria-label="Paket jaringan melewati sensor IDS sebelum diteruskan"><rect class="box" x="20" y="45" width="120" height="60" rx="12"/><rect class="hot" x="220" y="35" width="170" height="80" rx="12"/><rect class="box" x="480" y="45" width="120" height="60" rx="12"/><path class="line" d="M140 75h80M390 75h90"/><text x="80" y="80" text-anchor="middle">Paket</text><text x="305" y="70" text-anchor="middle">Sensor IDS</text><text x="305" y="92" text-anchor="middle">pola dan state</text><text x="540" y="80" text-anchor="middle">Tujuan</text></svg>', 'Sensor memeriksa isi paket dan urutan komunikasi.') }
<section class="demo" aria-label="Demo jabat tangan TCP dan pemindai IDS">
  <h2>Demo A: TCP three-way handshake</h2>
  <p class="demo-help">Tiga langkahnya adalah SYN (klien meminta sambungan), SYN-ACK (server menjawab), lalu ACK (klien mengonfirmasi). Klik tombol untuk mengirim pesan satu per satu.</p>
  <div id="sec-tcp-fsm"></div>
  <div class="sim-cols">
    <p id="sec-client-state" aria-live="polite" hidden></p>
    <p id="sec-server-state" aria-live="polite" hidden></p>
  </div>
  <p id="sec-tcp-status" aria-live="polite" hidden></p>
  <div class="sim-bar" id="sec-tcp-events" role="group" aria-label="Kirim pesan handshake TCP">
    <button class="btn" type="button" data-message="SYN">Kirim SYN</button>
    <button class="btn" type="button" data-message="SYN-ACK">Kirim SYN-ACK</button>
    <button class="btn" type="button" data-message="ACK">Kirim ACK</button>
    <button class="btn ghost" type="button" data-message="DATA">Kirim DATA</button>
    <button class="btn ghost" type="button" data-message="reset">Ulang</button>
  </div>

  <h2>Demo B: Pindai paket dengan IDS</h2>
  <p class="demo-help">Pilih paket contoh yang ingin diperiksa, lalu klik <strong>Pindai paket</strong>. Hasil menjelaskan pola teks apa yang ditemukan.</p>
  <div id="sec-packets"></div>
  <button class="btn" id="sec-scan" type="button">Pindai paket</button>
  <ul id="sec-ids-results" aria-live="polite" hidden></ul>
  ${note('<p>Ini hanya demo edukasi dengan beberapa pola sederhana, bukan sistem keamanan sungguhan.</p>')}
</section>`;

const BIOINFORMATICS_HTML = `
<h1>Bioinformatika: Pencarian Pola DNA</h1>
<p class="lead">Urutan DNA dapat dipandang sebagai string dengan alfabet A, C, G, dan T.</p>
<p>Motif adalah potongan huruf DNA yang dicari. Regex dan automata dapat menemukan motif seperti <code>GATTACA</code> di dalam urutan DNA.</p>
${figure('<svg viewBox="0 0 620 145" role="img" aria-label="Urutan DNA diperiksa untuk menemukan motif"><rect class="box" x="20" y="42" width="160" height="60" rx="12"/><rect class="hot" x="230" y="42" width="160" height="60" rx="12"/><rect class="box" x="440" y="42" width="160" height="60" rx="12"/><path class="line" d="M180 72h50M390 72h50"/><text x="100" y="67" text-anchor="middle">ACGTTGATTACA</text><text x="100" y="86" text-anchor="middle">urutan DNA</text><text x="310" y="67" text-anchor="middle">Regex / automata</text><text x="310" y="86" text-anchor="middle">motif GATTACA</text><text x="520" y="67" text-anchor="middle">Motif ditemukan</text><text x="520" y="86" text-anchor="middle">atau tidak</text></svg>', 'Pencarian motif memeriksa urutan DNA sebagai rangkaian simbol.') }
<section class="demo" aria-label="Demo pencarian motif DNA">
  <h2>Cari motif DNA</h2>
  <p class="demo-help">Contoh urutan berisi huruf A, C, G, dan T. Ubah motif jika ingin, lalu klik <strong>Cari motif</strong> untuk melihat posisi kemunculannya.</p>
  <label for="bio-sequence">Urutan DNA (A, C, G, T)
    <textarea id="bio-sequence" rows="3" maxlength="300">ACGTTGATTACAGGA</textarea>
  </label>
  <label for="bio-motif">Motif yang dicari
    <input id="bio-motif" type="text" value="GATTACA" maxlength="30">
  </label>
  <button class="btn" id="bio-search" type="button">Cari motif</button>
  <div id="bio-output" hidden>
    <p id="bio-result" aria-live="polite"></p>
    <div id="bio-highlight" class="note" aria-label="Urutan DNA dengan motif yang disorot"></div>
  </div>
</section>`;

const APP_PAGES = {
  compiler: { html: COMPILER_HTML, init: initCompiler },
  regex: { html: REGEX_HTML, init: initRegex },
  hardware: { html: HARDWARE_HTML, init: initHardware, cleanup: cleanupHardware },
  ai: { html: AI_HTML, init: initAi },
  security: { html: SECURITY_HTML, init: initSecurity },
  bioinformatika: { html: BIOINFORMATICS_HTML, init: initBioinformatics },
};

function initCompiler() {
  const source = document.getElementById('cmp-source');
  const results = document.getElementById('cmp-results');
  const tokenContainer = document.getElementById('cmp-tokens');
  const parserInput = document.getElementById('cmp-parser-input');
  const stackContainer = document.getElementById('cmp-stack');
  const parserStatus = document.getElementById('cmp-parser-status');
  const stepButton = document.getElementById('cmp-step');
  const resetButton = document.getElementById('cmp-reset');
  let parser;

  const tokenKinds = [
    { type: 'keyword', pattern: /^(?:if|else|while|for|return|int|let|const|function)$/ },
    { type: 'identifier', pattern: /^[A-Za-z_][A-Za-z0-9_]*$/ },
    { type: 'number', pattern: /^\d+(?:\.\d+)?$/ },
    { type: 'operator', pattern: /^(?:===?|!==?|<=|>=|&&|\|\||[+\-*\/%=<>!])$/ },
    { type: 'punct', pattern: /^[{}()[\],;:.]$/ },
  ];

  const renderStack = () => {
    stackContainer.replaceChildren();
    parser.stack.forEach((entry, index) => {
      const item = document.createElement('span');
      item.textContent = `${entry.open} dari posisi ${entry.position}`;
      item.setAttribute('role', 'listitem');
      if (index === parser.stack.length - 1) item.classList.add('on');
      stackContainer.appendChild(item);
    });
    stackContainer.setAttribute('aria-label', parser.stack.length
      ? `Tumpukan pasangan kurung, bagian teratas ${parser.stack[parser.stack.length - 1].open}`
      : 'Tumpukan pasangan kurung kosong');
  };

  const resetParser = () => {
    parser = { text: source.value, index: 0, stack: [], done: false };
    parserInput.textContent = `Kode yang diperiksa: ${parser.text}`;
    parserStatus.className = '';
    parserStatus.textContent = 'Tekan Langkah untuk memeriksa karakter satu demi satu.';
    stepButton.disabled = false;
    resetButton.disabled = false;
    renderStack();
  };

  const runLexer = () => {
    results.hidden = false;
    tokenContainer.replaceChildren();
    const rawTokens = source.value.match(/\s+|[A-Za-z_][A-Za-z0-9_]*|\d+(?:\.\d+)?|===?|!==?|<=|>=|&&|\|\||[=+\-*\/<>!]|[{}()[\],;:.]|[^\s]/g) || [];
    rawTokens.filter((token) => !/^\s+$/.test(token)).forEach((token) => {
      const definition = tokenKinds.find((kind) => kind.pattern.test(token));
      const element = document.createElement('span');
      element.className = `token ${definition ? definition.type : 'punct'}`;
      element.textContent = token;
      element.setAttribute('role', 'listitem');
      tokenContainer.appendChild(element);
    });
    if (!tokenContainer.children.length) {
      const empty = document.createElement('span');
      empty.textContent = 'Tidak ada token.';
      tokenContainer.appendChild(empty);
    }
    resetParser();
  };

  const failParser = (message) => {
    parser.done = true;
    parserStatus.className = 'bad';
    parserStatus.textContent = message;
    stepButton.disabled = true;
  };

  const stepParser = () => {
    if (!parser || parser.done) return;
    if (parser.index >= parser.text.length) {
      if (parser.stack.length) {
        const opening = parser.stack[parser.stack.length - 1];
        failParser(`Kurung ${opening.open} di posisi ${opening.position} belum ditutup.`);
      } else {
        parser.done = true;
        parserStatus.className = 'ok';
        parserStatus.textContent = 'Parser menerima: semua pasangan kurung seimbang.';
        stepButton.disabled = true;
      }
      return;
    }

    const symbol = parser.text[parser.index];
    const position = parser.index + 1;
    const pairs = { ')': '(', '}': '{', ']': '[' };
    if ('([{'.includes(symbol)) {
      parser.stack.push({ open: symbol, position });
    } else if (Object.prototype.hasOwnProperty.call(pairs, symbol)) {
      const top = parser.stack[parser.stack.length - 1];
      if (!top) {
        failParser(`Kurung tutup ${symbol} berlebih di posisi ${position}.`);
      } else if (top.open !== pairs[symbol]) {
        failParser(`Kurung ${symbol} di posisi ${position} tidak cocok dengan ${top.open} di posisi ${top.position}.`);
      } else {
        parser.stack.pop();
      }
    }

    parser.index++;
    renderStack();
    if (!parser.done) {
      parserStatus.textContent = `Langkah ${parser.index}: memeriksa posisi ${position} (${symbol}).`;
      if (parser.index === parser.text.length) stepParser();
    }
  };

  document.getElementById('cmp-run').addEventListener('click', runLexer);
  stepButton.addEventListener('click', stepParser);
  resetButton.addEventListener('click', resetParser);
  source.addEventListener('input', () => {
    results.hidden = true;
    parser = undefined;
    stepButton.disabled = true;
    resetButton.disabled = true;
  });
}

function initRegex() {
  const preset = document.getElementById('rgx-preset');
  const pattern = document.getElementById('rgx-pattern');
  const testText = document.getElementById('rgx-text');
  const resultPanel = document.getElementById('rgx-result');
  const status = document.getElementById('rgx-status');
  const highlight = document.getElementById('rgx-highlight');
  const nlpText = document.getElementById('rgx-nlp-text');
  const nlpOutput = document.getElementById('rgx-nlp-output');
  const presets = {
    email: { pattern: '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}', text: 'Hubungi saya di belajar@example.com' },
    phone: { pattern: '(?:\\+62|62|0)8[1-9][0-9]{7,10}', text: 'Nomor contoh: 081234567890' },
    password: { pattern: '(?=.*[A-Z])(?=.*[a-z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{8,}', text: 'Contoh kata sandi: Belajar7!' },
    word: { pattern: '\\bkomputer\\b', text: 'Komputer membaca pola, lalu komputer memberi hasil.' },
  };

  const appendHighlighted = (text, expression) => {
    highlight.replaceChildren();
    const matcher = new RegExp(expression, 'g');
    let cursor = 0;
    let match;
    let highlighted = 0;
    while ((match = matcher.exec(text)) !== null) {
      if (!match[0].length) {
        matcher.lastIndex++;
        continue;
      }
      highlight.appendChild(document.createTextNode(text.slice(cursor, match.index)));
      const mark = document.createElement('mark');
      mark.className = 'token keyword';
      mark.textContent = match[0];
      highlight.appendChild(mark);
      cursor = matcher.lastIndex;
      highlighted++;
    }
    highlight.appendChild(document.createTextNode(text.slice(cursor)));
    return highlighted;
  };

  const runPattern = () => {
    resultPanel.hidden = false;
    const expression = pattern.value;
    if (!expression) {
      status.className = 'bad';
      status.textContent = 'Masukkan pola regex terlebih dahulu.';
      highlight.textContent = testText.value;
      return;
    }
    if (expression.length > 80 || testText.value.length > 300) {
      status.className = 'bad';
      status.textContent = 'Pola dibatasi 80 karakter dan teks uji 300 karakter.';
      highlight.textContent = testText.value;
      return;
    }

    let expressionToTest;
    try {
      expressionToTest = new RegExp(expression);
    } catch (error) {
      status.className = 'bad';
      status.textContent = `Regex tidak valid: ${error.message}`;
      highlight.textContent = testText.value;
      return;
    }
    const matched = expressionToTest.test(testText.value);
    const highlighted = appendHighlighted(testText.value, expression);
    status.className = matched ? 'ok' : 'bad';
    status.textContent = matched
      ? highlighted
        ? `Pola cocok. Bagian yang cocok disorot (${highlighted} bagian).`
        : 'Pola cocok, tetapi tidak memilih bagian teks untuk disorot.'
      : 'Pola tidak cocok dengan teks uji.';
  };

  const stem = (word) => {
    let result = word.toLowerCase();
    if (result.length > 4 && (result.startsWith('me') || result.startsWith('di'))) result = result.slice(2);
    if (result.length > 5 && result.endsWith('kan')) result = result.slice(0, -3);
    else if (result.length > 4 && result.endsWith('an')) result = result.slice(0, -2);
    return result;
  };

  const runNlp = () => {
    nlpOutput.hidden = false;
    const words = nlpText.value.match(/[A-Za-z0-9]+/g) || [];
    nlpOutput.replaceChildren();
    if (!words.length) {
      nlpOutput.textContent = 'Belum ada kata untuk diproses.';
      return;
    }
    words.forEach((word, index) => {
      if (index) nlpOutput.appendChild(document.createTextNode(' | '));
      const token = document.createElement('span');
      token.className = 'token identifier';
      token.textContent = word;
      nlpOutput.appendChild(token);
      nlpOutput.appendChild(document.createTextNode(` → ${stem(word)}`));
    });
  };

  preset.addEventListener('change', () => {
    if (presets[preset.value]) {
      pattern.value = presets[preset.value].pattern;
      testText.value = presets[preset.value].text;
    } else {
      pattern.value = '';
    }
    resultPanel.hidden = true;
    status.className = '';
    status.textContent = '';
    highlight.replaceChildren();
  });
  const clearPatternResult = () => {
    resultPanel.hidden = true;
    status.className = '';
    status.textContent = '';
    highlight.replaceChildren();
  };
  pattern.addEventListener('input', clearPatternResult);
  testText.addEventListener('input', clearPatternResult);
  document.getElementById('rgx-run').addEventListener('click', runPattern);
  document.getElementById('rgx-nlp-run').addEventListener('click', runNlp);
  nlpText.addEventListener('input', () => {
    nlpOutput.hidden = true;
    nlpOutput.replaceChildren();
  });
}

let hardwareTrafficTimer = null;

function cleanupHardware() {
  if (hardwareTrafficTimer !== null) clearInterval(hardwareTrafficTimer);
  hardwareTrafficTimer = null;
  const autoButton = document.getElementById('hw-light-auto');
  if (autoButton) {
    autoButton.textContent = 'Mulai otomatis';
    autoButton.setAttribute('aria-pressed', 'false');
  }
}

function initHardware() {
  cleanupHardware();

  const trafficMachine = {
    states: [
      { id: 'red', label: 'Merah', x: 70, y: 80 },
      { id: 'green', label: 'Hijau', x: 230, y: 80 },
      { id: 'yellow', label: 'Kuning', x: 390, y: 80 },
    ],
    transitions: [
      { from: 'red', to: 'green', label: 'Tick' },
      { from: 'green', to: 'yellow', label: 'Tick' },
      { from: 'yellow', to: 'red', label: 'Tick' },
    ],
    start: 'red',
    finals: [],
  };
  const stateNames = { red: 'Merah', green: 'Hijau', yellow: 'Kuning' };
  const lightState = document.getElementById('hw-light-state');
  const trafficRunner = createFsmRunner(trafficMachine, {
    onChange: ({ current }) => {
      lightState.hidden = false;
      lightState.textContent = `Lampu sekarang: ${stateNames[current]}.`;
    },
  });
  renderFsm('hw-light-fsm', trafficMachine);

  document.getElementById('hw-light-tick').addEventListener('click', () => trafficRunner.fire('Tick'));
  const autoButton = document.getElementById('hw-light-auto');
  autoButton.addEventListener('click', () => {
    if (hardwareTrafficTimer !== null) {
      cleanupHardware();
      return;
    }
    autoButton.textContent = 'Jeda otomatis';
    autoButton.setAttribute('aria-pressed', 'true');
    hardwareTrafficTimer = setInterval(() => trafficRunner.fire('Tick'), 1000);
  });

  const vendingMachine = {
    states: [
      { id: 'zero', label: 'Saldo 0', x: 60, y: 90 },
      { id: 'one', label: 'Saldo 1000', x: 220, y: 90 },
      { id: 'two', label: 'Saldo 2000', x: 380, y: 90 },
      { id: 'vend', label: 'Ambil barang', x: 540, y: 90 },
    ],
    transitions: [
      { from: 'zero', to: 'one', label: 'Koin 1000' },
      { from: 'zero', to: 'two', label: 'Koin 2000' },
      { from: 'one', to: 'two', label: 'Koin 1000' },
      { from: 'one', to: 'vend', label: 'Koin 2000' },
      { from: 'two', to: 'vend', label: 'Koin 1000' },
      { from: 'two', to: 'vend', label: 'Koin 2000' },
      { from: 'vend', to: 'zero', label: 'Ambil' },
    ],
    start: 'zero',
    finals: [],
  };
  const balanceByState = { zero: 0, one: 1000, two: 2000, vend: 3000 };
  const balanceElement = document.getElementById('hw-vend-balance');
  const vendingStatus = document.getElementById('hw-vend-status');
  let changeDue = 0;
  const vendingRunner = createFsmRunner(vendingMachine, {
    onChange: ({ ok, from, to, event }) => {
      balanceElement.hidden = false;
      vendingStatus.hidden = false;
      if (ok && event && event.startsWith('Koin')) {
        const paid = balanceByState[from] + Number(event.slice(5));
        if (to === 'vend') changeDue = paid - 3000;
        vendingStatus.className = 'ok';
        vendingStatus.textContent = to === 'vend'
          ? `Pembayaran cukup. Kembalian: ${changeDue}.`
          : `Koin diterima: ${event.slice(5)}.`;
      } else if (ok && event === 'Ambil') {
        vendingStatus.className = 'note';
        vendingStatus.textContent = `Barang diambil. Kembalian: ${changeDue}.`;
        changeDue = 0;
      } else if (event === null) {
        changeDue = 0;
        vendingStatus.className = '';
        vendingStatus.textContent = 'Mesin siap.';
      } else if (!ok) {
        vendingStatus.className = 'bad';
        vendingStatus.textContent = `Koin atau perintah tidak dapat dipakai pada state ${from}.`;
      } else {
        vendingStatus.className = '';
        vendingStatus.textContent = 'Mesin siap.';
      }
      balanceElement.textContent = `State: ${vendingMachine.states.find((state) => state.id === to).label}. Saldo: ${balanceByState[to]}.`;
    },
  });
  renderFsm('hw-vend-fsm', vendingMachine);

  document.getElementById('hw-coin-1000').addEventListener('click', () => vendingRunner.fire('Koin 1000'));
  document.getElementById('hw-coin-2000').addEventListener('click', () => vendingRunner.fire('Koin 2000'));
  document.getElementById('hw-vend-take').addEventListener('click', () => vendingRunner.fire('Ambil'));
  document.getElementById('hw-vend-reset').addEventListener('click', () => vendingRunner.reset());
}

function initAi() {
  const npcMachine = {
    states: [
      { id: 'patrol', label: 'Patroli', x: 70, y: 90 },
      { id: 'chase', label: 'Kejar', x: 230, y: 90 },
      { id: 'attack', label: 'Serang', x: 390, y: 90 },
      { id: 'flee', label: 'Kabur', x: 230, y: 220 },
    ],
    transitions: [
      { from: 'patrol', to: 'chase', label: 'Musuh terlihat' },
      { from: 'patrol', to: 'flee', label: 'HP rendah' },
      { from: 'chase', to: 'attack', label: 'Jarak dekat' },
      { from: 'chase', to: 'patrol', label: 'Musuh hilang' },
      { from: 'chase', to: 'flee', label: 'HP rendah' },
      { from: 'attack', to: 'chase', label: 'Jarak jauh' },
      { from: 'attack', to: 'flee', label: 'HP rendah' },
      { from: 'flee', to: 'patrol', label: 'HP pulih' },
    ],
    start: 'patrol',
    finals: [],
  };
  const npcNames = { patrol: 'Patroli', chase: 'Kejar', attack: 'Serang', flee: 'Kabur' };
  const npcState = document.getElementById('ai-npc-state');
  const npcReason = document.getElementById('ai-npc-reason');
  const npcRunner = createFsmRunner(npcMachine, {
    onChange: ({ ok, current, event, from }) => {
      npcState.hidden = false;
      npcReason.hidden = false;
      npcState.textContent = `Tahap NPC: ${npcNames[current]}.`;
      const reasons = {
        'Musuh terlihat': 'NPC melihat musuh, lalu berpindah dari Patroli ke Kejar.',
        'Jarak dekat': 'NPC sudah dekat dengan musuh, lalu berpindah ke Serang.',
        'Musuh hilang': 'NPC tidak lagi melihat musuh, lalu kembali ke Patroli.',
        'HP rendah': 'HP 25 atau kurang, jadi NPC memilih Kabur.',
        'Jarak jauh': 'Musuh menjauh, jadi NPC kembali ke Kejar.',
        'HP pulih': 'HP sudah di atas 25, jadi NPC kembali ke Patroli.',
      };
      npcReason.textContent = ok
        ? reasons[event] || 'State NPC berubah.'
        : `Perubahan "${event}" belum tersedia dari tahap ${npcNames[from]}.`;
    },
  });
  renderFsm('ai-npc-fsm', npcMachine);

  const visible = document.getElementById('ai-enemy-visible');
  const close = document.getElementById('ai-close-range');
  const hp = document.getElementById('ai-hp');
  const updateNpc = () => {
    npcState.hidden = false;
    npcReason.hidden = false;
    const state = npcRunner.current;
    const lowHp = Number(hp.value) <= 25;
    if (state === 'flee') {
      if (!lowHp) npcRunner.fire('HP pulih');
      else npcReason.textContent = 'HP masih rendah, NPC tetap kabur.';
      return;
    }
    if (lowHp) {
      npcRunner.fire('HP rendah');
    } else if (state === 'patrol' && visible.checked) {
      const result = npcRunner.fire('Musuh terlihat');
      if (result.ok && close.checked) npcRunner.fire('Jarak dekat');
    } else if (state === 'chase' && close.checked) {
      npcRunner.fire('Jarak dekat');
    } else if (state === 'chase' && !visible.checked) {
      npcRunner.fire('Musuh hilang');
    } else if (state === 'attack' && !close.checked) {
      npcRunner.fire('Jarak jauh');
    } else {
      npcReason.textContent = 'Kondisi belum meminta perubahan state.';
    }
  };
  visible.addEventListener('change', updateNpc);
  close.addEventListener('change', updateNpc);
  hp.addEventListener('input', updateNpc);

  const droneMachine = {
    states: [
      { id: 'idle', label: 'Menunggu perintah', x: 80, y: 120 },
      { id: 'takeoff', label: 'Naik ke tinggi tujuan', x: 280, y: 120 },
      { id: 'nav', label: 'Menuju titik rute', x: 480, y: 120 },
      { id: 'landing', label: 'Mendarat', x: 680, y: 120 },
      { id: 'failsafe', label: 'Mode aman', x: 380, y: 330 },
    ],
    transitions: [
      { from: 'idle', to: 'takeoff', label: 'Perintah mulai' },
      { from: 'idle', to: 'failsafe', label: 'Darurat' },
      { from: 'takeoff', to: 'nav', label: 'Tinggi tercapai' },
      { from: 'takeoff', to: 'failsafe', label: 'Darurat' },
      { from: 'nav', to: 'landing', label: 'Titik rute selesai' },
      { from: 'nav', to: 'failsafe', label: 'Darurat' },
      { from: 'landing', to: 'idle', label: 'Pendaratan selesai', curve: 80 },
      { from: 'landing', to: 'failsafe', label: 'Darurat' },
    ],
    start: 'idle',
    finals: [],
  };
  const droneNames = { idle: 'Siap', takeoff: 'Lepas landas', nav: 'Navigasi', landing: 'Mendarat', failsafe: 'Mode aman' };
  const droneEvents = {
    start: 'Perintah mulai',
    altitude: 'Tinggi tercapai',
    waypoint: 'Titik rute selesai',
    'battery-low': 'Darurat',
    'signal-lost': 'Darurat',
    landed: 'Pendaratan selesai',
  };
  let droneEmergencyCause = '';
  const droneState = document.getElementById('ai-drone-state');
  const droneReason = document.getElementById('ai-drone-reason');
  const droneRunner = createFsmRunner(droneMachine, {
    onChange: ({ ok, current, event, from }) => {
      droneState.hidden = false;
      droneReason.hidden = false;
      droneState.textContent = `Tahap drone: ${droneNames[current]}.`;
      if (event === null) {
        droneReason.textContent = 'Demo diulang ke tahap Siap.';
      } else if (!ok) {
        const action = event === 'Darurat' ? droneEmergencyCause : event;
        droneReason.textContent = `Tindakan "${action}" belum sesuai pada tahap ${droneNames[from]}.`;
      } else {
        const reasons = {
          'Perintah mulai': 'Perintah mulai membuat drone bersiap lepas landas.',
          'Tinggi tercapai': 'Drone mencapai tinggi tujuan, lalu mulai menuju rute.',
          'Titik rute selesai': 'Drone menyelesaikan rute, lalu mulai mendarat.',
          'Pendaratan selesai': 'Drone selesai mendarat dan kembali ke tahap Siap.',
        };
        droneReason.textContent = event === 'Darurat'
          ? `${droneEmergencyCause}, drone berpindah ke Mode aman.`
          : reasons[event];
      }
    },
  });
  renderFsm('ai-drone-fsm', droneMachine);
  document.getElementById('ai-drone-events').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-event]');
    if (!button) return;
    if (button.dataset.event === 'reset') droneRunner.reset();
    else {
      if (button.dataset.event === 'battery-low') droneEmergencyCause = 'Baterai lemah';
      if (button.dataset.event === 'signal-lost') droneEmergencyCause = 'Sinyal hilang';
      droneRunner.fire(droneEvents[button.dataset.event]);
    }
  });
}

function initSecurity() {
  const tcpMachine = {
    states: [
      { id: 'idle', label: 'Menunggu', x: 70, y: 90 },
      { id: 'syn-sent', label: 'SYN terkirim', x: 240, y: 90 },
      { id: 'syn-ack', label: 'SYN-ACK diterima', x: 410, y: 90 },
      { id: 'connected', label: 'Terhubung', x: 580, y: 90 },
    ],
    transitions: [
      { from: 'idle', to: 'syn-sent', label: 'SYN' },
      { from: 'syn-sent', to: 'syn-ack', label: 'SYN-ACK' },
      { from: 'syn-ack', to: 'connected', label: 'ACK' },
      { from: 'connected', to: 'connected', label: 'DATA' },
    ],
    start: 'idle',
    finals: ['connected'],
  };
  const stateNames = { idle: 'menunggu', 'syn-sent': 'SYN terkirim', 'syn-ack': 'menunggu ACK', connected: 'terhubung' };
  const clientState = document.getElementById('sec-client-state');
  const serverState = document.getElementById('sec-server-state');
  const tcpStatus = document.getElementById('sec-tcp-status');
  const tcpRunner = createFsmRunner(tcpMachine, {
    onChange: ({ ok, current, event, from }) => {
      clientState.hidden = false;
      serverState.hidden = false;
      tcpStatus.hidden = false;
      clientState.textContent = `Klien: ${stateNames[current]}.`;
      serverState.textContent = `Server: ${current === 'idle' ? 'menunggu koneksi' : current === 'connected' ? 'terhubung' : 'memproses handshake'}.`;
      if (event === null) {
        tcpStatus.className = '';
        tcpStatus.textContent = 'Sambungan diulang; state kembali ke awal.';
      } else if (!ok) {
        tcpStatus.className = 'bad';
        tcpStatus.textContent = `Pesan ${event} ditolak pada state ${stateNames[from]}. Urutan handshake belum sesuai.`;
      } else {
        tcpStatus.className = 'ok';
        tcpStatus.textContent = event === 'DATA'
          ? 'DATA dikirim melalui sambungan yang sudah terbentuk.'
          : `Pesan ${event} diterima sesuai urutan handshake.`;
      }
    },
  });
  renderFsm('sec-tcp-fsm', tcpMachine);
  document.getElementById('sec-tcp-events').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-message]');
    if (!button) return;
    if (button.dataset.message === 'reset') tcpRunner.reset();
    else tcpRunner.fire(button.dataset.message);
  });

  const packetList = document.getElementById('sec-packets');
  const results = document.getElementById('sec-ids-results');
  const examples = [
    { payload: "' OR 1=1", description: "signature teks: ' OR 1=1" },
    { payload: '../../etc/passwd', description: 'signature teks: ../../etc/passwd' },
    { payload: '<script>', description: 'signature teks: <script>' },
    { payload: 'GET /halaman?q=belajar', description: 'tidak cocok dengan signature contoh' },
  ];
  packetList.replaceChildren();
  examples.forEach((packet, index) => {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `sec-packet-${index + 1}`;
    checkbox.checked = true;
    const payload = document.createElement('code');
    payload.textContent = packet.payload;
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(` Paket ${index + 1}: `));
    label.appendChild(payload);
    packetList.appendChild(label);
  });
  packetList.addEventListener('change', () => {
    results.hidden = true;
    results.replaceChildren();
  });

  const signatures = [
    { pattern: /' OR 1=1/i, reason: "Pola teks \"' OR 1=1\" ditemukan." },
    { pattern: /\.\.\/\.\.\/etc\/passwd/i, reason: 'Pola teks "../../etc/passwd" ditemukan.' },
    { pattern: /<script>/i, reason: 'Pola teks "<script>" ditemukan.' },
  ];
  document.getElementById('sec-scan').addEventListener('click', () => {
    results.hidden = false;
    results.replaceChildren();
    const selected = [...packetList.querySelectorAll('input[type="checkbox"]')]
      .map((checkbox, index) => ({ checkbox, packet: examples[index], index }))
      .filter((item) => item.checkbox.checked);
    if (!selected.length) {
      const empty = document.createElement('li');
      empty.textContent = 'Pilih setidaknya satu paket untuk dipindai.';
      results.appendChild(empty);
      return;
    }
    selected.forEach(({ packet, index }) => {
      const signature = signatures.find((item) => item.pattern.test(packet.payload));
      const result = document.createElement('li');
      result.className = signature ? 'bad' : 'ok';
      result.textContent = signature
        ? `Paket ${index + 1} ditandai: ${signature.reason}`
        : `Paket ${index + 1} tidak ditandai: ${packet.payload}`;
      results.appendChild(result);
    });
  });
}

function initBioinformatics() {
  const sequenceInput = document.getElementById('bio-sequence');
  const motifInput = document.getElementById('bio-motif');
  const output = document.getElementById('bio-output');
  const result = document.getElementById('bio-result');
  const highlighted = document.getElementById('bio-highlight');

  const search = () => {
    output.hidden = false;
    const sequence = sequenceInput.value.toUpperCase().replace(/\s/g, '');
    const motif = motifInput.value.toUpperCase();
    highlighted.replaceChildren();
    if (!sequence || !/^[ACGT]+$/.test(sequence)) {
      result.className = 'bad';
      result.textContent = 'Urutan DNA harus berisi satu atau lebih simbol A, C, G, dan T.';
      highlighted.textContent = sequence;
      return;
    }
    if (!motif || !/^[ACGT]+$/.test(motif)) {
      result.className = 'bad';
      result.textContent = 'Motif harus berisi satu atau lebih simbol A, C, G, dan T.';
      highlighted.textContent = sequence;
      return;
    }

    const matches = [];
    let position = 0;
    while ((position = sequence.indexOf(motif, position)) !== -1) {
      matches.push(position);
      position++;
    }
    const covered = new Array(sequence.length).fill(false);
    matches.forEach((start) => {
      for (let index = start; index < start + motif.length; index++) covered[index] = true;
    });
    let cursor = 0;
    while (cursor < sequence.length) {
      const isMatch = covered[cursor];
      let end = cursor + 1;
      while (end < sequence.length && covered[end] === isMatch) end++;
      const part = sequence.slice(cursor, end);
      if (isMatch) {
        const mark = document.createElement('mark');
        mark.className = 'token keyword';
        mark.textContent = part;
        highlighted.appendChild(mark);
      } else {
        highlighted.appendChild(document.createTextNode(part));
      }
      cursor = end;
    }
    result.className = matches.length ? 'ok' : 'bad';
    result.textContent = matches.length
      ? `Motif ${motif} ditemukan ${matches.length} kali, mulai di posisi ${matches.map((start) => start + 1).join(', ')}.`
      : `Motif ${motif} tidak ditemukan pada urutan DNA.`;
  };

  document.getElementById('bio-search').addEventListener('click', search);
  const hideResult = () => {
    output.hidden = true;
    result.className = '';
    result.textContent = '';
    highlighted.replaceChildren();
  };
  sequenceInput.addEventListener('input', hideResult);
  motifInput.addEventListener('input', hideResult);
}