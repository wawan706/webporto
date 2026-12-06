/* simulator.js: simulator DFA dan derivasi tata bahasa (Tipe 3).
   Tambah bahasa baru di DFA_PRESETS (alfabet 0 dan 1). */

const DFA_PRESETS = {
  akhir01: { name: 'Berakhiran 01', regex: '^(0|1)*01$', start: 'q0', finals: ['q2'], states: ['q0', 'q1', 'q2'], sample: '1101',
    desc: 'q0 = belum ada yang berguna, q1 = baru membaca 0, q2 = baru membaca 01.',
    delta: { q0: { 0: 'q1', 1: 'q0' }, q1: { 0: 'q1', 1: 'q2' }, q2: { 0: 'q1', 1: 'q0' } } },
  genap0: { name: 'Jumlah 0 genap', regex: '^1*(01*01*)*$', start: 'q0', finals: ['q0'], states: ['q0', 'q1'], sample: '1001',
    desc: 'q0 = jumlah 0 sejauh ini genap, q1 = ganjil. Setiap 0 membalik posisi, 1 tidak mengubah apa pun.',
    delta: { q0: { 0: 'q1', 1: 'q0' }, q1: { 0: 'q0', 1: 'q1' } } },
  ada11: { name: 'Mengandung 11', regex: '^(0|1)*11(0|1)*$', start: 'q0', finals: ['q2'], states: ['q0', 'q1', 'q2'], sample: '0110',
    desc: 'q1 = baru membaca satu 1, q2 = sudah pernah melihat 11 (tetap di sana selamanya).',
    delta: { q0: { 0: 'q0', 1: 'q1' }, q1: { 0: 'q0', 1: 'q2' }, q2: { 0: 'q2', 1: 'q2' } } },
};

const SIM_HTML = `
<h2>Coba sendiri: simulator</h2>
<p>Pilih bahasa, ketik string 0 dan 1, lalu tekan <b>Langkah</b>. Perhatikan tiga hal: pita input, state yang menyala di diagram, dan sel tabel aturan yang akan dipakai berikutnya.</p>
<section class="sim" aria-label="Simulator DFA">
  <div class="sim-bar">
    <label>Bahasa <select id="d-preset">${Object.entries(DFA_PRESETS).map(([k, p]) => `<option value="${k}">${p.name}</option>`).join('')}</select></label>
    <label>Input <input id="d-input" value="1101" maxlength="16" autocomplete="off" spellcheck="false"></label>
  </div>
  <p id="d-desc"></p>
  <div class="tape" id="d-tape" aria-live="polite"></div>
  <figure class="fig" id="d-diagram"></figure>
  <div class="sim-bar">
    <button class="btn" id="d-step">Langkah</button>
    <button class="btn ghost" id="d-play">Putar otomatis</button>
    <button class="btn ghost" id="d-reset">Ulang</button>
  </div>
  <div class="note" id="d-result"></div>
  <div class="sim-cols"><div><h3>Aturan (tabel transisi)</h3><div id="d-table"></div></div><div><h3>Riwayat</h3><ol class="log" id="d-log"></ol></div></div>
</section>

<h3>Simulator tata bahasa: membuat string</h3>
<p>Sekarang kebalikannya. Alih-alih memeriksa string, kita <b>membuatnya</b> dengan aturan produksi untuk bahasa "berakhiran 01". Klik aturan untuk mengganti variabel (huruf tebal berwarna), sampai tidak ada variabel tersisa.</p>
<section class="sim" aria-label="Simulator derivasi">
  <div class="tape" id="g-form"></div>
  <div class="sim-bar" id="g-rules"></div>
  <p id="g-hist"></p><div class="note" id="g-result" hidden></div>
  <button class="btn ghost" id="g-reset">Ulang dari S</button>
</section>`;

