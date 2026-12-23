# TASK.md: Portfolio Redesign Execution Tracker (`ahmadzkh.github.io`)

Status tracker for the **Sumi-Ink Manga Editorial + Sakuga VFX** rebuild. Execute sequentially; one atomic commit per completed task.

- [x] **T-01: Inisialisasi Dokumentasi SSoT (`DESIGN.md`, `AGENTS.md`, `CLAUDE.md`, `TASK.md`, & `docs/`)**
  - **Persona**: `Design System Architect` / `Technical Writer`
  - **Scope**: Membuat `DESIGN.md`, `AGENTS.md`, `CLAUDE.md`, `TASK.md`, dan struktur `docs/` Blueprint v2.0 dengan frontmatter valid dan `code_paths` terverifikasi.
  - **Agentic-TDD**:
    - *Red*: Validator `check-docs.mjs` gagal sebelum struktur `docs/` dan `AGENTS.md` terbentuk.
    - *Green*: Validator `check-docs.mjs` mengembalikan `exit code 0` (`0 errors, 0 warnings`).
  - **Commit Target**: `docs(ssot): initialize DESIGN.md, AGENTS.md, TASK.md, and blueprint v2 docs (T-01)`

- [x] **T-02: Migrasi Tailwind CSS v4, Pembersihan Dead Code, & Hardening Pipeline Deploy**
  - **Persona**: `DevOps Automator` & `Frontend Developer`
  - **Scope**: Memasang `tailwindcss` + `@tailwindcss/vite`, menghapus `gsap`, `@gsap/react`, `motion`, menghapus 21 berkas `src/components/reactbits/*` serta duplikat PDF `.hermes/`, memperbarui `vite.config.ts` (`base: '/'`), `index.html`, membuat `public/.nojekyll`, dan memperketat `.github/workflows/deploy.yml` (`npm ci` + `npm run lint`).
  - **Agentic-TDD**:
    - *Red*: Build gagal bila impor `reactbits/` belum dibersihkan atau konfigurasi Tailwind v4 belum terpasang.
    - *Green*: `npm run lint` dan `npm run build` mengembalikan `exit code 0`, serta `dist/.nojekyll` terbentuk otomatis.
  - **Commit Target**: `build(core): setup tailwind v4, purge unused reactbits/gsap, and harden deploy workflow (T-02)`

- [x] **T-03: Integrasi Lokal 6 Web Components Sakuga VFX & Sistem Token Sumi-Ink**
  - **Persona**: `Frontend Design Engineer`
  - **Scope**: Menambahkan modul lokal `src/lib/sakuga/` (`button`, `tabs`, `toggle`, `toast`, `tooltip`, `progress`), deklarasi tipe `src/types/sakuga.d.ts`, dan sistem token Light/Dark + `--sk-*` serta utilitas *halftone* & `prefers-reduced-motion` di `src/index.css`.
  - **Agentic-TDD**:
    - *Red*: Tag `<sakuga-button>` memicu error tipe pada `tsc -b` sebelum `sakuga.d.ts` tersedia.
    - *Green*: `tsc -b` lolos tanpa `any`, 6 custom elements terdaftar di `customElements`, dan variabel `--sk-*` sinkron dengan tema Light/Dark.
  - **Commit Target**: `feat(ui): integrate local sakuga-vfx custom elements and sumi-ink theme tokens (T-03)`

- [x] **T-04: Optimasi Aset `.webp` & Pembersihan Gambar Pensiun/Yatim**
  - **Persona**: `Performance Benchmarker`
  - **Scope**: Mengonversi aset aktif (5 proyek publik, 4 sertifikat utama, 1 foto profil) ke `.webp` *lowercase-kebab-case*, menyediakan 4 SVG pratinjau simulasi `BudgetControl` berlabel `[SIMULATED DUMMY DATA]`, dan menghapus berkas yatim, proyek lama, serta gambar Progate dasar.
  - **Agentic-TDD**:
    - *Red*: Total aset `public/images/` > 8 MB dengan ekstensi `.PNG` kapital.
    - *Green*: Total aset `public/images/` < 1 MB, nol berkas yatim, seluruh gambar aktif berformat `.webp` / `.svg`.
  - **Commit Target**: `perf(assets): convert active media to webp and remove retired/orphan images (T-04)`

