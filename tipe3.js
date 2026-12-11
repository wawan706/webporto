/* tipe3.js: materi lengkap untuk bahasa reguler dan mesin DFA. */
const DIAGRAM_DFA = `
<svg viewBox="0 0 440 200" role="img" aria-label="DFA untuk string biner berakhiran 01">
  <defs><marker id="type3-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--muted)"/></marker></defs>
  <path class="line" d="M8 80h42" marker-end="url(#type3-arrow)"/>
  <circle class="box" cx="80" cy="80" r="30"/><circle class="box" cx="220" cy="80" r="30"/>
  <circle class="hot" cx="360" cy="80" r="30"/><circle class="line" cx="360" cy="80" r="24" style="stroke:var(--accent)"/>
  <text x="72" y="85">q0</text><text x="212" y="85">q1</text><text x="352" y="85">q2</text>
  <path class="line" d="M110 80h80" marker-end="url(#type3-arrow)"/><text x="146" y="70">0</text>
  <path class="line" d="M250 80h80" marker-end="url(#type3-arrow)"/><text x="286" y="70">1</text>
  <path class="line" d="M65 52C55 10 105 10 95 52" marker-end="url(#type3-arrow)"/><text x="77" y="18">1</text>
  <path class="line" d="M205 52C195 10 245 10 235 52" marker-end="url(#type3-arrow)"/><text x="217" y="18">0</text>
  <path class="line" d="M345 108C300 165 250 160 228 110" marker-end="url(#type3-arrow)"/><text x="288" y="166">0</text>
  <path class="line" d="M365 110C340 192 120 196 85 110" marker-end="url(#type3-arrow)"/><text x="225" y="192">1</text>
</svg>`;

const ARTIKEL_TIPE3 = `
<h1>Tipe 3: Bahasa Reguler</h1>
<p class="lead">Bahasa reguler mengenali pola sederhana dengan mesin yang hanya mengingat posisi saat ini.</p>
<p><a class="btn ghost" href="#/materi/it/teori-komputasi/automata">← Kembali ke peta Hierarki Chomsky</a></p>
<p>Tipe 3 ada di lingkaran paling dalam Hierarki Chomsky.</p>

<h2>Tipe 3, bahasa reguler</h2>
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
</ul>
<p><a class="btn ghost" href="#/materi/it/teori-komputasi/automata/pemanfaatan">Lihat contoh pemanfaatan lainnya</a></p>

<h3>Batas Tipe 3</h3>
<p>Karena tidak punya catatan, DFA tidak bisa menghitung. Pola seperti "jumlah 0 sama dengan jumlah 1" (<code>0ⁿ1ⁿ</code>) tidak bisa dikenali. Untuk itu dibutuhkan tumpukan, yaitu mesin Tipe 2. Di situlah materi berikutnya dimulai.</p>
<p><a class="btn" href="#/materi/it/teori-komputasi/automata/tipe2">Lanjut ke Tipe 2: Context Free Grammar →</a></p>`;
