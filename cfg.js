const ARTIKEL_CFG = `
<h1>Tipe 2: Context Free Grammar dan Language</h1>

<h2>What: Apa itu Context Free Grammar?</h2>
<p>Context Free Grammar (CFG) adalah kumpulan aturan untuk membuat kalimat atau string. CFG ditulis sebagai <code>G = (V, Σ, R, S)</code>: <b>V</b> berisi variabel, <b>Σ</b> berisi simbol akhir, <b>R</b> berisi aturan, dan <b>S</b> adalah variabel awal.</p>
<p>Setiap aturan punya satu variabel di sebelah kiri, misalnya <code>A → α</code>. Sebelah kanan boleh berisi urutan simbol apa saja, termasuk variabel di tengah, seperti <code>A → 0B1</code>. Bayangkan variabel seperti nama resep yang bisa diganti dengan beberapa bahan sekaligus.</p>
<p>Regular grammar lebih terbatas: variabelnya hanya boleh di salah satu ujung kanan aturan, misalnya <code>A → 0B</code> atau <code>A → 0</code>. Di CFG, variabel bisa berada di tengah, sehingga pola dapat bersarang.</p>
${note('<p><b>Istilah:</b> <b>Derivasi</b> adalah langkah mengganti variabel memakai aturan. <b>Parse tree</b> adalah gambar cabang yang menunjukkan langkah-langkah itu. <b>Bahasa bebas konteks</b> adalah semua string yang dapat dibuat dari variabel awal.</p>')}

<h3>Relasi dengan Hierarki Chomsky</h3>
<p>Tipe 2 mencakup Tipe 3: setiap bahasa reguler adalah bahasa bebas konteks, tetapi tidak semua bahasa bebas konteks itu reguler. Bahasa Tipe 2 dikenali oleh <b>Pushdown Automaton</b> (mesin dengan tumpukan), dan Tipe 2 berada di dalam Tipe 1.</p>
<figure class="fig">
  <svg viewBox="0 0 340 300" role="img" aria-label="Lingkaran Hierarki Chomsky dengan Tipe 2 disorot">
    <circle cx="150" cy="155" r="135" fill="color-mix(in srgb,var(--accent) 6%,transparent)" stroke="var(--border)" stroke-width="2"/>
    <circle cx="150" cy="155" r="102" fill="color-mix(in srgb,var(--accent) 12%,transparent)" stroke="var(--border)" stroke-width="2"/>
    <circle cx="150" cy="155" r="69" fill="var(--soft)" stroke="var(--accent)" stroke-width="4"/>
    <circle cx="150" cy="155" r="36" fill="color-mix(in srgb,var(--accent) 24%,var(--surface))" stroke="var(--border)" stroke-width="2"/>
    <text x="150" y="34" text-anchor="middle">Tipe 0</text>
    <text x="150" y="68" text-anchor="middle">Tipe 1</text>
    <text x="150" y="102" text-anchor="middle" fill="var(--accent)" font-weight="700">Tipe 2</text>
    <text x="150" y="159" text-anchor="middle">Tipe 3</text>
    <text x="150" y="250" text-anchor="middle">Tipe 2 mencakup Tipe 3</text>
  </svg>
  <figcaption>Tipe 2 berada di dalam Tipe 1 dan membungkus Tipe 3.</figcaption>
</figure>

<h2>Why: Kenapa perlu Tipe 2?</h2>
<p>Tipe 3 tidak punya tempat untuk menyimpan hitungan atau mengingat berapa banyak tanda pembuka yang sudah dibaca. Karena itu, ia tidak bisa memastikan jumlah 0 sama dengan jumlah 1 pada pola <code>0ⁿ1ⁿ</code>, atau memastikan kurung buka dan tutup selalu seimbang.</p>
<p>CFG dapat menggambarkan pola yang berulang dan bersarang. Ini berguna untuk membaca sintaks bahasa pemrograman, menyusun ekspresi aritmetika, dan memeriksa struktur HTML atau XML yang bertingkat.</p>
<p>Di akhir materi Tipe 3, batas ini terlihat sebagai kebutuhan akan tumpukan. Tipe 2 menambahkan tumpukan agar mesin dapat menyimpan tanda yang perlu dicocokkan nanti.</p>

<h2>How: Derivasi dan parse tree</h2>
<p>Derivasi dimulai dari variabel awal, lalu satu variabel diganti dengan aturan produksi. Pada <b>leftmost derivation</b>, variabel paling kiri diganti dahulu. Pada <b>rightmost derivation</b>, variabel paling kanan yang diganti dahulu. Keduanya bisa menghasilkan string yang sama, tetapi urutan langkahnya berbeda.</p>
<p>Contoh berikut memakai aturan <code>E → E + T | T</code>, <code>T → T * F | F</code>, dan <code>F → angka</code>. Cabang pohon menunjukkan bahwa perkalian <code>2 * 3</code> dikelompokkan sebelum penjumlahan.</p>
<figure class="fig">
  <svg viewBox="0 0 520 230" role="img" aria-label="Parse tree untuk ekspresi 1 tambah 2 kali 3">
    <path class="line" d="M260 34L130 72M260 34V72M260 34L390 72"/>
    <path class="line" d="M130 82V112M130 122V151M130 161V190"/>
    <path class="line" d="M390 82L330 112M390 82V112M390 82L450 112"/>
    <path class="line" d="M330 122V151M330 161V190M450 122V151M450 161V190"/>
    <text x="260" y="28" text-anchor="middle">E</text>
    <text x="130" y="68" text-anchor="middle">E</text><text x="260" y="68" text-anchor="middle">+</text><text x="390" y="68" text-anchor="middle">T</text>
    <text x="130" y="119" text-anchor="middle">T</text><text x="130" y="158" text-anchor="middle">F</text><text x="130" y="207" text-anchor="middle">1</text>
    <text x="330" y="119" text-anchor="middle">T</text><text x="390" y="119" text-anchor="middle">*</text><text x="450" y="119" text-anchor="middle">F</text>
    <text x="330" y="158" text-anchor="middle">F</text><text x="330" y="207" text-anchor="middle">2</text><text x="450" y="158" text-anchor="middle">angka</text><text x="450" y="207" text-anchor="middle">3</text>
  </svg>
  <figcaption>Parse tree untuk <code>1 + 2 * 3</code>, dengan perkalian dikelompokkan lebih dahulu.</figcaption>
</figure>
<p>Sebuah grammar disebut <b>ambigu</b> jika satu string bisa memiliki lebih dari satu parse tree. Untuk ekspresi, ini dapat membuat arti <code>1 + 2 * 3</code> tidak jelas jika aturan tidak menetapkan prioritas operasi.</p>

<section class="sim" aria-label="Simulator derivasi Context Free Grammar">
  <h3>Simulator derivasi CFG</h3>
  <p>Pilih grammar, lalu pilih aturan untuk mengganti variabel <code>S</code> paling kiri. Pilihan ini memperlihatkan satu derivasi langkah demi langkah.</p>
  <div class="sim-bar">
    <label for="c-derive-grammar">Grammar
      <select id="c-derive-grammar">
        <option value="zeros">Jumlah 0 dan 1 sama: 0ⁿ1ⁿ</option>
        <option value="balanced">Kurung seimbang</option>
      </select>
    </label>
    <button class="btn ghost" id="c-derive-reset" type="button">Ulangi derivasi</button>
  </div>
  <p id="c-derive-form" aria-live="polite"></p>
  <div class="sim-bar" id="c-derive-rules" role="group" aria-label="Pilih aturan produksi"></div>
  <p id="c-derive-result" aria-live="polite"></p>
  <h4>Riwayat derivasi</h4>
  <ol class="log" id="c-derive-history" aria-label="Riwayat langkah derivasi"></ol>
</section>

<h2>Mesin logic: Pushdown Automaton</h2>
<h3>What: DFA ditambah tumpukan</h3>
<p>Pushdown Automaton (PDA) mirip DFA, tetapi punya tumpukan sebagai catatan. Mesin membaca simbol satu demi satu. Ia dapat <b>push</b> untuk menaruh simbol di atas tumpukan dan <b>pop</b> untuk mengambil simbol teratas.</p>
<h3>How: Cocokkan jumlah dengan tumpukan</h3>
<p>Untuk <code>0ⁿ1ⁿ</code>, PDA menaruh satu penanda <code>A</code> setiap membaca 0. Saat membaca 1, ia mengambil satu <code>A</code>. String diterima jika input habis dan tumpukan kembali kosong. Diagram ini menunjukkan perubahan state utama.</p>
<figure class="fig">
  <svg id="c-pda-states" viewBox="0 0 480 150" role="img" aria-label="Diagram state PDA: q0 membaca nol, q1 membaca satu, qf menerima">
    <path class="line" d="M72 75h104M224 75h104M376 75h52"/>
    <circle class="state-node on" data-state="q0" cx="48" cy="75" r="26"/>
    <circle class="state-node" data-state="q1" cx="200" cy="75" r="26"/>
    <circle class="state-node" data-state="qf" cx="352" cy="75" r="26"/>
    <circle class="state-node" data-state="qbad" cx="452" cy="75" r="20"/>
    <text x="48" y="80" text-anchor="middle">q0</text>
    <text x="200" y="80" text-anchor="middle">q1</text>
    <text x="352" y="80" text-anchor="middle">qf</text>
    <text x="452" y="80" text-anchor="middle">!</text>
    <text x="124" y="58" text-anchor="middle">0, push A</text>
    <text x="276" y="58" text-anchor="middle">1, pop A</text>
    <text x="410" y="58" text-anchor="middle">gagal</text>
  </svg>
  <figcaption>q0 membaca 0, q1 membaca 1, qf menerima, dan ! menandai input yang melanggar aturan.</figcaption>
</figure>
<table>
  <tr><th>State</th><th>Simbol input</th><th>Puncak stack</th><th>Aksi</th><th>State berikutnya</th></tr>
  <tr><td>q0</td><td>0</td><td>Z</td><td>push A di atas Z</td><td>q0</td></tr>
  <tr><td>q0</td><td>0</td><td>A</td><td>push A di atas A</td><td>q0</td></tr>
  <tr><td>q0</td><td>1</td><td>A</td><td>pop A</td><td>q1</td></tr>
  <tr><td>q1</td><td>1</td><td>A</td><td>pop A</td><td>q1</td></tr>
  <tr><td>q0 atau q1</td><td>ε, input habis</td><td>Z</td><td>pop Z, terima</td><td>qf</td></tr>
</table>

<section class="sim" aria-label="Simulator Pushdown Automaton">
  <h3>Simulator PDA</h3>
  <p>Tekan <b>Langkah</b> untuk memproses satu simbol. Tumpukan memperlihatkan catatan mesin. Saat input habis, mesin memeriksa apakah semua pasangan sudah cocok.</p>
  <div class="sim-bar">
    <label for="c-pda-mode">Bahasa
      <select id="c-pda-mode">
        <option value="zeros">0ⁿ1ⁿ</option>
        <option value="balanced">Kurung seimbang</option>
      </select>
    </label>
    <label for="c-pda-input">Input
      <input id="c-pda-input" value="0011" maxlength="32" autocomplete="off" spellcheck="false">
    </label>
  </div>
  <div class="sim-bar" role="group" aria-label="Kontrol simulator PDA">
    <button class="btn" id="c-pda-step" type="button" aria-label="Jalankan satu langkah PDA">Langkah</button>
    <button class="btn ghost" id="c-pda-play" type="button" aria-pressed="false">Putar otomatis</button>
    <button class="btn ghost" id="c-pda-reset" type="button">Ulang</button>
  </div>
  <div class="sim-cols">
    <div>
      <h4>Pita input</h4>
      <div class="tape" id="c-pda-tape" role="list" aria-label="Simbol pada pita input"></div>
      <p id="c-pda-state" aria-live="polite"></p>
      <h4>Tumpukan, bagian teratas ada di atas</h4>
      <div class="stack-vis" id="c-pda-stack" role="list" aria-label="Isi tumpukan PDA"></div>
    </div>
    <div>
      <h4>Riwayat langkah</h4>
      <ol class="log" id="c-pda-log" aria-label="Riwayat langkah PDA"></ol>
    </div>
  </div>
  <p id="c-pda-result" aria-live="polite"></p>
</section>

<h2>Examples: Contoh bahasa bebas konteks</h2>
<h3>1. Jumlah 0 dan 1 sama</h3>
<pre>S → 0S1 | ε
Contoh: S ⇒ 0S1 ⇒ 00S11 ⇒ 0011</pre>
<p>Setiap langkah menambah satu 0 di depan dan satu 1 di belakang, jadi jumlahnya selalu sama.</p>

<h3>2. Kurung seimbang</h3>
<pre>S → (S)S | ε
Contoh: S ⇒ (S)S ⇒ ()S ⇒ ()(S)S ⇒ ()()S ⇒ ()()</pre>
<p>Aturan ini membuat satu pasangan kurung, lalu boleh menambahkan kelompok seimbang lain.</p>

<h3>3. Palindrom</h3>
<pre>S → 0S0 | 1S1 | 0 | 1 | ε
Contoh: S ⇒ 0S0 ⇒ 010</pre>
<p>Simbol di kedua ujung selalu sama, sehingga string terbaca sama dari depan maupun belakang.</p>

<h3>4. Ekspresi aritmetika</h3>
<pre>E → E + T | T
T → T * F | F
F → angka | (E)
Contoh: E ⇒ E + T ⇒ T + T ⇒ F + T ⇒ 1 + T ⇒ 1 + T * F ⇒ 1 + F * F ⇒ 1 + 2 * 3</pre>
<p>Pemisahan E, T, dan F membantu grammar menyatakan bahwa perkalian dikerjakan sebelum penjumlahan.</p>

<h2>Penutup</h2>
<p>CFG memberi cara sederhana untuk menulis pola yang punya hitungan atau susunan bersarang. Setelah memahami Tipe 2, kamu bisa melihat contoh penerapannya di halaman berikut.</p>
<p><a class="btn ghost" href="#/materi/it/teori-komputasi/automata">← Tipe 3</a>
  <a class="btn" href="#/materi/it/teori-komputasi/automata/tipe1">Tipe 1 →</a>
  <a class="btn ghost" href="#/materi/it/teori-komputasi/automata/pemanfaatan">Lihat pemanfaatan</a></p>`;