- [x] **T-05: Implementasi Kontrak Data Ketat (`projects.ts`, `profile.ts`, `credentials.ts`)**
  - **Persona**: `TypeScript Domain Architect`
  - **Scope**: Membangun `src/data/projects.ts` (*discriminated union* `InternalEnterpriseProject` vs `PublicProject`), `src/data/profile.ts` (PT GBC `Okt 2026 - Sekarang`, LepKom UG aktif, surel `ahmadzakyhnm@gmail.com`, matriks stack), dan `src/data/credentials.ts` (BNSP + slot BNSP terbaru, DBS 2025, Dicoding, Hackathon/Lomba, serta *Text Ledger* Progate 2020) dwibahasa EN/ID tanpa *em-dash*.
  - **Agentic-TDD**:
    - *Red*: Kompilator menolak properti `liveUrl`/`repoUrl` pada tipe `internal-enterprise`; pencarian karakter *em-dash* gagal jika tersisa.
    - *Green*: `tsc -b` lolos 100%, nol karakter *em-dash* di seluruh `src/data/`.
  - **Commit Target**: `feat(data): add strict bilingual data contracts for projects, profile, and credentials (T-05)`

- [x] **T-06: Implementasi Shell Navigasi Responsif, Mobile Drawer, & Hero Manga Spread**
  - **Persona**: `Frontend Developer`
  - **Scope**: Membangun `Navbar.tsx` (navigasi desktop 1 baris, mobile drawer sheet `< 768px`, `<sakuga-toggle>` EN/ID & Light/Dark), sticky mobile CTA bar, dan `HeroSpread.tsx`.
  - **Agentic-TDD**:
    - *Red*: Pada `390x844` navigasi mobile sebelumnya tersembunyi tanpa tombol pembuka menu.
    - *Green*: Seluruh link navigasi berfungsi pada `1440x900` dan `390x844` tanpa *horizontal overflow* dan dapat diakses via keyboard.
  - **Commit Target**: `feat(layout): build editorial navbar, mobile drawer, and manga hero spread (T-06)`

- [x] **T-07: Implementasi Project Showcase & Interactive Screenshot Lightbox**
  - **Persona**: `Frontend Design Engineer`
  - **Scope**: Membangun `SmartMedia.tsx` (anti-CLS + skeleton + error state jujur), `ProjectShowcase.tsx` (`<sakuga-tabs>` + `<sakuga-tooltip>`), dan `InteractiveLightbox.tsx` (multi-slide, navigasi keyboard, zoom, preload slide, dan banner kerahasiaan NDA untuk `BudgetControl`).
  - **Agentic-TDD**:
    - *Red*: Kartu `BudgetControl` gagal uji bila merender link keluar; Lightbox gagal bila mengabaikan tombol `Escape`/`ArrowLeft`/`ArrowRight`.
    - *Green*: Pemisahan `Internal Enterprise` vs `Public` terverifikasi di DOM dan uji 4-state lolos penuh.
  - **Commit Target**: `feat(projects): implement tiered project showcase and multi-slide interactive lightbox (T-07)`

- [x] **T-08: Implementasi Seksi Pengalaman, Matriks Stack, Kredensial Hibrida, & Kontak**
  - **Persona**: `Frontend Developer`
  - **Scope**: Membangun `ExperienceAndStack.tsx`, `CredentialsLedger.tsx` (pratinjau `.webp` sertifikat utama + buku besar teks Progate & BNSP), `ContactFooter.tsx` (`<sakuga-toast>` salin email `ahmadzakyhnm@gmail.com`), merakit `App.tsx`, dan memperbarui `code_paths` di `docs/`.
  - **Agentic-TDD**:
    - *Red*: Tautan lokasi mati `href="#"` atau teks bahasa Inggris bocor pada mode `ID`.
    - *Green*: Seluruh halaman sinkron EN/ID, nol `href="#"`, toast salin surel berfungsi penuh.
  - **Commit Target**: `feat(sections): complete experience timeline, hybrid credentials ledger, and contact toast (T-08)`

