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
        { href: '/materi/elektro', icon: 'circuit', title: 'Elektro', desc: 'Sistem tenaga, elektronika, telekomunikasi, kendali, dan komputer' },
        { href: '/materi/aerospace',   icon: 'rocket',  title: 'Aerospace',   desc: 'Penerbangan, orbit, telemetri' },
        { href: '/materi/matematika',  icon: 'book',    title: 'Matematika',  desc: 'Matematika dasar dan lanjutan' },
      ])}`,
  },
  '/materi/elektro': {
    title: 'Elektro',
    render: () => `
      <h1>Elektro</h1>
      <div class="topic-subgrid electro-grid">
        ${[
          ['/materi/elektro/tenaga', 'Sistem Tenaga Listrik', 'power'],
          ['/materi/elektro/elektronika', 'Elektronika', 'electronics'],
          ['/materi/elektro/telekomunikasi', 'Telekomunikasi & Pengolahan Sinyal', 'telecom'],
          ['/materi/elektro/kendali', 'Sistem Kendali & Instrumentasi', 'control'],
          ['/materi/elektro/biomedis', 'Biomedis', 'electronics'],
          ['/materi/elektro/robotika', 'Robotika', 'robot'],
        ].map(([href, title, art]) => topicCard(href, title, art)).join('')}
        ${topicCard('/materi/it', 'Komputer & Informatika', 'computer')}
      </div>`,
  },
  '/materi/aerospace': {
    title: 'Aerospace',
    render: () => `
      <h1>Aerospace</h1>
      <div class="topic-board">
        <section class="topic-group">
          <h2>Divisi / Tim / Materi / Pemahaman</h2>
          <div class="topic-subgrid">
            ${[
              ['/materi/aerospace/aerodinamika', 'Aerodinamika & Mekanika Fluida', 'airflow'],
              ['/materi/aerospace/struktur', 'Struktur & Material', 'structure'],
              ['/materi/aerospace/propulsi', 'Sistem Propulsi', 'propulsion'],
              ['/materi/aerospace/avionik', 'Avionik, Kendali, & Elektronika', 'avionics'],
              ['/materi/aerospace/perangkat-lunak', 'Perangkat Lunak, Otonomi, & Komputer Visi', 'ai'],
            ].map(([href, title, art]) => topicCard(href, title, art)).join('')}
          </div>
        </section>
        <section class="topic-group">
          <h2>Jenis Wahana Aerospace</h2>
          <div class="topic-subgrid">
            <a class="vehicle-card topic-link" href="#/materi/aerospace/aeronautika">
              <div class="vehicle-visual">
                <svg viewBox="0 0 420 260" role="img" aria-label="Pesawat terbang di orbit Bumi">
                  <circle cx="210" cy="225" r="145" fill="var(--accent)" opacity=".18"/>
                  <circle cx="210" cy="225" r="118" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="3"/>
                  <path d="M55 150c70-48 150-47 310-3" fill="none" stroke="var(--muted)" stroke-width="3" stroke-dasharray="8 10"/>
                  <path d="M115 142l175-32c16-3 29 1 34 10l-43 25-125 23-42 6z" fill="var(--surface)" stroke="var(--text)" stroke-width="3"/>
                  <path d="M226 110l58 42-72 10zM156 168l-18 44h38l35-43M299 120l30 33-42-5" fill="var(--soft)" stroke="var(--text)" stroke-width="3"/>
                  <circle cx="182" cy="124" r="5" fill="var(--accent)"/>
                </svg>
              </div>
              <h2>Aeronautika</h2>
            </a>
            <a class="vehicle-card topic-link" href="#/materi/aerospace/astronautika">
              <div class="vehicle-visual space-visual">
                <svg viewBox="0 0 420 260" role="img" aria-label="Wahana astronautika di luar Bumi">
                  <rect width="420" height="260" rx="18" fill="#080d1f"/>
                  <g fill="#fff" opacity=".85"><circle cx="42" cy="48" r="2"/><circle cx="92" cy="92" r="1.5"/><circle cx="342" cy="42" r="2"/><circle cx="378" cy="112" r="1.5"/><circle cx="280" cy="82" r="1.5"/><circle cx="198" cy="38" r="1.5"/></g>
                  <circle cx="210" cy="130" r="38" fill="var(--surface)" stroke="var(--accent)" stroke-width="4"/>
                  <rect x="198" y="92" width="24" height="76" rx="12" fill="var(--surface-2)" stroke="var(--text)" stroke-width="3"/>
                  <rect x="116" y="114" width="82" height="32" rx="4" fill="var(--soft)" stroke="var(--accent)" stroke-width="3"/>
                  <rect x="222" y="114" width="82" height="32" rx="4" fill="var(--soft)" stroke="var(--accent)" stroke-width="3"/>
                  <path d="M198 168l-22 43h28l16-43M222 168l22 43h-28l-16-43" fill="var(--soft)" stroke="var(--text)" stroke-width="3"/>
                </svg>
              </div>
              <h2>Astronautika</h2>
            </a>
          </div>
        </section>
      </div>`,
  },
  '/materi/matematika': {
    title: 'Matematika',
    render: () => `
      <h1>Matematika</h1>
      <div class="topic-board">
        <section class="topic-group">
          <h2>Matematika Dasar</h2>
          <div class="topic-subgrid">
            ${[
              ['/materi/matematika/aritmetika', 'Aritmetika', 'math'],
              ['/materi/matematika/aljabar-dasar', 'Aljabar Dasar', 'algebra'],
              ['/materi/matematika/geometri', 'Geometri', 'structure'],
              ['/materi/matematika/trigonometri-dasar', 'Trigonometri Dasar', 'automata'],
              ['/materi/matematika/statistika-dasar', 'Statistika Dasar', 'probability'],
            ].map(([href, title, art]) => topicCard(href, title, art)).join('')}
          </div>
        </section>
        <section class="topic-group">
          <h2>Matematika Lanjutan</h2>
          <section class="calculus-box">
            <h3>Kalkulus</h3>
            <div class="advanced-math-grid">
              ${[
                ['/materi/matematika/kalkulus-1', 'Kalkulus 1'],
                ['/materi/matematika/kalkulus-2', 'Kalkulus 2'],
                ['/materi/matematika/kalkulus-3', 'Kalkulus 3'],
              ].map(([href, title]) => topicCard(href, title, 'calculus')).join('')}
            </div>
          </section>
          <div class="advanced-math-grid advanced-math-secondary">
            ${topicCard('/materi/matematika/probabilitas-statistika', 'Probabilitas & Statistika', 'probability')}
            ${topicCard('/materi/matematika/aljabar-linear', 'Aljabar Linear', 'algebra')}
            ${topicCard('/materi/matematika/matematika-diskrit', 'Matematika Diskrit', 'data')}
          </div>
        </section>
      </div>`,
  },
  '/materi/matematika/aljabar-linear': {
    title: 'Aljabar Linear',
    render: () => `
      <h1>Aljabar Linear</h1>
      <p class="lead">Aljabar linear mempelajari vektor, matriks, sistem persamaan linear, transformasi linear, ruang vektor, dan nilai eigen beserta penerapannya.</p>

      <h2>Pendekatan Ilmu Komputer</h2>
      <div class="grid">
        <article class="card">
          <span class="badge">Buku utama</span>
          <h3>Elementary Linear Algebra: Applications Version, 11th Edition</h3>
          <p>Howard Anton &amp; Chris Rorres. Menjelaskan aljabar linear dengan contoh aplikasi yang relevan untuk komputasi, grafik, dan pemodelan sistem.</p>
          <p><a class="btn" href="assets/books/howard_anton_chris_rorres_elementary_linear_algebra_applications_version_11th_edition.pdf" target="_blank" rel="noopener">Buka PDF</a></p>
        </article>
      </div>

      <h2>Pendekatan Engineering</h2>
      <div class="grid">
        <article class="card">
          <span class="badge">Buku pendamping</span>
          <h3>Advanced Engineering Mathematics, 10th Edition</h3>
          <p>Erwin Kreyszig. Melengkapi pemahaman aljabar linear dengan pendekatan teknik, analisis matriks, sistem linear, dan aplikasinya pada masalah engineering.</p>
          <p><a class="btn" href="assets/books/advanced-engineering-mathematics_by-erwin-kreyszig-__10th_edition-1.pdf" target="_blank" rel="noopener">Buka PDF</a></p>
        </article>
      </div>

      <h2>Topik Utama</h2>
      <ul>
        <li>Vektor, matriks, dan sistem persamaan linear</li>
        <li>Ruang vektor, basis, dimensi, dan transformasi linear</li>
        <li>Determinan, nilai eigen, dan vektor eigen</li>
        <li>Ortogonalitas, dekomposisi, dan aplikasi komputasi numerik</li>
      </ul>`,
  },
  '/materi/it': {
    title: 'IT',
    render: () => `
      <h1>IT</h1>
      <div class="topic-subgrid">
        ${[
          ['/materi/it/basic', 'Dasar Pemrograman Komputer', 'code'],
          ['/materi/it/dsa', 'Algoritma dan Struktur Data', 'data'],
          ['/materi/it/arsiokom', 'Arsitektur dan Organisasi Komputer', 'chip'],
          ['/materi/it/oop', 'Pemrograman Berorientasi Objek', 'oop'],
          ['/materi/it/teori-komputasi', 'Teori Komputasi', 'automata'],
          ['/materi/it/os', 'Sistem Operasi', 'os'],
          ['/materi/it/network', 'Jaringan Komputer', 'network'],
          ['/materi/it/database', 'Basis Data', 'data'],
        ].map(([href, title, art]) => topicCard(href, title, art)).join('')}
      </div>`,
  },

  '/materi/it/basic': {
    title: 'Dasar Pemrograman Komputer',
    render: () => `
      <h1>Dasar Pemrograman Komputer</h1>
      <div class="topic-subgrid single-row">
        ${[
          ['/materi/it/basic/cpp', 'C++', 'cpp'],
          ['/materi/it/basic/python', 'Python', 'python'],
          ['/materi/it/basic/java', 'Java', 'java'],
        ].map(([href, title, art]) => topicCard(href, title, art)).join('')}
      </div>`,
  },
  '/materi/it/dsa': {
    title: 'Algoritma dan Struktur Data',
    render: () => `
      <h1>Algoritma dan Struktur Data</h1>
      <div class="topic-board">
        <section class="topic-group">
          <h2>Algoritma</h2>
          <div class="topic-subgrid">
            ${[
              ['/materi/it/dsa/pencarian', 'Pencarian'],
              ['/materi/it/dsa/pengurutan', 'Pengurutan'],
              ['/materi/it/dsa/rekursi', 'Rekursi'],
              ['/materi/it/dsa/greedy', 'Greedy'],
              ['/materi/it/dsa/divide-conquer', 'Divide and Conquer'],
              ['/materi/it/dsa/dynamic-programming', 'Dynamic Programming'],
            ].map(([href, title]) => topicCard(href, title, 'data')).join('')}
          </div>
        </section>
        <section class="topic-group">
          <h2>Struktur Data</h2>
          <div class="topic-subgrid">
            ${[
              ['/materi/it/dsa/array', 'Array'],
              ['/materi/it/dsa/linked-list', 'Linked List'],
              ['/materi/it/dsa/stack', 'Stack'],
              ['/materi/it/dsa/queue', 'Queue'],
              ['/materi/it/dsa/tree', 'Tree'],
              ['/materi/it/dsa/graph', 'Graph'],
              ['/materi/it/dsa/hash-table', 'Hash Table'],
            ].map(([href, title]) => topicCard(href, title, 'data')).join('')}
          </div>
        </section>
      </div>`,
  },
  '/materi/it/arsiokom': {
    title: 'Arsitektur dan Organisasi Komputer',
    render: () => `
      <h1>Arsitektur dan Organisasi Komputer</h1>
      <div class="topic-subgrid single-row">
        ${[
          ['/materi/it/arsiokom/sap-1', 'SAP-1', 'chip'],
          ['/materi/it/arsiokom/mips', 'MIPS', 'chip'],
        ].map(([href, title, art]) => topicCard(href, title, art)).join('')}
      </div>`,
  },
  '/materi/it/arsiokom/mips': {
    title: 'MIPS',
    render: () => `
      <h1>MIPS</h1>
      <p class="lead">MIPS (Microprocessor without Interlocked Pipelined Stages) adalah arsitektur instruction set (ISA) RISC yang digunakan untuk mempelajari hubungan instruksi perangkat lunak dengan cara kerja prosesor.</p>
      <div class="topic-board">
        <section class="topic-group">
          <h2>Pengenalan MIPS</h2>
          <ul>
            <li><b>RISC vs CISC:</b> RISC menggunakan instruksi yang relatif sederhana dan seragam; CISC menyediakan instruksi yang lebih kompleks. MIPS merupakan contoh arsitektur RISC.</li>
            <li><b>Letak MIPS:</b> MIPS berada pada lapisan Instruction Set Architecture, sebagai antarmuka antara perangkat lunak dan implementasi perangkat keras prosesor.</li>
            <li><b>Arsitektur MIPS:</b> pengenalan model instruksi, register, memori, dan alur eksekusi yang menjadi dasar materi berikutnya.</li>
          </ul>
          <ul class="stack" aria-label="Lapisan komputer; MIPS berada pada lapisan instruction set architecture">
            <li><b>Aplikasi</b><span>Program yang digunakan pengguna</span></li>
            <li><b>Algoritma</b><span>Langkah penyelesaian masalah</span></li>
            <li><b>Bahasa pemrograman</b><span>C, Java, dan lainnya</span></li>
            <li><b>Bahasa assembly</b><span>Representasi instruksi yang mudah dibaca</span></li>
            <li><b>Machine code</b><span>Instruksi dalam bentuk bit</span></li>
            <li class="top"><b>Instruction Set Architecture (MIPS)</b><em>Lapisan tempat MIPS berada</em></li>
            <li><b>Microarchitecture</b><span>Implementasi ISA di dalam prosesor</span></li>
            <li><b>Gerbang logika &amp; register</b><span>Blok penyusun rangkaian digital</span></li>
            <li><b>IC &amp; transistor</b><span>Komponen elektronika</span></li>
            <li><b>Elektronika &amp; fisika</b><span>Dasar perangkat keras</span></li>
          </ul>
        </section>
        <section class="topic-group">
          <h2>Arsitektur MIPS</h2>
          <p>Pelajari datapath dan kendali yang menjalankan instruksi MIPS.</p>
          <ul>
            <li>Arsitektur MIPS satu siklus</li>
            <li>Komponen utama MIPS</li>
            <li>Komponen pendukung MIPS</li>
            <li>Unit kendali MIPS</li>
          </ul>
        </section>
        <section class="topic-group">
          <h2>Instruksi MIPS</h2>
          <ul>
            <li><b>Tahapan instruksi:</b> Fetch, Decode, Execute</li>
            <li><b>Format instruksi:</b> Format R, Format I, Format J</li>
            <li><b>Tipe instruksi:</b> R, Load &amp; Store, Branch</li>
          </ul>
        </section>
        <section class="topic-group">
          <h2>Bahasa Assembly MIPS</h2>
          <ul>
            <li>Tipe instruksi MIPS dan instruksi pemrograman</li>
            <li>Instruksi aritmetika dan logika</li>
            <li>Instruksi shift dan pembuatan konstanta</li>
            <li>Branching, conditional statements, dan unconditional statements</li>
            <li>Switch case, while loop, dan for loops</li>
            <li>Array</li>
            <li>Fungsi / prosedur dan syscall</li>
            <li>Menjalankan program menggunakan QtSpim</li>
          </ul>
        </section>
        <section class="topic-group">
          <h2>Addressing Modes</h2>
          <ul>
            <li>Pengalamatan register</li>
            <li>Pengalamatan base atau displacement</li>
            <li>Pengalamatan immediate</li>
            <li>Pengalamatan PC-relative</li>
            <li>Pengalamatan pseudodirect</li>
          </ul>
        </section>
      </div>`,
  },
  '/materi/it/oop': {
    title: 'Pemrograman Berorientasi Objek',
    render: () => `
      <h1>Pemrograman Berorientasi Objek</h1>
      <div class="topic-subgrid single-row">
        ${[
          ['/materi/it/oop/java', 'Java', 'java'],
          ['/materi/it/oop/python', 'Python', 'python'],
        ].map(([href, title, art]) => topicCard(href, title, art)).join('')}
      </div>`,
  },
  '/materi/it/os':       { title: 'Sistem Operasi',              render: () => subtopicPage('Sistem Operasi', 'Mempelajari proses, memori, sistem berkas, penjadwalan, dan antarmuka antara perangkat lunak dengan perangkat keras.') },
  '/materi/it/network':  { title: 'Jaringan Komputer',            render: () => subtopicPage('Jaringan Komputer', 'Mempelajari komunikasi jaringan, protokol, alamat, routing, perangkat jaringan, dan keamanan.') },
  '/materi/it/database': { title: 'Basis Data',                   render: () => subtopicPage('Basis Data', 'Mempelajari penyimpanan data, model relasional, query, transaksi, normalisasi, dan integritas data.') },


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
        { href: '/materi/it/teori-komputasi/numericalcomputation',icon: 'book', title: 'Metode Komputasi Numerik',   desc: 'Segera hadir' },
      ])}`,
  },
  '/materi/it/teori-komputasi/complexity':           { title: 'Kompleksitas',              render: () => stub('Kompleksitas') },
  '/materi/it/teori-komputasi/computability':        { title: 'Komputabilitas',             render: () => stub('Komputabilitas') },
  '/materi/it/teori-komputasi/numericalcomputation': { title: 'Metode Komputasi Numerik',    render: () => stub('Metode Komputasi Numerik') },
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