let cfgPdaTimer = null;

function initCfg() {
  cleanupCfg();

  const derivationGrammar = document.getElementById('c-derive-grammar');
  const derivationRules = document.getElementById('c-derive-rules');
  const derivationForm = document.getElementById('c-derive-form');
  const derivationResult = document.getElementById('c-derive-result');
  const derivationHistory = document.getElementById('c-derive-history');
  let currentForm = 'S';
  let derivationSteps = ['S'];

  const showForm = (form) => form || 'ε';
  const accepts = (grammar, value) => {
    if (grammar === 'zeros') {
      const match = /^(0*)(1*)$/.exec(value);
      return Boolean(match && match[1].length === match[2].length);
    }
    let depth = 0;
    for (const symbol of value) {
      if (symbol === '(') depth++;
      else if (symbol === ')' && --depth < 0) return false;
      else if (symbol !== ')' && symbol !== '(') return false;
    }
    return depth === 0;
  };

  const renderDerivation = () => {
    derivationForm.textContent = `Bentuk saat ini: ${showForm(currentForm)}`;
    derivationHistory.replaceChildren();
    derivationSteps.forEach((step) => {
      const item = document.createElement('li');
      item.textContent = showForm(step);
      derivationHistory.appendChild(item);
    });
    const hasVariable = currentForm.includes('S');
    derivationRules.querySelectorAll('button').forEach((button) => {
      button.disabled = !hasVariable;
    });
    derivationResult.className = '';
    derivationResult.textContent = hasVariable
      ? 'Pilih aturan untuk mengganti variabel S paling kiri.'
      : accepts(derivationGrammar.value, currentForm)
        ? `String ${showForm(currentForm)} diterima oleh grammar ini.`
        : `String ${showForm(currentForm)} tidak termasuk bahasa grammar ini.`;
  };

  const resetDerivation = () => {
    const rules = derivationGrammar.value === 'zeros'
      ? [['S → 0S1', '0S1'], ['S → ε', '']]
      : [['S → (S)S', '(S)S'], ['S → ε', '']];
    currentForm = 'S';
    derivationSteps = ['S'];
    derivationRules.innerHTML = rules.map(([label, replacement]) =>
      `<button class="rule" type="button" data-replacement="${replacement}" aria-label="Terapkan aturan ${label} pada variabel S paling kiri">${label}</button>`).join('');
    renderDerivation();
  };

  derivationGrammar.addEventListener('change', resetDerivation);
  derivationRules.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-replacement]');
    if (!button || button.disabled) return;
    const leftmost = currentForm.indexOf('S');
    if (leftmost < 0) return;
    currentForm = currentForm.slice(0, leftmost) + button.dataset.replacement + currentForm.slice(leftmost + 1);
    derivationSteps.push(currentForm);
    renderDerivation();
  });
  document.getElementById('c-derive-reset').addEventListener('click', resetDerivation);
  resetDerivation();

  const modeSelect = document.getElementById('c-pda-mode');
  const inputField = document.getElementById('c-pda-input');
  const stepButton = document.getElementById('c-pda-step');
  const playButton = document.getElementById('c-pda-play');
  const resetButton = document.getElementById('c-pda-reset');
  const tapeElement = document.getElementById('c-pda-tape');
  const stackElement = document.getElementById('c-pda-stack');
  const logElement = document.getElementById('c-pda-log');
  const stateText = document.getElementById('c-pda-state');
  const resultElement = document.getElementById('c-pda-result');
  const stateNodes = [...document.querySelectorAll('#c-pda-states [data-state]')];
  let pda;

  const stopPlayback = () => {
    if (cfgPdaTimer !== null) clearInterval(cfgPdaTimer);
    cfgPdaTimer = null;
    playButton.textContent = 'Putar otomatis';
    playButton.setAttribute('aria-pressed', 'false');
  };

  const renderPda = () => {
    tapeElement.replaceChildren();
    const symbols = [...pda.input];
    if (!symbols.length) {
      const empty = document.createElement('span');
      empty.className = 'cell';
      empty.textContent = '(kosong)';
      tapeElement.appendChild(empty);
    }
    symbols.forEach((symbol, index) => {
      const cell = document.createElement('span');
      cell.className = `cell${index < pda.index ? ' done' : index === pda.index && !pda.terminal ? ' now' : ''}`;
      cell.textContent = symbol;
      cell.setAttribute('role', 'listitem');
      cell.setAttribute('aria-label', `Simbol ${index + 1}: ${symbol}`);
      if (index === pda.index && !pda.terminal) cell.setAttribute('aria-current', 'step');
      tapeElement.appendChild(cell);
    });

    stackElement.replaceChildren();
    stackElement.setAttribute('aria-label', pda.stack.length
      ? `Isi tumpukan, elemen teratas ${pda.stack[pda.stack.length - 1]}`
      : 'Tumpukan kosong');
    pda.stack.forEach((symbol, index) => {
      const item = document.createElement('span');
      item.textContent = symbol === 'Z' ? 'Z (dasar)' : symbol;
      item.setAttribute('role', 'listitem');
      if (index === pda.stack.length - 1) item.classList.add('on');
      stackElement.appendChild(item);
    });

    logElement.replaceChildren();
    pda.log.forEach((entry) => {
      const item = document.createElement('li');
      item.textContent = entry;
      logElement.appendChild(item);
    });

    stateNodes.forEach((node) => node.classList.toggle('on', node.dataset.state === pda.state));
    const stateNames = { q0: 'q0, membaca bagian awal', q1: 'q1, membaca bagian pasangan', qf: 'qf, diterima', qbad: 'state gagal' };
    stateText.textContent = `State aktif: ${stateNames[pda.state]}`;
    resultElement.className = pda.terminal ? (pda.accepted ? 'ok' : 'bad') : '';
    resultElement.textContent = pda.message;
    stepButton.disabled = pda.terminal;
    playButton.disabled = pda.terminal;
  };

  const reject = (message) => {
    pda.state = 'qbad';
    pda.terminal = true;
    pda.accepted = false;
    pda.message = message;
  };

  const finish = () => {
    if (pda.stack.length === 1 && pda.stack[0] === 'Z') {
      pda.stack.pop();
      pda.state = 'qf';
      pda.terminal = true;
      pda.accepted = true;
      pda.message = 'Input habis dan semua pasangan sudah cocok.';
    } else {
      reject('Input habis, tetapi masih ada simbol yang belum mendapat pasangan di tumpukan.');
    }
  };

  const stepPda = () => {
    if (pda.terminal) {
      stopPlayback();
      return;
    }
    if (pda.index >= pda.input.length) {
      finish();
      renderPda();
      stopPlayback();
      return;
    }

    const symbol = pda.input[pda.index];
    if (pda.mode === 'zeros') {
      if (symbol === '0' && pda.state === 'q0') {
        pda.stack.push('A');
        pda.log.push(`Baca 0: push A. Stack sekarang memiliki ${pda.stack.length - 1} penanda A.`);
      } else if (symbol === '1' && pda.stack[pda.stack.length - 1] === 'A') {
        pda.stack.pop();
        pda.state = 'q1';
        pda.log.push('Baca 1: pop A untuk mencocokkan satu 0.');
      } else if (symbol !== '0' && symbol !== '1') {
        reject(`Simbol "${symbol}" bukan bagian dari alfabet 0 dan 1.`);
      } else if (symbol === '0') {
        reject('Tidak boleh membaca 0 lagi setelah bagian 1 dimulai.');
      } else {
        reject('Ada 1 yang tidak memiliki 0 pasangan.');
      }
    } else if (symbol === '(') {
      pda.stack.push('(');
      pda.state = 'q0';
      pda.log.push('Baca (: push tanda kurung buka ke tumpukan.');
    } else if (symbol === ')' && pda.stack[pda.stack.length - 1] === '(') {
      pda.stack.pop();
      pda.state = 'q1';
      pda.log.push('Baca ): pop satu tanda kurung buka yang cocok.');
    } else if (symbol === ')') {
      reject('Kurung tutup ini tidak punya kurung buka pasangan.');
    } else {
      reject(`Simbol "${symbol}" bukan tanda kurung.`);
    }

    pda.index++;
    if (!pda.terminal && pda.index === pda.input.length) finish();
    renderPda();
    if (pda.terminal) stopPlayback();
  };

  const resetPda = () => {
    stopPlayback();
    pda = {
      mode: modeSelect.value,
      input: inputField.value,
      index: 0,
      state: 'q0',
      stack: ['Z'],
      log: [],
      terminal: false,
      accepted: false,
      message: 'Tekan Langkah atau Putar otomatis untuk mulai.',
    };
    renderPda();
  };

  modeSelect.addEventListener('change', () => {
    inputField.value = modeSelect.value === 'zeros' ? '0011' : '(()())';
    resetPda();
  });
  inputField.addEventListener('input', resetPda);
  stepButton.addEventListener('click', stepPda);
  playButton.addEventListener('click', () => {
    if (cfgPdaTimer !== null) {
      stopPlayback();
      return;
    }
    if (pda.terminal) return;
    playButton.textContent = 'Jeda';
    playButton.setAttribute('aria-pressed', 'true');
    cfgPdaTimer = setInterval(stepPda, 700);
  });
  resetButton.addEventListener('click', resetPda);
  resetPda();
}

function cleanupCfg() {
  if (cfgPdaTimer !== null) clearInterval(cfgPdaTimer);
  cfgPdaTimer = null;
  const playButton = document.getElementById('c-pda-play');
  if (playButton) {
    playButton.textContent = 'Putar otomatis';
    playButton.setAttribute('aria-pressed', 'false');
  }
}