- [x] **T-09: Verifikasi Runtime End-to-End, Audit Aksesibilitas/Kontras, & Antislop Delivery Gate**
  - **Persona**: `QA Verification Specialist`
  - **Scope**: Menjalankan `npm run lint`, `npm run build`, `check-docs.mjs`, dan verifikasi live preview Desktop (`1440x900`) + Mobile (`390x844`) di kedua tema dan bahasa, lalu menyusun laporan `walkthrough.md` + 4-Block `Antislop Delivery Gate`.
  - **Agentic-TDD**:
    - *Red*: Temuan `console.error`, *horizontal overflow*, atau elemen tak dapat difokus keyboard menggagalkan rilis.
    - *Green*: Seluruh kontrol interaktif, 4-State Torture Test, dan 4 blok Delivery Gate berstatus `PASS`.
  - **Commit Target**: `chore(qa): finalize accessibility polish and runtime verification checks (T-09)`

- [x] **T-10: Pembaruan Profil (IPK 3.71, Batch 2 Maganghub 2026, Progresi LepKom), Sertifikasi BNSP AI 2026, & Watermark Proteksi Internal**
  - **Persona**: `Frontend Developer` & `Security Hardening Engineer`
  - **Scope**: Memperbarui `profile.ts`, `credentials.ts`, `projects.ts`, `uiCopy.ts`, `HeroSpread.tsx`, `ExperienceAndStack.tsx`, `CredentialsLedger.tsx`, `SmartMedia.tsx`, `ProjectShowcase.tsx`, dan `InteractiveLightbox.tsx` (hapus `Sistem Utama` -> `Core Focus`, hapus redundansi label paralel, progresi Aslab Okt 2024 -> Instruktur Mar 2025, BNSP Associate Data Scientist Jul 2026, label singkat NDA + diagonal watermark perusahaan + proteksi anti-klik-kanan/drag/save).
  - **Agentic-TDD**:
    - *Red*: Banner teks NDA panjang masih tampil, IPK masih 3.70, dan gambar internal belum ber-watermark serta masih dapat diklik kanan.
    - *Green*: Watermark diagonal perusahaan melapisi media internal dengan proteksi contextmenu/drag/save aktif, BNSP AI Jul 2026 tampil teratas, dan seluruh teks bebas redundansi.
  - **Commit Target**: `feat(content): update profile, add BNSP AI 2026 cert, and harden internal preview watermark (T-10)`

- [x] **T-11: Preloader `<sakuga-progress>` & Peningkatan Koreografi Animasi Editorial**
  - **Persona**: `Frontend Design Engineer`
  - **Scope**: Mengintegrasikan `src/lib/sakuga/progress.js`, membuat `SakugaPreloader.tsx` pada setiap refresh halaman, membuat hook `useReveal.ts`, menyempurnakan animasi slide-in mobile drawer (`Navbar.tsx`), entrance bertahap Hero & seksi, serta transisi Lightbox yang lebih terasa.
  - **Agentic-TDD**:
    - *Red*: Halaman langsung tampil tanpa preloader Sakuga Progress dan mobile drawer terbuka seketika tanpa animasi slide.
    - *Green*: Preloader `<sakuga-progress>` berjalan hingga 100% lalu terangkat mulus, mobile drawer meluncur halus dengan stagger link, dan seluruh pengujian runtime `0 console errors`.
  - **Commit Target**: `feat(motion): add sakuga-progress preloader and elevate editorial motion choreography (T-11)`