Object.assign(PAGES, {
  '/materi/elektronika': {
    title: 'Elektro',
    render: () => `
      <h1>Elektro</h1>
      <p class="lead">Halaman Elektronika lama telah diganti nama menjadi Elektro.</p>
      <p><a class="btn" href="#/materi/elektro">Buka halaman Elektro</a></p>`,
  },
  '/materi/elektro/tenaga': {
    title: 'Sistem Tenaga Listrik',
    render: () => subtopicPage('Sistem Tenaga Listrik', 'Mempelajari pembangkitan, transmisi, distribusi, proteksi, dan pemanfaatan energi listrik.'),
  },
  '/materi/elektro/elektronika': {
    title: 'Elektronika',
    render: () => subtopicPage('Elektronika', 'Mempelajari komponen, rangkaian analog dan digital, serta sistem elektronik.'),
  },
  '/materi/elektro/telekomunikasi': {
    title: 'Telekomunikasi & Pengolahan Sinyal',
    render: () => subtopicPage('Telekomunikasi & Pengolahan Sinyal', 'Mempelajari komunikasi data, transmisi sinyal, modulasi, dan pemrosesan sinyal.'),
  },
  '/materi/elektro/kendali': {
    title: 'Sistem Kendali & Instrumentasi',
    render: () => subtopicPage('Sistem Kendali & Instrumentasi', 'Mempelajari sensor, aktuator, kendali otomatis, pengukuran, dan instrumentasi.'),
  },
  '/materi/elektro/biomedis': {
    title: 'Biomedis',
    render: () => subtopicPage('Biomedis', 'Mempelajari penerapan elektronika, instrumentasi, sensor, dan pemrosesan sinyal pada perangkat serta sistem kesehatan.'),
  },
  '/materi/elektro/robotika': {
    title: 'Robotika',
    render: () => subtopicPage('Robotika', 'Mempelajari perancangan robot melalui integrasi mekanika, elektronika, sensor, aktuator, kendali, dan pemrograman.'),
  },
  '/materi/aerospace/aerodinamika': {
    title: 'Aerodinamika & Mekanika Fluida',
    render: () => subtopicPage('Aerodinamika & Mekanika Fluida', 'Mempelajari aliran udara, gaya aerodinamika, simulasi, dan integrasi airframe.'),
  },
  '/materi/aerospace/struktur': {
    title: 'Struktur & Material',
    render: () => subtopicPage('Struktur & Material', 'Mempelajari struktur wahana, material komposit dan logam, serta proses manufaktur.'),
  },
  '/materi/aerospace/propulsi': {
    title: 'Sistem Propulsi',
    render: () => subtopicPage('Sistem Propulsi', 'Mempelajari sistem tenaga penggerak, mesin, motor, propeller, dan roket.'),
  },
  '/materi/aerospace/avionik': {
    title: 'Avionik, Kendali, & Elektronika',
    render: () => subtopicPage('Avionik, Kendali, & Elektronika', 'Mempelajari navigasi, kendali, sensor, aktuator, dan sistem avionik GNC.'),
  },
  '/materi/aerospace/perangkat-lunak': {
    title: 'Perangkat Lunak, Otonomi, & Komputer Visi',
    render: () => subtopicPage('Perangkat Lunak, Otonomi, & Komputer Visi', 'Mempelajari perangkat lunak misi, kecerdasan buatan, navigasi otonom, dan computer vision.'),
  },
  '/materi/aerospace/aeronautika': {
    title: 'Aeronautika',
    render: () => `
      <h1>Aeronautika</h1>
      <p class="lead">Wahana yang beroperasi di atmosfer Bumi.</p>
      <div class="topic-subgrid">
        ${[
          ['fixed-wing', 'Fixed-wing'],
          ['rotary-wing-multirotor', 'Rotary-wing / Multirotor'],
          ['hybrid-vtol', 'Hybrid / VTOL'],
          ['aerostat', 'Aerostat'],
          ['flapping-wing', 'Flapping Wing'],
        ].map(([slug, title]) => `<a class="topic-box topic-link" href="#/materi/aerospace/aeronautika/${slug}"><h3>${title}</h3></a>`).join('')}
      </div>`,
  },
  '/materi/aerospace/astronautika': {
    title: 'Astronautika',
    render: () => `
      <h1>Astronautika</h1>
      <p class="lead">Wahana dan sistem yang beroperasi di luar atmosfer Bumi.</p>
      <div class="topic-subgrid">
        ${[
          ['launch-vehicle', 'Launch Vehicle'],
          ['satelit', 'Satelit'],
          ['space-probe-rover', 'Space Probe & Rover'],
          ['crewed-spacecraft-station', 'Crewed Spacecraft & Space Station'],
        ].map(([slug, title]) => `<a class="topic-box topic-link" href="#/materi/aerospace/astronautika/${slug}"><h3>${title}</h3></a>`).join('')}
      </div>`,
  },
});