function initSimulators() {
  const $ = (id) => document.getElementById(id);
  const S = { p: null, input: '', i: 0, cur: '', log: [], edge: '', timer: null };
  const stop = () => { clearInterval(S.timer); S.timer = null; $('d-play').textContent = 'Putar otomatis'; };
  const valid = () => /^[01]*$/.test(S.input);
  const done = () => S.i >= S.input.length;

  /* ----- Diagram: digambar otomatis dari tabel aturan ----- */
  function buildDiagram() {
    const { states, delta, finals, start } = S.p, n = states.length, r = 28, y = 130;
    const X = (q) => 70 + states.indexOf(q) * (300 / (n - 1));
    const edges = {};
    states.forEach((a) => ['0', '1'].forEach((c) => { (edges[a + '>' + delta[a][c]] ||= []).push(c); }));
    let svg = `<svg viewBox="0 0 440 230" role="img" aria-label="Diagram state DFA"><defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--muted)"/></marker></defs>
      <path class="line" d="M6 ${y}h${X(start) - r - 6}" marker-end="url(#ar)"/>`;
    for (const key in edges) {
      const [a, b] = key.split('>'), label = edges[key].join(','), xa = X(a), xb = X(b);
      let d, lx, ly;
      if (a === b) { d = `M${xa - 12} ${y - 26}C${xa - 34} ${y - 84} ${xa + 34} ${y - 84} ${xa + 12} ${y - 26}`; lx = xa; ly = y - 74; }
      else {
        const dir = Math.sign(xb - xa), span = Math.abs(xb - xa);
        if (!edges[b + '>' + a] && span <= 300 / (n - 1) + 1) { d = `M${xa + dir * r} ${y}L${xb - dir * r} ${y}`; lx = (xa + xb) / 2; ly = y - 8; }
        else {
          const side = dir > 0 ? 1 : -1, sx = xa + dir * r * .7, ex = xb - dir * r * .7, sy = y + side * r * .7;
          d = `M${sx} ${sy}Q${(sx + ex) / 2} ${y + side * (r * .7 + span * .6)} ${ex} ${sy}`;
          lx = (sx + ex) / 2; ly = y + side * (r * .7 + span * .3 + 14);
        }
      }
      svg += `<g id="e-${a}-${b}"><path class="line" d="${d}" marker-end="url(#ar)"/><text x="${lx}" y="${ly}" text-anchor="middle">${label}</text></g>`;
    }
    states.forEach((q) => {
      svg += `<circle class="box st" id="s-${q}" cx="${X(q)}" cy="${y}" r="${r}"/>`
        + (finals.includes(q) ? `<circle class="line fin" cx="${X(q)}" cy="${y}" r="${r - 6}"/>` : '')
        + `<text x="${X(q)}" y="${y + 4}" text-anchor="middle">${q}</text>`;
    });
    $('d-diagram').innerHTML = svg + `</svg><figcaption>Panah masuk = awal, lingkaran ganda = state akhir. Yang menyala sedang aktif.</figcaption>`;
  }

  function render() {
    const { states, delta, finals, start, regex } = S.p, ok = valid(), next = ok && !done() ? S.input[S.i] : null;
    $('d-desc').textContent = S.p.desc;
    $('d-tape').innerHTML = S.input
      ? [...S.input].map((c, j) => `<span class="cell ${j < S.i ? 'done' : j === S.i ? 'now' : ''}">${c}</span>`).join('')
      : '<span class="cell">(kosong)</span>';
    document.querySelectorAll('#d-diagram g,#d-diagram .st').forEach((el) => el.classList.remove('on'));
    $('s-' + S.cur).classList.add('on');
    if (S.edge && $(S.edge)) $(S.edge).classList.add('on');
    $('d-table').innerHTML = `<table><tr><th>State</th><th>0</th><th>1</th></tr>${states.map((q) => `<tr><td>${q === start ? '→ ' : ''}${finals.includes(q) ? '* ' : ''}${q}</td>`
      + ['0', '1'].map((c) => `<td class="${q === S.cur && c === next ? 'hl' : ''}">${delta[q][c]}</td>`).join('') + '</tr>').join('')}</table>`;
    $('d-log').innerHTML = S.log.map((l) => `<li>${l}</li>`).join('') || '<li>Belum ada langkah.</li>';
    $('d-step').disabled = !ok || done();
    const res = $('d-result');
    if (!ok) res.innerHTML = '<p>Input hanya boleh berisi 0 dan 1.</p>';
    else if (!done()) res.innerHTML = `<p>Posisi: <b>${S.cur}</b>. ${next ? `Simbol berikutnya: <b>${next}</b>, aturan yang dipakai: δ(${S.cur}, ${next}) = ${delta[S.cur][next]}.` : ''}</p>`;
    else {
      const acc = finals.includes(S.cur);
      res.innerHTML = `<p><b>${acc ? 'Diterima' : 'Ditolak'}</b>: berhenti di ${S.cur}, ${acc ? 'yang merupakan' : 'yang bukan'} state akhir.<br>Cek dengan regex <code>${regex.replace(/^\^|\$$/g, '')}</code>: ${new RegExp(regex).test(S.input) ? 'cocok' : 'tidak cocok'}. Hasilnya selalu sama dengan DFA.</p>`;
    }
  }

  function load(keepInput) {
    stop();
    S.p = DFA_PRESETS[$('d-preset').value];
    if (!keepInput) $('d-input').value = S.p.sample;
    Object.assign(S, { input: $('d-input').value.trim(), i: 0, cur: S.p.start, log: [], edge: '' });
    buildDiagram(); render();
  }
  function step() {
    if (!valid() || done()) return stop();
    const c = S.input[S.i], nx = S.p.delta[S.cur][c];
    S.log.push(`Langkah ${S.i + 1}: ${S.cur} --${c}→ ${nx}`);
    S.edge = `e-${S.cur}-${nx}`; S.cur = nx; S.i++;
    render(); if (done()) stop();
  }
  $('d-preset').onchange = () => load(false);
  $('d-input').oninput = () => load(true);
  $('d-reset').onclick = () => load(true);
  $('d-step').onclick = step;
  $('d-play').onclick = () => {
    if (S.timer) return stop();
    if (done()) load(true);
    $('d-play').textContent = 'Jeda'; S.timer = setInterval(step, 800);
  };
  load(false);

  /* ----- Derivasi tata bahasa right-linear ----- */
  const G = [['S', '0S'], ['S', '1S'], ['S', '0A'], ['A', '1']];
  let form, hist;
  const gRender = () => {
    $('g-form').innerHTML = [...form].map((c) => `<span class="cell ${/[SA]/.test(c) ? 'now' : ''}">${c}</span>`).join('');
    $('g-rules').innerHTML = G.map(([l, r], k) => `<button class="rule" data-k="${k}" ${form.includes(l) ? '' : 'disabled'}>${l} → ${r}</button>`).join('');
    $('g-hist').innerHTML = hist.join(' ⇒ ');
    const fin = !/[SA]/.test(form), res = $('g-result');
    res.hidden = !fin;
    if (fin) res.innerHTML = `<p>Selesai. String yang dihasilkan: <b>${form}</b>. Berakhiran 01? Ya, dan regex <code>(0|1)*01</code> juga cocok.</p>`;
    document.querySelectorAll('#g-rules .rule').forEach((b) => b.onclick = () => {
      const [l, r] = G[b.dataset.k]; form = form.replace(l, r); hist.push(form); gRender();
    });
  };
  $('g-reset').onclick = () => { form = 'S'; hist = ['S']; gRender(); };
  $('g-reset').click();
}