- [x] **T-12: Pembaruan Tangkapan Layar Live Produksi (`.webp`) untuk Showcase Proyek Publik**
  - **Persona**: `Performance Benchmarker` & `Frontend Developer`
  - **Scope**: Mengambil tangkapan layar halaman depan terbaru dari website produksi (`Pytricity` Next.js, `SentiRank`, `HRIS LepKom`, `Mandiri Alumunium`), mengonversi ke `.webp` bebas scrollbar (`1008x640`, total `111 KB`), mempertahankan `Re:BestMajor` saat Streamlit sleeping, serta menyelaraskan dimensi di `src/data/projects.ts`.
  - **Agentic-TDD**:
    - *Red*: Screenshot `Pytricity` masih memakai versi PHP lama dan resolusi `SentiRank`/`Mandiri Alumunium` masih `640x360`.
    - *Green*: Seluruh 4 proyek publik aktif merender tampilan produksi terbaru (`1008x640` `.webp`), `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `perf(assets): refresh public project showcase captures from live deployments (T-12)`

- [x] **T-13: Pembaruan Repositori Aktif `Pytricity-2.0` & Cache-Busting Thumbnail Live**
  - **Persona**: `Frontend Developer`
  - **Scope**: Mengarahkan `repoUrl` proyek `Pytricity` di `src/data/projects.ts` ke `https://github.com/ahmadzkh/Pytricity-2.0`, memperbarui daftar stack, serta menambahkan cache-busting query `?v=2` pada 4 thumbnail `.webp` terbaru agar browser langsung memuat tampilan live Vercel terbaru.
  - **Agentic-TDD**:
    - *Red*: Tautan GitHub `Pytricity` masih menunjuk ke `/pytrcity` dan cache browser masih menyajikan gambar lama.
    - *Green*: Tautan GitHub menunjuk ke `https://github.com/ahmadzkh/Pytricity-2.0`, `pytricity.webp?v=2` merender tampilan Vercel terbaru, dan `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `fix(projects): point Pytricity repo to Pytricity-2.0 and cache-bust live thumbnails (T-13)`

- [x] **T-14: Penyeragaman Label Masa Berlaku `(Valid 3 Years)` pada Sertifikasi BNSP KKNI Level II**
  - **Persona**: `Frontend Developer`
  - **Scope**: Menambahkan keterangan `(Valid 3 Years)` / `(Berlaku 3 Tahun)` pada entri `bnsp-rpl-2021` di `src/data/credentials.ts` agar konsisten dengan entri `bnsp-ai-ads-2026`.
  - **Agentic-TDD**:
    - *Red*: Periode `bnsp-rpl-2021` belum mencantumkan label masa berlaku 3 tahun.
    - *Green*: Kedua entri BNSP menampilkan format konsisten dwibahasa dan `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `fix(credentials): add Valid 3 Years label to BNSP Level II entry (T-14)`

- [x] **T-15: Penambahan Efek Sumi-Ink Cursor Swarm Terbatas di Dalam Preloader (Plan B)**
  - **Persona**: `Frontend Design Engineer`
  - **Scope**: Menambahkan kawanan 10 kursor tinta (`--ink-primary` & `--accent-vermilion`) yang mengorbit monogram `AZH` lalu pecah menyebar saat tirai `SakugaPreloader` terangkat, tanpa meninggalkan kursor mengambang di halaman utama.
  - **Agentic-TDD**:
    - *Red*: Preloader hanya menampilkan ikon statis tanpa efek orbit kursor.
    - *Green*: 10 kursor mengorbit mulus saat preloader aktif, menyebar saat selesai, hilang 100% setelah preloader tertutup, dan `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `feat(motion): add bounded sumi-ink cursor swarm inside preloader curtain (T-15)`

- [x] **T-16: Watermark Logo Jababeka & Co. (`.webp`) dengan Opacity & Penempatan Terkalibrasi**
  - **Persona**: `Frontend Design Engineer` & `Security Hardening Engineer`
  - **Scope**: Mengonversi logo Jababeka & Co. ke `public/images/jababeka-watermark.webp` (`400x303`, `25.1 KB`) dan memperbarui `CompanyWatermark.tsx` dengan lapisan ubin diagonal (`opacity: 0.13`) serta jangkar tengah (`opacity: 0.22`) berbasis CSS background anti-drag.
  - **Agentic-TDD**:
    - *Red*: Watermark masih berupa teks SVG generik.
    - *Green*: Watermark logo Jababeka & Co. melapisi thumbnail dan Lightbox `BudgetControl` secara proporsional tanpa menutupi keterbacaan UI, serta `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `feat(security): replace BudgetControl watermark with Jababeka & Co. logo crest (T-16)`

