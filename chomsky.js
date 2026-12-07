/* chomsky.js: artikel "Teori Bahasa & Automata" + diagram SVG.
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
<svg viewBox="0 0 560 300" role="img" aria-label="Empat lingkaran konsentris Hierarki Chomsky">
  <g transform="translate(150 150)">
    <circle r="140" fill="color-mix(in srgb,var(--accent) 6%,transparent)" stroke="var(--border)"/>
    <circle r="105" fill="color-mix(in srgb,var(--accent) 12%,transparent)" stroke="var(--border)"/>
    <circle r="70"  fill="color-mix(in srgb,var(--accent) 22%,transparent)" stroke="var(--border)"/>
    <circle r="36"  fill="color-mix(in srgb,var(--accent) 45%,transparent)" stroke="var(--accent)" stroke-width="2"/>
    <text y="-122" text-anchor="middle">Tipe 0</text><text y="-87" text-anchor="middle">Tipe 1</text>
    <text y="-52" text-anchor="middle">Tipe 2</text><text y="4" text-anchor="middle">Tipe 3</text>
  </g>
  <text x="330" y="68"><tspan font-weight="700">Tipe 0</tspan>: paling bebas (Mesin Turing)</text>
  <text x="330" y="118"><tspan font-weight="700">Tipe 1</tspan>: sensitif konteks</text>
  <text x="330" y="168"><tspan font-weight="700">Tipe 2</tspan>: bebas konteks (tumpukan)</text>
  <text x="330" y="218"><tspan font-weight="700">Tipe 3</tspan>: reguler (tanpa memori)</text>
</svg>`;

const DIAGRAM_DFA = `
<svg viewBox="0 0 440 200" role="img" aria-label="DFA untuk string biner berakhiran 01">
  <defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--muted)"/></marker></defs>
  <path class="line" d="M8 80h42" marker-end="url(#ar)"/>
  <circle class="box" cx="80" cy="80" r="30"/><circle class="box" cx="220" cy="80" r="30"/>
  <circle class="hot" cx="360" cy="80" r="30"/><circle class="line" cx="360" cy="80" r="24" style="stroke:var(--accent)"/>
  <text x="72" y="85">q0</text><text x="212" y="85">q1</text><text x="352" y="85">q2</text>
  <path class="line" d="M110 80h80" marker-end="url(#ar)"/><text x="146" y="70">0</text>
  <path class="line" d="M250 80h80" marker-end="url(#ar)"/><text x="286" y="70">1</text>
  <path class="line" d="M65 52C55 10 105 10 95 52" marker-end="url(#ar)"/><text x="77" y="18">1</text>
  <path class="line" d="M205 52C195 10 245 10 235 52" marker-end="url(#ar)"/><text x="217" y="18">0</text>
  <path class="line" d="M345 108C300 165 250 160 228 110" marker-end="url(#ar)"/><text x="288" y="166">0</text>
  <path class="line" d="M365 110C340 192 120 196 85 110" marker-end="url(#ar)"/><text x="225" y="192">1</text>
</svg>`;

/* ---------- Artikel ---------- */
const ARTIKEL_CHOMSKY = `
<h1>Teori Bahasa dan Automata</h1>
<p class="lead">Cara membacanya: mulai dari "komputer itu apa", turun ke "bagaimana komputer dimodelkan", lalu ke satu jenis mesin paling sederhana. Tidak perlu hafal apa pun dulu.</p>

<h2>Video penjelasan 4 layer Chomsky</h2>
<p>Tonton ini dulu untuk gambaran singkat, lalu baca detailnya di bawah.</p>
${youtube(YOUTUBE_URL, 'Penjelasan sederhana 4 layer Hierarki Chomsky')}

<h2>Tahap 1: Gambaran besar, komputer itu berlapis</h2>
<p>Bayangkan komputer seperti gedung bertingkat. Tiap lantai hanya peduli pada lantai di bawahnya.</p>
<ul>
  <li><b>Listrik dan transistor:</b> saklar super kecil yang hidup (1) atau mati (0).</li>
  <li><b>Gerbang logika:</b> beberapa saklar digabung agar bisa memutuskan sesuatu, misalnya AND dan OR.</li>
  <li><b>Instruksi prosesor:</b> daftar perintah dasar seperti "jumlahkan" dan "pindahkan data".</li>
  <li><b>Program dan OS:</b> aplikasi yang kita pakai, tersusun dari perintah-perintah tadi.</li>
  <li><b>Model matematis:</b> lantai teratas. Semua detail fisik dibuang, tinggal aturan mainnya.</li>
</ul>
${LAYERS_HTML}

<h2>Tahap 2: Kenapa butuh mesin abstrak?</h2>
<p>Komputer asli terlalu rumit untuk dianalisis. Jadi para ilmuwan membuat <b>mesin bayangan</b> yang disebut <b>automata</b>. Contoh nyata yang mirip: pintu putar (turnstile) stasiun. Ia punya dua keadaan, <i>terkunci</i> dan <i>terbuka</i>. Koin membuatnya terbuka, dorongan membuatnya terkunci lagi. Itu sudah sebuah automata.</p>
${note(`<p><b>Istilah penting.</b> <b>String</b> = deretan simbol (misal <code>0110</code>). <b>Bahasa</b> = kumpulan string yang dianggap valid. <b>Automata</b> = mesin yang membaca string lalu menjawab <i>diterima</i> atau <i>ditolak</i>.</p>`)}
<p>Jadi "mengenali pola" berarti memeriksa: apakah string ini anggota bahasa tertentu? Email valid, kata kunci pemrograman, dan nomor telepon semuanya contoh bahasa.</p>

<h2>Tahap 3: Hierarki Chomsky, empat tingkat kemampuan</h2>
<p>Tidak semua pola sama sulitnya. Noam Chomsky mengelompokkan bahasa menjadi 4 tingkat menurut <b>seberapa kuat mesin yang dibutuhkan</b>. Tingkat yang lebih dalam lebih sederhana, dan semuanya tercakup oleh tingkat di luarnya.</p>
${figure(DIAGRAM_CHOMSKY, 'Gambar 2. Tipe 3 ada di tengah: paling sederhana, tapi paling mudah diproses komputer.')}
<table>
  <tr><th>Tipe</th><th>Nama</th><th>Mesin</th><th>Analogi memori</th></tr>
  <tr><td>3</td><td>Reguler</td><td>Finite automaton</td><td>Hanya ingat posisi sekarang</td></tr>
  <tr><td>2</td><td>Bebas konteks</td><td>Pushdown</td><td>Punya tumpukan catatan</td></tr>
  <tr><td>1</td><td>Sensitif konteks</td><td>Linear-bounded</td><td>Pita catatan terbatas</td></tr>
  <tr><td>0</td><td>Tanpa batasan</td><td>Mesin Turing</td><td>Pita catatan tak terbatas</td></tr>
</table>
<p>Urutan ini dibaca dari tengah ke luar: makin ke luar, mesin makin kuat tetapi makin sulit dianalisis. Kita fokus ke <b>Tipe 3</b> karena paling mudah dipahami dan paling sering dipakai.</p>

<h2>Tahap 4: Tipe 3, bahasa reguler</h2>
<p>Mesin Tipe 3 tidak punya catatan sama sekali. Ia hanya tahu <i>"sekarang aku di posisi mana"</i>. Meski sederhana, ada <b>tiga cara</b> menuliskan bahasa yang sama, dan ketiganya setara.</p>
<p>Contoh yang kita pakai terus: <b>string biner yang berakhiran 01</b>. Contoh diterima: <code>01</code>, <code>1101</code>. Contoh ditolak: <code>0110</code>, <code>10</code>.</p>

<h3>Cara 1: Regular Expression (regex), paling ringkas</h3>
<pre>(0|1)*01</pre>
<p>Dibaca: <code>(0|1)*</code> = "boleh 0 atau 1, diulang berapa kali pun", lalu diikuti <code>01</code>. Persis maksud "berakhiran 01".</p>

<h3>Cara 2: Regular Grammar, aturan pembentuk string</h3>
<p>Tata bahasa ditulis sebagai G = (V, Σ, R, S):</p>
<ul>
  <li><b>V</b> = variabel (penanda sementara), misal S dan A</li>
  <li><b>Σ</b> = simbol akhir yang boleh muncul, di sini {0, 1}</li>
  <li><b>R</b> = aturan produksi (cara mengganti variabel)</li>
  <li><b>S</b> = variabel awal</li>
</ul>
<p>Aturan harus berbentuk <b>right-linear</b> (variabel hanya di ujung kanan: <code>A → wB</code> atau <code>A → w</code>) atau <b>left-linear</b> (variabel di ujung kiri: <code>A → Bw</code>). Keduanya sama kuat, tetapi tidak boleh dicampur.</p>
<pre>S → 0S | 1S | 0A
A → 1</pre>
<p>Cara membuat <code>1101</code> dari S (disebut derivasi):</p>
<pre>S ⇒ 1S ⇒ 11S ⇒ 110A ⇒ 1101</pre>

<h3>Cara 3: DFA, mesin yang membaca string</h3>
<p>DFA (Deterministic Finite Automaton) seperti papan permainan: ada lingkaran-lingkaran (state) dan satu bidak. Bidak mulai di q0, lalu bergerak mengikuti tiap simbol. Kalau berhenti di lingkaran ganda (state akhir), string <b>diterima</b>.</p>
${figure(DIAGRAM_DFA, 'Gambar 3. DFA untuk "berakhiran 01". Panah masuk = awal, lingkaran ganda = state akhir.')}
<p>Arti tiap state: <b>q0</b> = belum melihat apa-apa yang berguna, <b>q1</b> = baru saja membaca 0, <b>q2</b> = baru saja membaca 01 (sukses). Aturan geraknya ditulis sebagai tabel transisi:</p>
<table>
  <tr><th>State</th><th>baca 0</th><th>baca 1</th></tr>
  <tr><td>→ q0</td><td>q1</td><td>q0</td></tr>
  <tr><td>q1</td><td>q1</td><td>q2</td></tr>
  <tr><td>* q2</td><td>q1</td><td>q0</td></tr>
</table>
<p>Uji langkah demi langkah:</p>
<ol class="steps">
  <li><b>"1101"</b><br><code>q0 -1→ q0 -1→ q0 -0→ q1 -1→ q2</code><br>Berhenti di q2 (state akhir), jadi <b>diterima</b>.</li>
  <li><b>"0110"</b><br><code>q0 -0→ q1 -1→ q2 -1→ q0 -0→ q1</code><br>Berhenti di q1 (bukan state akhir), jadi <b>ditolak</b>.</li>
</ol>

${SIM_HTML}

<h3>DFA vs NFA</h3>
<p><b>NFA</b> mirip DFA, tetapi boleh punya pilihan ganda dari satu state (seolah "mencoba semua jalur sekaligus"). Terlihat lebih sakti, namun setiap NFA bisa diubah menjadi DFA. Jadi kemampuannya sama. NFA biasanya lebih mudah digambar, DFA lebih mudah dijalankan komputer.</p>
${note(`<p><b>Intinya (Teorema Kleene):</b> regex, regular grammar, DFA, dan NFA adalah empat cara berbeda menulis bahasa reguler yang sama.</p>`)}

<h3>Dipakai di mana?</h3>
<ul>
  <li><b>Compiler:</b> tahap <i>lexical analyzer</i> memecah kode menjadi token (nama variabel, angka, kata kunci) memakai regex yang dijalankan sebagai DFA.</li>
  <li><b>Pencarian teks:</b> <code>grep</code>, fitur Find di editor, dan validasi form (email, nomor telepon).</li>
  <li><b>Protokol jaringan sederhana:</b> status koneksi (menunggu → terhubung → selesai) dimodelkan sebagai mesin state.</li>
</ul>

<h3>Batas Tipe 3</h3>
<p>Karena tidak punya catatan, DFA tidak bisa menghitung. Pola seperti "jumlah 0 sama dengan jumlah 1" (<code>0ⁿ1ⁿ</code>) tidak bisa dikenali. Untuk itu dibutuhkan tumpukan, yaitu mesin Tipe 2. Di situlah materi berikutnya dimulai.</p>`;
