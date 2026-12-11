/* content.js: SEMUA halaman ada di objek PAGES.
   Tambah halaman baru = tambah satu entri.
     kunci : path (breadcrumb dibuat otomatis dari path)
     title : judul untuk breadcrumb
     render: fungsi pengembalian HTML
     init  : (opsional) dijalankan setelah halaman tampil */

const PAGES = {
  '': {
    title: 'Beranda',
    render: () => `
      <section class="hero">
        <div>
          <h1>Halo, saya <em>Muhammad Setiawan Pratama</em></h1>
          <p class="lead">Saya belajar bagaimana komputer bekerja, dari transistor sampai menampilkan sesuatu di layar. Di sini ada CV, proyek, dan catatan belajar yang saya tulis ulang dengan bahasa sederhana.</p>
          <p>Fokus saat ini: Machine Learning, Low level Language, Basic Aerospace.</p>
        </div>
        <svg viewBox="0 0 420 260" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <g stroke="var(--accent)" stroke-width="2.5">
            <path d="M22 86c23-15 51-14 79 2v107c-26-16-54-17-79-3z" fill="var(--surface)"/>
            <path d="M101 88c28-16 56-17 79-2v106c-25-14-53-13-79 3z" fill="var(--surface)"/>
            <path d="M22 86c23-15 51-14 79 2 28-16 56-17 79-2v106c-25-14-53-13-79 3-26-16-54-17-79-3z"/>
            <path d="M101 88v107"/>
            <path d="M47 111c14-5 29-3 42 3M47 126c14-5 29-3 42 3M47 141c14-5 29-3 42 3M113 114c14-6 28-8 42-5M113 129c14-6 28-8 42-5M113 144c14-6 28-8 42-5" stroke="var(--muted)" stroke-width="1.7"/>
            <path d="M96 193v22l6-5 6 5v-22" fill="var(--accent)" stroke-width="1.5"/>
          </g>
          <g stroke="var(--accent)" stroke-width="1.5" opacity=".72">
            <path d="m229 75 40 27 38-36 37 39 38-18M229 75l9 54 42 19 27-45 19 55 25-57 21 51M238 129l-23 42 48 18 17-41 38 29 18-20 24 31M269 102l20 46 28-45M215 171l32-42 23 60M344 105l27-18 17 51-40-33M344 105l-12 107-38-24M371 156l-23 27 38 4"/>
          </g>
          <g fill="var(--bg)" stroke="var(--accent)" stroke-width="2.5">
            <circle cx="229" cy="75" r="4"/><circle cx="269" cy="102" r="6"/>
            <circle cx="307" cy="66" r="4"/><circle cx="344" cy="105" r="5"/>
            <circle cx="382" cy="87" r="3.5"/><circle cx="238" cy="129" r="5"/>
            <circle cx="280" cy="148" r="6"/><circle cx="317" cy="103" r="4"/>
            <circle cx="336" cy="158" r="6"/><circle cx="371" cy="156" r="4.5"/>
            <circle cx="215" cy="171" r="3.5"/><circle cx="263" cy="189" r="5"/>
            <circle cx="301" cy="195" r="3.5"/><circle cx="339" cy="175" r="4"/>
            <circle cx="386" cy="187" r="3.5"/>
          </g>
          <g fill="var(--accent)">
            <circle cx="269" cy="102" r="3"/><circle cx="280" cy="148" r="3"/>
            <circle cx="336" cy="158" r="3"/><circle cx="263" cy="189" r="2.5"/>
          </g>
        </svg>
      </section>
      ${grid([
        { href: '/cv',      icon: 'cv',      title: 'CV',      desc: 'Pendidikan, skill, dan pengalaman' },
        { href: '/project', icon: 'project', title: 'Project', desc: 'Karya dan eksperimen' },
        { href: '/materi',  icon: 'book',    title: 'Materi',  desc: 'Catatan belajar untuk pemula' },
      ])}`,
  },

  '/cv': {
    title: 'CV',
    render: () => `
      <h1>Curriculum Vitae</h1>
      <button class="btn no-print" onclick="print()">Cetak atau simpan PDF</button>
      <h2>Pendidikan</h2>
      <div class="timeline">
        <div><small>2025 - sekarang</small><br><b>S1 Teknik Informatika</b>, Universitas Hasanuddin<br>IPK [x.xx]</div>
        <div><small>2022 - 2025</small><br><b>SMAN 11 Pangkep</b></div>
      </div>
      <h2>Keahlian teknis</h2>
      <p>${badges(['Java', 'Python', 'C++'])}</p>
      <h2>Pengalaman dan organisasi</h2>
      <div class="timeline">
        <div><small>2022 - 2025</small><br><b>Wakil Ketua di Tahun ke-3</b>, Klub Voli Sekolah<br>Tosser, mengatur alur permainan bola voli.</div>
      </div>
      <h2>Pencapaian</h2>
      <ul><li>[Juara, penghargaan, atau sertifikasi], [tahun]</li></ul>`,
  },

  '/project': {
    title: 'Project',
    render: () => {
      const projects = [
        { name: 'Website portofolio', cat: 'web',         desc: 'Situs statis tanpa framework.',     tech: ['HTML', 'CSS', 'JS'] },
        { name: 'Simulator DFA',      cat: 'web',         desc: 'Visualisasi automata di browser.',  tech: ['JS', 'SVG'] },
        { name: 'Pendeteksi suhu',  cat: 'elektronika', desc: 'Rangkaian dengan gerbang logika.',  tech: ['Arduino IDE', 'C++'] },
      ];
      const filters = ['semua', 'web', 'elektronika', 'aerospace'];
      return `
        <h1>Project</h1>
        <div class="chips" role="group" aria-label="Filter kategori">
          ${filters.map((f, i) => `<button data-filter="${f}" aria-pressed="${i === 0}">${f}</button>`).join('')}
        </div>
        <div class="grid" id="project-list">
          ${projects.map((p) => `
            <article class="card" data-cat="${p.cat}">
              <h3>${p.name}</h3><p>${p.desc}</p>
              <p>${badges(p.tech)}</p>
              <p><a href="#/project">GitHub</a> | <a href="#/project">Demo</a></p>
            </article>`).join('')}
        </div>`;
    },
    init() {
      const buttons = [...document.querySelectorAll('[data-filter]')];
      buttons.forEach((btn) => btn.addEventListener('click', () => {
        buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn));
        document.querySelectorAll('#project-list [data-cat]').forEach((el) => {
          el.hidden = btn.dataset.filter !== 'semua' && el.dataset.cat !== btn.dataset.filter;
        });
      }));
    },
  },

  /* ----- Materi ----- */
  '/materi': {
    title: 'Materi',
    render: () => `
      <h1>Perpustakaan materi</h1>
      <p class="lead">Pilih satu bidang. Tiap bidang punya warna sendiri.</p>
      ${grid([
        { href: '/materi/it',          icon: 'it',      title: 'IT',          desc: 'Ilmu komputer dan rekayasa perangkat lunak' },
        { href: '/materi/elektronika', icon: 'circuit', title: 'Elektronika', desc: 'Rangkaian, komponen, sistem digital' },
        { href: '/materi/aerospace',   icon: 'rocket',  title: 'Aerospace',   desc: 'Penerbangan, orbit, telemetri' },
      ])}`,
  },
  '/materi/elektronika': { title: 'Elektronika', render: () => stub('Elektronika') },
  '/materi/aerospace':   { title: 'Aerospace',   render: () => stub('Aerospace') },

  '/materi/it': {
    title: 'IT',
    render: () => `
      <h1>IT</h1><p class="lead">Sub-bidang yang sedang saya catat.</p>
      ${grid([
        { href: '/materi/it/basic',       icon: 'it', title: 'Dasar Pemrograman Komputer', desc: 'Segera hadir' },
        { href: '/materi/it/dsa',       icon: 'it', title: 'Algoritma dan Struktur Data', desc: 'Segera hadir' },
        { href: '/materi/it/arsiokom',      icon: 'it', title: 'Arsitektur dan Organisasi Komputer',         desc: 'Segera hadir' },
        { href: '/materi/it/teori-komputasi', icon: 'it', title: 'Teori Komputasi',             desc: 'Apa yang bisa dan tidak bisa dihitung komputer' },
        { href: '/materi/it/os',              icon: 'it', title: 'Sistem Operasi',              desc: 'Segera hadir' },
        { href: '/materi/it/network',              icon: 'it', title: 'Jaringan Komputer',              desc: 'Segera hadir' },
        { href: '/materi/it/database',              icon: 'it', title: 'Basis Data',              desc: 'Segera hadir' },
      ])}`,
  },

  '/materi/it/basic':    { title: 'Dasar Pemrograman Komputer', render: () => stub('Dasar Pemrograman Komputer') },
  '/materi/it/dsa':      { title: 'Algoritma dan Struktur Data', render: () => stub('Algoritma dan Struktur Data') },
  '/materi/it/arsiokom': { title: 'Arsitektur Komputer',         render: () => stub('Arsitektur Komputer') },
  '/materi/it/os':       { title: 'Sistem Operasi',              render: () => stub('Sistem Operasi') },
  '/materi/it/network':  { title: 'Jaringan Komputer',            render: () => stub('Jaringan Komputer') },
  '/materi/it/database': { title: 'Basis Data',                   render: () => stub('Basis Data') },


  '/materi/it/teori-komputasi': {
    title: 'Teori Komputasi',
    render: () => `
      <h1>Teori Komputasi</h1>
      <p class="lead">Cabang ilmu yang bertanya dua hal: masalah apa yang bisa diselesaikan komputer, dan seberapa cepat. Jawabannya dicari lewat model matematis, bukan mesin asli.</p>
      <h2>Sub-topik</h2>
      ${grid([
        { href: '/materi/it/teori-komputasi/automata',           icon: 'book', title: 'Teori Bahasa dan Automata', desc: 'Hierarki Chomsky interaktif, Tipe 3 sampai Tipe 0, dan pemanfaatannya' },
        { href: '/materi/it/teori-komputasi/complexity',          icon: 'book', title: 'Kompleksitas',              desc: 'Segera hadir' },
        { href: '/materi/it/teori-komputasi/computability',       icon: 'book', title: 'Komputabilitas',             desc: 'Segera hadir' },
        { href: '/materi/it/teori-komputasi/numericalcomputation',icon: 'book', title: 'Teori Komputasi Numerik',   desc: 'Segera hadir' },
      ])}`,
  },
  '/materi/it/teori-komputasi/complexity':           { title: 'Kompleksitas',              render: () => stub('Kompleksitas') },
  '/materi/it/teori-komputasi/computability':        { title: 'Komputabilitas',             render: () => stub('Komputabilitas') },
  '/materi/it/teori-komputasi/numericalcomputation': { title: 'Teori Komputasi Numerik',    render: () => stub('Teori Komputasi Numerik') },
  '/materi/it/teori-komputasi/automata': {
    title: 'Teori Bahasa dan Automata',
    render: () => ARTIKEL_CHOMSKY,
    init: initHub,
  },
  '/materi/it/teori-komputasi/automata/tipe3': {
    title: 'Tipe 3: Bahasa Reguler',
    render: () => ARTIKEL_TIPE3,
    init: initSimulators,
  },
  '/materi/it/teori-komputasi/automata/tipe2': {
    title: 'Tipe 2: Context Free',
    render: () => ARTIKEL_CFG,
    init: initCfg,
    ...(typeof cleanupCfg === 'function' ? { cleanup: cleanupCfg } : {}),
  },
  '/materi/it/teori-komputasi/automata/tipe1': {
    title: 'Tipe 1: Sensitif Konteks',
    render: () => stub('Tipe 1: Sensitif Konteks'),
  },
  '/materi/it/teori-komputasi/automata/tipe0': {
    title: 'Tipe 0: Tanpa Batasan',
    render: () => stub('Tipe 0: Tanpa Batasan'),
  },
  '/materi/it/teori-komputasi/automata/pemanfaatan': {
    title: 'Pemanfaatan',
    render: () => ARTIKEL_PEMANFAATAN,
  },
  '/materi/it/teori-komputasi/automata/pemanfaatan/compiler': {
    title: 'Compiler',
    render: () => APP_PAGES.compiler.html,
    init: APP_PAGES.compiler.init,
    ...(APP_PAGES.compiler.cleanup ? { cleanup: APP_PAGES.compiler.cleanup } : {}),
  },
  '/materi/it/teori-komputasi/automata/pemanfaatan/regex': {
    title: 'Regex',
    render: () => APP_PAGES.regex.html,
    init: APP_PAGES.regex.init,
    ...(APP_PAGES.regex.cleanup ? { cleanup: APP_PAGES.regex.cleanup } : {}),
  },
  '/materi/it/teori-komputasi/automata/pemanfaatan/hardware': {
    title: 'Hardware',
    render: () => APP_PAGES.hardware.html,
    init: APP_PAGES.hardware.init,
    ...(APP_PAGES.hardware.cleanup ? { cleanup: APP_PAGES.hardware.cleanup } : {}),
  },
  '/materi/it/teori-komputasi/automata/pemanfaatan/ai': {
    title: 'AI',
    render: () => APP_PAGES.ai.html,
    init: APP_PAGES.ai.init,
    ...(APP_PAGES.ai.cleanup ? { cleanup: APP_PAGES.ai.cleanup } : {}),
  },
  '/materi/it/teori-komputasi/automata/pemanfaatan/security': {
    title: 'Keamanan',
    render: () => APP_PAGES.security.html,
    init: APP_PAGES.security.init,
    ...(APP_PAGES.security.cleanup ? { cleanup: APP_PAGES.security.cleanup } : {}),
  },
  '/materi/it/teori-komputasi/automata/pemanfaatan/bioinformatika': {
    title: 'Bioinformatika',
    render: () => APP_PAGES.bioinformatika.html,
    init: APP_PAGES.bioinformatika.init,
    ...(APP_PAGES.bioinformatika.cleanup ? { cleanup: APP_PAGES.bioinformatika.cleanup } : {}),
  },
};