- [x] **T-17: Pemasangan 4 Tangkapan Layar Uji Dummy `BudgetControl ERP` (`.webp`)**
  - **Persona**: `Performance Benchmarker` & `Frontend Developer`
  - **Scope**: Mengambil 4 layar utama dari sesi Super Admin lokal (`Dashboard`, `Business Plans`, `Pricelist`, `Pending Approvals`), mengonversi ke `.webp` (`1280x794`, total `143,7 KB`), menghapus 4 placeholder SVG lama, dan memperbarui `src/data/projects.ts`.
  - **Agentic-TDD**:
    - *Red*: Galeri `BudgetControl` masih menggunakan 4 SVG blueprint simulasi.
    - *Green*: Keempat slide merender tangkapan layar aplikasi nyata berdata dummy dengan watermark Jababeka & Co. serta proteksi anti-unduh, dan `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `feat(projects): replace BudgetControl blueprint placeholders with dummy-data WebP captures (T-17)`

- [x] **T-18: Pembaruan Foto Profil Baru ke Format `.webp` (`profile-zaky.webp`)**
  - **Persona**: `Frontend Developer`
  - **Scope**: Mengonversi `public/images/profile-zaky.jpeg` menjadi `public/images/profile-zaky.webp` (`600x600`), menghapus berkas `.jpeg`, dan memperbarui `src/data/profile.ts` dengan cache-busting `?v=2`.
  - **Agentic-TDD**:
    - *Red*: Berkas `.jpeg` melanggar standar aset `.webp`-only dan foto profil lama masih tampil.
    - *Green*: Hanya `profile-zaky.webp` tersisa di `public/images/`, `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `perf(assets): update profile photo to new graduation portrait WebP (T-18)`

- [x] **T-19: Penataan Ulang Panel Profil Hero Menjadi 2 Baris Desktop dengan Portrait Lebih Besar**
  - **Persona**: `Frontend Design Engineer`
  - **Scope**: Mengubah layout blok foto & peran aktif di `src/components/HeroSpread.tsx` menjadi 2 baris pada desktop (`lg:flex-col lg:items-start`) dan memperbesar bingkai foto dari `80x80` (`h-20 w-20`) menjadi `144x144` (`lg:h-36 lg:w-36`) dengan `object-top`.
  - **Agentic-TDD**:
    - *Red*: Foto `80x80` terlalu kecil dan teks peran terjepit di samping foto.
    - *Green*: Foto tampil `144x144` pada baris pertama dan detail peran tampil lega pada baris kedua di desktop; `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `style(hero): stack desktop dossier portrait into two rows with larger frame (T-19)`

- [x] **T-20: Pembaruan Foto Profil Studio Terbaru (`profile-zaky.png` -> `profile-zaky.webp`)**
  - **Persona**: `Frontend Developer`
  - **Scope**: Mengonversi `public/images/profile-zaky.png` menjadi `public/images/profile-zaky.webp` (`600x600`), menghapus berkas `.png`, dan memperbarui cache-busting `?v=3` di `src/data/profile.ts`.
  - **Agentic-TDD**:
    - *Red*: Berkas `.png` mentah (`754 KB`) melanggar standar `.webp`-only dan foto lama masih ter-cache.
    - *Green*: Hanya `profile-zaky.webp` tersisa di `public/images/`, `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `perf(assets): update profile photo from latest studio PNG to WebP (T-20)`

- [x] **T-21: Penambahan Proyek Publik `ATS CV Studio` & Penyesuaian Grid 3-Kolom**
  - **Persona**: `Frontend Developer`
  - **Scope**: Mengambil tangkapan layar live `https://ats-cv-generator-six.vercel.app/` (`1008x640`, `23 KB` `.webp`), menambahkan entri `ats-cv-studio` di `src/data/projects.ts`, memperbarui grid `selectedProjects` menjadi 3 kolom (`lg:grid-cols-3`) di `ProjectShowcase.tsx`, dan memperbarui hitungan tab `All (7)` / `Semua (7)` di `uiCopy.ts`.
  - **Agentic-TDD**:
    - *Red*: `ATS CV Studio` belum terdaftar dan tab filter masih bertuliskan `All (6)`.
    - *Green*: `ATS CV Studio` tampil pada grid 3 kolom seimbang dengan tautan live + Lightbox `.webp`, `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `feat(projects): add ATS CV Studio live PWA project and balance 3-col grid (T-21)`

- [x] **T-22: Penerapan Plan A Visibilitas Repo GitHub Selektif pada Kartu Proyek**
  - **Persona**: `Frontend Developer`
  - **Scope**: Menghapus `repoUrl` pada proyek komersial/produk (`Pytricity`, `Mandiri Alumunium`) di `src/data/projects.ts` sambil mempertahankan tautan repositori riset/ML (`SentiRank`, `Re:BestMajor`).
  - **Agentic-TDD**:
    - *Red*: Kartu `Pytricity` dan `Mandiri Alumunium` masih menampilkan tombol `GitHub`.
    - *Green*: Hanya `SentiRank` dan `Re:BestMajor` yang menampilkan tautan `GitHub`; `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `chore(projects): apply selective GitHub repo visibility per Plan A (T-22)`