const addedSubpages = [
  ['/materi/aerospace/aeronautika/fixed-wing', 'Fixed-wing'],
  ['/materi/aerospace/aeronautika/rotary-wing-multirotor', 'Rotary-wing / Multirotor'],
  ['/materi/aerospace/aeronautika/hybrid-vtol', 'Hybrid / VTOL'],
  ['/materi/aerospace/aeronautika/aerostat', 'Aerostat'],
  ['/materi/aerospace/aeronautika/flapping-wing', 'Flapping Wing'],
  ['/materi/aerospace/astronautika/launch-vehicle', 'Launch Vehicle'],
  ['/materi/aerospace/astronautika/satelit', 'Satelit'],
  ['/materi/aerospace/astronautika/space-probe-rover', 'Space Probe & Rover'],
  ['/materi/aerospace/astronautika/crewed-spacecraft-station', 'Crewed Spacecraft & Space Station'],
];

[
  ...addedSubpages,
  ['/materi/matematika/aritmetika', 'Aritmetika'],
  ['/materi/matematika/aljabar-dasar', 'Aljabar Dasar'],
  ['/materi/matematika/geometri', 'Geometri'],
  ['/materi/matematika/trigonometri-dasar', 'Trigonometri Dasar'],
  ['/materi/matematika/statistika-dasar', 'Statistika Dasar'],
  ['/materi/matematika/kalkulus', 'Kalkulus'],
  ['/materi/matematika/kalkulus-1', 'Kalkulus 1'],
  ['/materi/matematika/kalkulus-2', 'Kalkulus 2'],
  ['/materi/matematika/kalkulus-3', 'Kalkulus 3'],
  ['/materi/matematika/probabilitas-statistika', 'Probabilitas & Statistika'],
  ['/materi/matematika/aljabar-linear', 'Aljabar Linear'],
  ['/materi/matematika/matematika-diskrit', 'Matematika Diskrit'],
  ['/materi/it/basic/cpp', 'C++'],
  ['/materi/it/basic/python', 'Python'],
  ['/materi/it/basic/java', 'Java'],
  ['/materi/it/oop/java', 'Java - Pemrograman Berorientasi Objek'],
  ['/materi/it/oop/python', 'Python - Pemrograman Berorientasi Objek'],
  ['/materi/it/arsiokom/sap-1', 'SAP-1'],
  ['/materi/it/arsiokom/mips', 'MIPS'],
  ['/materi/it/dsa/pencarian', 'Pencarian'],
  ['/materi/it/dsa/pengurutan', 'Pengurutan'],
  ['/materi/it/dsa/rekursi', 'Rekursi'],
  ['/materi/it/dsa/greedy', 'Greedy'],
  ['/materi/it/dsa/divide-conquer', 'Divide and Conquer'],
  ['/materi/it/dsa/dynamic-programming', 'Dynamic Programming'],
  ['/materi/it/dsa/array', 'Array'],
  ['/materi/it/dsa/linked-list', 'Linked List'],
  ['/materi/it/dsa/stack', 'Stack'],
  ['/materi/it/dsa/queue', 'Queue'],
  ['/materi/it/dsa/tree', 'Tree'],
  ['/materi/it/dsa/graph', 'Graph'],
  ['/materi/it/dsa/hash-table', 'Hash Table'],
].forEach(([path, title]) => {
  if (!PAGES[path]) {
    PAGES[path] = {
      title,
      render: () => subtopicPage(title, `Mempelajari konsep dasar, prinsip kerja, dan penerapan ${title} secara bertahap.`),
    };
  }
});