- [x] **T-23: Perbaikan Clipping Popup Tooltip `?` pada Kartu Proyek Desktop**
  - **Persona**: `Frontend Design Engineer`
  - **Scope**: Memindahkan `overflow-hidden` dari `<article>` kartu ke kontainer media saja di `ProjectShowcase.tsx` serta menambahkan `z-index: 30` dan `overflow: visible` pada `sakuga-tooltip` di `src/index.css` agar balon tooltip `?` tampil utuh tanpa terpotong di batas atas kartu.
  - **Agentic-TDD**:
    - *Red*: Balon `<sakuga-tooltip>` terpotong oleh `overflow-hidden` pada `<article>`.
    - *Green*: Balon tooltip tampil utuh di atas batas kartu saat hover/focus/tap, dan `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `fix(ui): prevent sakuga-tooltip speech bubble clipping inside project card (T-23)`

- [x] **T-24: Penurunan Sementara Showcase `BudgetControl ERP` & Pembersihan Aset Terkait**
  - **Persona**: `Frontend Developer`
  - **Scope**: Menghapus entri `budget-control` dari `src/data/projects.ts`, menghapus 4 gambar `budget-control-*.webp` + `jababeka-watermark.webp` agar tidak ada aset yatim di `dist/`, menyesuaikan label tab menjadi `All (6)` / `Enterprise & Systems` di `uiCopy.ts`, dan menyinkronkan `docs/10-product/prd.md`.
  - **Agentic-TDD**:
    - *Red*: Kartu `BudgetControl ERP` masih tampil dan tab masih bertuliskan `All (7)`.
    - *Green*: Showcase menampilkan 6 proyek publik bersih (`3` Featured + `3` Selected), nol aset yatim di `public/images/`, dan `npm run lint && npm run build` lolos `exit code 0`.
  - **Commit Target**: `chore(projects): temporarily drop BudgetControl showcase and orphan assets (T-24)`

## Upgrade Motion V2

- [x] **T-25: Buka aturan desain**
  - **Persona**: Design Engineer.
  - **Scope**: Selaraskan DESIGN.md dan AGENTS.md dengan Motion 5, stack baru, tipografi, dan pengecualian OG .jpg; daftarkan T-26 sampai T-36.
  - **Agentic-TDD**: Red: aturan Sakuga lama bertentangan dengan plan. Green: dokumen aturan konsisten, lint dan build lolos.
  - **Commit Target**: `docs(design): allow motion v2 stack (T-25)`

- [ ] **T-26: Perbaiki bug dasar**
  - **Persona**: Frontend Developer.
  - **Scope**: Perbaiki clipping screenshot, animasi tutup drawer, persistensi bahasa, tema sistem, Retry lokal, tabel Progate mobile, dan CI.
  - **Agentic-TDD**: Red: screenshot terpotong dan drawer tutup tanpa transisi. Green: viewport 360, 1024, 1366, 1920 benar; lint dan build lolos.
  - **Commit Target**: `fix(ui): repair media, drawer, preferences, and mobile ledger (T-26)`

- [ ] **T-27: Ganti gambar showcase**
  - **Persona**: Frontend Developer.
  - **Scope**: Tambah slide nyata 16:10 dalam dua ukuran WebP, BrowserFrame, caption EN/ID, srcSet, dan sizes. Layar terlindung memerlukan materi demo pemilik.
  - **Agentic-TDD**: Red: tiap proyek hanya punya satu slide. Green: galeri multi-slide tanpa data pribadi, dimensi dan ukuran aset sesuai plan.
  - **Commit Target**: `feat(projects): expand real showcase galleries (T-27)`

- [ ] **T-28: Tipografi dan token**
  - **Persona**: Design Engineer.
  - **Scope**: Font lokal variable, tiga level panel, token gerak dan bayangan, tanpa Google Fonts.
  - **Agentic-TDD**: Red: font eksternal render-blocking. Green: font lokal, CLS di bawah 0,05, lint dan build lolos.
  - **Commit Target**: `style(design): establish editorial typography and panel hierarchy (T-28)`

- [ ] **T-29: Fondasi motion**
  - **Persona**: Frontend Developer.
  - **Scope**: GSAP, ScrollTrigger, SplitText, Lenis, View Transitions, dan scroll lock konsisten.
  - **Agentic-TDD**: Red: scroll lock tersebar. Green: reduced motion dan navigasi anchor tetap bekerja.
  - **Commit Target**: `feat(motion): add shared scroll and transition foundation (T-29)`

- [ ] **T-30: Ganti Sakuga**
  - **Persona**: Frontend Developer.
  - **Scope**: MangaButton, FilterTabs, Tooltip, Toast, hapus Sakuga, transisi filter.
  - **Agentic-TDD**: Red: bundle Sakuga masih dimuat. Green: kontrol keyboard dan filter bekerja, bundle turun.
  - **Commit Target**: `refactor(ui): replace sakuga controls with local primitives (T-30)`

- [ ] **T-31: Intro dan hero**
  - **Persona**: Design Engineer.
  - **Scope**: Intro sekali per sesi maksimal 900ms, hero tiga panel, animasi headline, marquee stack.
  - **Agentic-TDD**: Red: preloader berulang setiap refresh. Green: reduced motion langsung tampil dan konten selalu tersedia.
  - **Commit Target**: `feat(hero): choreograph manga intro and hero spread (T-31)`

- [ ] **T-32: Showcase tumpukan halaman**
  - **Persona**: Design Engineer.
  - **Scope**: Sticky stack kondisional, wipe media, kursor Lihat, rotasi slide karya pendukung.
  - **Agentic-TDD**: Red: kartu masih reveal seragam. Green: stack aktif pada layar cukup tinggi dan mati pada layar pendek.
  - **Commit Target**: `feat(projects): stack featured manga spreads (T-32)`

- [ ] **T-33: Lightbox dan studi kasus**
  - **Persona**: Frontend Developer.
  - **Scope**: Dialog lazy, fokus, swipe, transisi media, field studi kasus opsional tanpa konten rekaan.
  - **Agentic-TDD**: Red: fokus dan scroll lock bocor saat Escape. Green: dialog dapat ditutup berulang dan fokus kembali.
  - **Commit Target**: `feat(projects): build accessible case study lightbox (T-33)`

- [ ] **T-34: About dan seksi akhir**
  - **Persona**: Design Engineer.
  - **Scope**: Pindah bio, animasi timeline, matriks skill, tilt sertifikat, kontak, navbar progres.
  - **Agentic-TDD**: Red: bio terkubur dan navbar tak menunjukkan posisi. Green: alur baca dan kontrol bekerja pada mobile dan desktop.
  - **Commit Target**: `feat(sections): refine about, experience, credentials, and contact (T-34)`

- [ ] **T-35: Shader halftone opsional**
  - **Persona**: Performance Engineer.
  - **Scope**: Shader OGL lazy pada desktop pointer fine, DPR terbatas dan pause saat tidak terlihat.
  - **Agentic-TDD**: Red: WebGL berjalan di mobile. Green: chunk opsional dan fallback tanpa WebGL.
  - **Commit Target**: `feat(hero): add optional lazy halftone shader (T-35)`

- [ ] **T-36: Tema, SEO, performa, dan QA**
  - **Persona**: QA Specialist.
  - **Scope**: Transisi tema, metadata SEO, OG image, sitemap, robots, preload, audit breakpoint, bahasa dan motion.
  - **Agentic-TDD**: Red: OG dan canonical absen. Green: target Lighthouse dan web vitals dalam plan tercapai.
  - **Commit Target**: `chore(qa): finish SEO, performance, and runtime gates (T-36)`
