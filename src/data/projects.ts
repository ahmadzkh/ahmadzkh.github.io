import type { LocalizedList, LocalizedText } from "./types";

export interface ProjectSlide {
  readonly id: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: LocalizedText;
  readonly caption: LocalizedText;
  readonly isSimulatedDummy?: boolean;
}

interface BaseProject {
  readonly id: string;
  readonly slug: string;
  readonly tier: "featured" | "selected";
  readonly category: "enterprise" | "fullstack" | "ml";
  readonly period: string;
  readonly title: string;
  readonly subtitle: LocalizedText;
  readonly role: LocalizedText;
  readonly summary: LocalizedText;
  readonly businessUnderstanding: LocalizedText;
  readonly architectureNotes: LocalizedList;
  readonly highlights: LocalizedList;
  readonly stack: readonly string[];
  readonly slides: readonly [ProjectSlide, ...ProjectSlide[]];
}

/**
 * Corporate internal systems (such as BudgetControl at PT Grahabuana Cikarang).
 * Compile-time forbidden from holding external liveUrl or repoUrl properties.
 */
export interface InternalEnterpriseProject extends BaseProject {
  readonly visibility: "internal-enterprise";
  readonly badgeLabel: "Internal Enterprise";
  readonly organization: string;
  readonly watermarkLabel: string;
  readonly confidentialityNotice: LocalizedText;
  readonly liveUrl?: never;
  readonly repoUrl?: never;
}

/**
 * Showcase case studies presented through the Project Detail modal.
 * External live/repo URLs are intentionally omitted while apps undergo iterative refinement.
 */
export interface PublicProject extends BaseProject {
  readonly visibility: "public";
  readonly badgeLabel: "Case Study";
  readonly liveUrl?: string;
  readonly repoUrl?: string;
}

export type PortfolioProject = InternalEnterpriseProject | PublicProject;

export const PROJECTS: readonly PortfolioProject[] = [
  {
    id: "sentirank",
    slug: "sentirank",
    tier: "featured",
    category: "ml",
    visibility: "public",
    badgeLabel: "Case Study",
    period: "2026",
    title: "SentiRank",
    subtitle: {
      en: "IndoBERT Aspect Sentiment & Fuzzy AHP Decision-Support Dashboard",
      id: "Dasbor Pendukung Keputusan Sentimen Aspek IndoBERT & Fuzzy AHP",
    },
    role: {
      en: "ML Researcher & Full-Stack Developer (Undergraduate Thesis)",
      id: "Peneliti ML & Full-Stack Developer (Skripsi)",
    },
    summary: {
      en: "Thesis-grade analytical platform for prioritizing mobile app improvements from user reviews. Combines IndoBERT sentiment inference, SVM aspect classification, and AHP/Fuzzy AHP multi-criteria ranking via FastAPI microservices and a Next.js workspace.",
      id: "Platform analitik riset skripsi untuk memprioritaskan perbaikan aplikasi dari ulasan pengguna. Menggabungkan inferensi sentimen IndoBERT, klasifikasi aspek SVM, dan pemeringkatan multi-kriteria AHP/Fuzzy AHP dengan microservice FastAPI dan Next.js.",
    },
    businessUnderstanding: {
      en: "Product teams receive thousands of unstructured app store reviews that hide which technical or UX issues actually hurt retention most. Reading reviews manually is slow and subjective. SentiRank translates raw Indonesian reviews into aspect-level sentiment signals and applies Fuzzy AHP pairwise weighting so engineering leaders can rank backlog fixes objectively instead of relying on guesswork.",
      id: "Tim produk menerima ribuan ulasan aplikasi tidak terstruktur yang menyembunyikan masalah teknis atau UX paling berdampak pada retensi pengguna. Evaluasi manual lambat dan subjektif. SentiRank mengubah ulasan berbahasa Indonesia menjadi sinyal sentimen per aspek lalu menerapkan pembobotan Fuzzy AHP agar pemimpin teknis dapat memprioritaskan perbaikan backlog secara objektif.",
    },
    architectureNotes: {
      en: [
        "Decoupled Next.js TypeScript frontend communicating with containerized FastAPI inference endpoints",
        "Dual-stage NLP pipeline: IndoBERT predicts review polarity while SVM categorizes key product aspects",
        "Separates benchmark evaluation datasets from interactive live inference scoring for transparent analysis",
      ],
      id: [
        "Frontend Next.js TypeScript terpisah dari endpoint inferensi FastAPI terkontainerisasi",
        "Pipeline NLP dua tahap: IndoBERT memprediksi polaritas sentimen dan SVM mengklasifikasikan aspek produk",
        "Memisahkan dataset evaluasi benchmark dari pengujian inferensi langsung agar analisis tetap transparan",
      ],
    },
    highlights: {
      en: [
        "End-to-end NLP inference pipeline separating ground-truth metrics from live predictions",
        "Fuzzy AHP priority weighting turning unstructured Spotify reviews into ranked action items",
        "Containerized FastAPI inference backend paired with interactive TypeScript charts",
      ],
      id: [
        "Pipeline inferensi NLP menyeluruh yang memisahkan metrik evaluasi dari prediksi langsung",
        "Pembobotan prioritas Fuzzy AHP yang mengubah ulasan mentah menjadi daftar perbaikan terurut",
        "Backend inferensi FastAPI terkontainerisasi terhubung ke visualisasi TypeScript interaktif",
      ],
    },
    stack: ["Next.js", "TypeScript", "FastAPI", "IndoBERT", "SVM", "Fuzzy AHP", "Docker"],
    slides: [
      {
        id: "sentirank-main",
        src: "/images/projects/sentirank.webp?v=2",
        width: 1008,
        height: 640,
        alt: {
          en: "SentiRank decision-support dashboard showing aspect sentiment breakdown and priority ranking",
          id: "Dasbor SentiRank menampilkan klasifikasi sentimen aspek dan peringkat prioritas",
        },
        caption: {
          en: "SentiRank Front View: Aspect sentiment analysis entry point and Fuzzy AHP decision-support workflow.",
          id: "Tampilan Depan SentiRank: Gerbang analisis sentimen aspek dan alur pendukung keputusan Fuzzy AHP.",
        },
      },
    ],
  },
  {
    id: "pytricity",
    slug: "pytricity",
    tier: "featured",
    category: "fullstack",
    visibility: "public",
    badgeLabel: "Case Study",
    period: "2025 - 2026",
    title: "Pytricity",
    subtitle: {
      en: "Postpaid Electricity Billing & PPOB Transaction Platform",
      id: "Platform Pembayaran Listrik Pascabayar & Transaksi PPOB",
    },
    role: {
      en: "Full-Stack Developer",
      id: "Full-Stack Developer",
    },
    summary: {
      en: "Modernized Next.js and TypeScript edition of my postpaid electricity PPOB platform. Streamlines meter usage recording, automated tariff calculation, billing status verification, and payment history tracking for customers and operators.",
      id: "Versi pembaruan berbasis Next.js dan TypeScript dari aplikasi PPOB listrik pascabayar. Menangani pencatatan meteran, perhitungan tarif otomatis, verifikasi status tagihan, dan riwayat pembayaran bagi pelanggan serta operator.",
    },
    businessUnderstanding: {
      en: "Small PPOB counters and residential electricity billing administrators often juggle spreadsheets or fragmented ledgers to track monthly meter deltas, tariff brackets, and payment receipts. Pytricity centralizes usage recording, automatic bill calculation, and verification statuses inside a single role-aware workflow, reducing billing errors and speeding up customer lookup.",
      id: "Loket PPOB kecil dan pengelola tagihan listrik sering mengandalkan spreadsheet terpisah untuk melacak selisih meteran bulanan, golongan tarif, dan bukti pembayaran. Pytricity menyatukan pencatatan pemakaian, kalkulasi tagihan otomatis, dan status verifikasi dalam satu alur berbasis peran untuk menekan salah hitung dan mempercepat layanan.",
    },
    architectureNotes: {
      en: [
        "Re-architected UI layer from legacy PHP templates into typed Next.js and React components",
        "Structured billing lifecycle: meter capture, tariff calculation, pending invoice, and verified receipt",
        "Dedicated permission separation between customer inquiry views and operator settlement actions",
      ],
      id: [
        "Refaktorisasi lapisan antarmuka dari templat PHP lama menjadi komponen Next.js dan React bertipe ketat",
        "Siklus tagihan terstruktur: input meteran, hitung tarif, tagihan aktif, hingga bukti lunas terverifikasi",
        "Pemisahan hak akses antara tampilan cek pelanggan dan tindakan verifikasi operator",
      ],
    },
    highlights: {
      en: [
        "Re-architected frontend from legacy PHP views into modular Next.js TypeScript components",
        "Structured billing lifecycle covering usage capture, tariff math, and payment settlement",
        "Clear role separation between customer bill lookup and operator verification workflows",
      ],
      id: [
        "Refaktorisasi antarmuka dari tampilan PHP lama ke arsitektur modular Next.js TypeScript",
        "Siklus tagihan terstruktur mulai pencatatan pemakaian, kalkulasi tarif, hingga pelunasan",
        "Pemisahan peran yang jelas antara cek tagihan pelanggan dan verifikasi operator",
      ],
    },
    stack: ["Next.js", "TypeScript", "PHP", "Laravel", "Tailwind CSS", "MySQL"],
    slides: [
      {
        id: "pytricity-main",
        src: "/images/projects/pytricity.webp?v=2",
        width: 1008,
        height: 640,
        alt: {
          en: "Pytricity electricity billing web application interface",
          id: "Antarmuka aplikasi pembayaran listrik pascabayar Pytricity",
        },
        caption: {
          en: "Pytricity Billing Interface: Customer tariff lookup, monthly bill status, and operator controls.",
          id: "Antarmuka Tagihan Pytricity: Cek tarif pelanggan, status tagihan bulanan, dan kontrol operator.",
        },
      },
    ],
  },
  {
    id: "hris-lepkom",
    slug: "hris-lepkom",
    tier: "featured",
    category: "enterprise",
    visibility: "public",
    badgeLabel: "Case Study",
    period: "2025",
    title: "HRIS LepKom",
    subtitle: {
      en: "Human Resource & Assistant Recruitment Information System",
      id: "Sistem Informasi SDM & Rekrutmen Asisten Laboratorium",
    },
    role: {
      en: "Full-Stack Developer",
      id: "Full-Stack Developer",
    },
    summary: {
      en: "Operational HR platform built for Lembaga Pengembangan Komputerisasi Universitas Gunadarma. Centralizes assistant recruitment stages, shift scheduling, performance assessment scoring, and document management.",
      id: "Platform SDM operasional untuk Lembaga Pengembangan Komputerisasi Universitas Gunadarma. Memusatkan tahapan rekrutmen asisten, penjadwalan kelas, penilaian kinerja, dan pengelolaan berkas administrasi.",
    },
    businessUnderstanding: {
      en: "Every academic term, LepKom handles high-volume laboratory assistant recruitment, class shift assignments, and practical evaluations across multiple courses. Managing applications via manual forms and scattered chat threads creates scheduling conflicts and slow screening. HRIS LepKom provides a unified operational console so coordinators track candidate progress, instructor shifts, and records reliably.",
      id: "Setiap periode akademik, LepKom mengelola lonjakan rekrutmen asisten laboratorium, jadwal jaga kelas, dan evaluasi kinerja di berbagai modul kursus. Pengelolaan manual lewat formulir terpisah dan pesan singkat memicu bentrok jadwal serta seleksi lambat. HRIS LepKom menyediakan konsol operasional terpadu agar koordinator dapat melacak kandidat, jadwal, dan arsip secara akurat.",
    },
    architectureNotes: {
      en: [
        "React and TypeScript console backed by Express REST APIs and MongoDB flexible intake schemas",
        "Supabase Storage integration for organized candidate document attachments",
        "Table-first administrative layout optimized for fast academic cohort screening",
      ],
      id: [
        "Konsol React dan TypeScript terhubung ke REST API Express dan skema MongoDB yang fleksibel",
        "Integrasi Supabase Storage untuk pengelolaan lampiran berkas kandidat yang rapi",
        "Tata letak administrasi berbasis tabel untuk mempercepat penyaringan setiap periode ajaran",
      ],
    },
    highlights: {
      en: [
        "Unified recruitment pipeline from candidate registration through assessment evaluation",
        "Instructor and lab scheduling tools backed by Express, MongoDB, and Supabase Storage",
        "Clean administrative views tailored for high-volume academic intake periods",
      ],
      id: [
        "Alur rekrutmen terpadu mulai pendaftaran kandidat hingga evaluasi hasil penilaian",
        "Pengelolaan jadwal instruktur dan laboratorium berbasis Express, MongoDB, dan Supabase",
        "Antarmuka administrasi ringkas untuk menangani lonjakan pendaftar setiap periode ajaran",
      ],
    },
    stack: ["React", "TypeScript", "Express", "MongoDB", "Tailwind CSS", "Supabase"],
    slides: [
      {
        id: "hris-main",
        src: "/images/projects/hris-lepkom.webp?v=2",
        width: 1008,
        height: 640,
        alt: {
          en: "HRIS LepKom human resource and scheduling management screen",
          id: "Tampilan sistem pengelolaan SDM dan jadwal HRIS LepKom",
        },
        caption: {
          en: "HRIS LepKom Console: Recruitment tracking, scheduling tables, and candidate assessment workflows.",
          id: "Konsol HRIS LepKom: Pelacakan rekrutmen, tabel penjadwalan, dan alur penilaian kandidat.",
        },
      },
    ],
  },
  {
    id: "ats-cv-studio",
    slug: "ats-cv-studio",
    tier: "selected",
    category: "fullstack",
    visibility: "public",
    badgeLabel: "Case Study",
    period: "2026",
    title: "ATS CV Studio",
    subtitle: {
      en: "100% Client-Side Offline PWA ATS Resume Builder & PDF/DOCX Exporter",
      id: "Pembuat CV ATS Offline PWA 100% Client-Side & Ekspor PDF/DOCX",
    },
    role: {
      en: "Creator & Frontend Architect",
      id: "Pembuat & Arsitek Frontend",
    },
    summary: {
      en: "Client-side offline PWA for building, auditing, and exporting ATS-compliant resumes. Features live A4 preview, real-time ATS score audit, PDF/DOCX/JSON import-export, bilingual ID/EN templates, and Ctrl+K command navigation.",
      id: "Aplikasi PWA offline sisi klien untuk menyusun, mengaudit, dan mengekspor CV ramah ATS. Dilengkapi pratinjau A4 langsung, skor audit ATS, impor-ekspor PDF/DOCX/JSON, templat dwibahasa ID/EN, dan navigasi Ctrl+K.",
    },
    businessUnderstanding: {
      en: "Job seekers often upload personal resumes containing sensitive phone numbers, addresses, and career records to ad-heavy online CV builders that lock exports behind paywalls. ATS CV Studio solves both privacy and formatting by processing every edit, ATS compliance check, and PDF/DOCX export completely offline inside the browser.",
      id: "Pelamar kerja sering mengunggah CV berisi nomor telepon, alamat, dan riwayat pribadi ke situs pembuat CV daring yang penuh iklan atau mengunci fitur ekspor. ATS CV Studio menyelesaikan masalah privasi dan format sekaligus dengan memproses pengeditan, audit ATS, dan ekspor PDF/DOCX sepenuhnya secara offline di browser.",
    },
    architectureNotes: {
      en: [
        "Zero-backend PWA architecture storing drafts strictly in browser local storage and JSON backups",
        "Split-pane live A4 typography preview synced instantly to structured section editors",
        "Real-time rule-based ATS audit checklist paired with Ctrl+K quick command palette",
      ],
      id: [
        "Arsitektur PWA tanpa server yang menyimpan draf di penyimpanan lokal browser dan cadangan JSON",
        "Pratinjau kertas A4 split-pane yang sinkron langsung dengan editor seksi terstruktur",
        "Daftar periksa audit ATS berbasis aturan langsung bersama palet perintah cepat Ctrl+K",
      ],
    },
    highlights: {
      en: [
        "100% client-side offline PWA preserving full resume privacy without backend storage",
        "Real-time ATS audit scoring alongside live A4 typography and spacing controls",
      ],
      id: [
        "PWA offline 100% sisi klien yang menjaga privasi data CV tanpa penyimpanan server",
        "Skor audit ATS langsung berdampingan dengan kontrol tipografi dan spasi kertas A4",
      ],
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "PWA", "GSAP"],
    slides: [
      {
        id: "ats-cv-studio-main",
        src: "/images/projects/ats-cv-studio.webp",
        width: 1008,
        height: 640,
        alt: {
          en: "ATS CV Studio split workspace showing structured resume editor and live A4 preview",
          id: "Ruang kerja terpisah ATS CV Studio menampilkan editor CV terstruktur dan pratinjau A4",
        },
        caption: {
          en: "ATS CV Studio Workspace: Structured section editor, live ATS score indicator, and A4 export controls.",
          id: "Ruang Kerja ATS CV Studio: Editor seksi terstruktur, indikator skor ATS langsung, dan kontrol ekspor A4.",
        },
      },
    ],
  },
  {
    id: "mandiri-alumunium",
    slug: "mandiri-alumunium",
    tier: "selected",
    category: "fullstack",
    visibility: "public",
    badgeLabel: "Case Study",
    period: "2025",
    title: "Mandiri Alumunium",
    subtitle: {
      en: "Production Commercial Web Profile for Aluminium Fabrication",
      id: "Website Profil Bisnis Produksi untuk Fabrikasi Aluminium",
    },
    role: {
      en: "Frontend Developer & Designer",
      id: "Frontend Developer & Desainer",
    },
    summary: {
      en: "Conversion-focused company profile showcasing fabrication services, product galleries, and direct WhatsApp consultation flows for an aluminium fabrication workshop.",
      id: "Website profil perusahaan yang menampilkan layanan fabrikasi, galeri hasil pengerjaan, dan alur konsultasi langsung WhatsApp bagi bengkel fabrikasi aluminium.",
    },
    businessUnderstanding: {
      en: "Local fabrication workshops usually win clients through referrals and WhatsApp inquiries, yet prospects hesitate without seeing past work quality and service categories. Mandiri Alumunium organizes fabrication offerings, visual project portfolios, and instant mobile inquiry triggers so visitors can evaluate craftsmanship and request quotes in seconds.",
      id: "Bengkel fabrikasi lokal umumnya memperoleh klien lewat rekomendasi dan pesan WhatsApp, tetapi calon pelanggan ragu bila tidak melihat kategori layanan serta kualitas hasil sebelumnya. Mandiri Alumunium merapikan katalog layanan, galeri proyek, dan tombol konsultasi cepat agar pengunjung mudah menilai hasil kerja dan meminta estimasi.",
    },
    architectureNotes: {
      en: [
        "Mobile-first Next.js responsive layout aligned with local commercial traffic patterns",
        "Structured service blocks routing directly to contextual WhatsApp inquiry messages",
      ],
      id: [
        "Tata letak Next.js responsif mobile-first sesuai pola trafik pelanggan komersial lokal",
        "Blok layanan terstruktur yang langsung mengarahkan ke pesan konsultasi WhatsApp kontekstual",
      ],
    },
    highlights: {
      en: [
        "Responsive Next.js storefront optimized for mobile client inquiries",
        "Structured service catalog with direct contextual contact actions",
      ],
      id: [
        "Antarmuka Next.js responsif yang dioptimalkan untuk calon klien seluler",
        "Katalog layanan terstruktur dengan tombol konsultasi kontekstual langsung",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    slides: [
      {
        id: "mandiri-main",
        src: "/images/projects/mandiri-alumunium.webp?v=2",
        width: 1008,
        height: 640,
        alt: {
          en: "Mandiri Alumunium business landing page showcase",
          id: "Tampilan halaman utama profil usaha Mandiri Alumunium",
        },
        caption: {
          en: "Mandiri Alumunium: Service catalog and project gallery for commercial fabrication leads.",
          id: "Mandiri Alumunium: Katalog layanan dan galeri pengerjaan untuk kebutuhan fabrikasi komersial.",
        },
      },
    ],
  },
  {
    id: "re-best-major",
    slug: "re-best-major",
    tier: "selected",
    category: "ml",
    visibility: "public",
    badgeLabel: "Case Study",
    period: "2025",
    title: "Re:BestMajor",
    subtitle: {
      en: "Neural Network University Major Recommendation System",
      id: "Sistem Rekomendasi Jurusan Kuliah Berbasis Neural Network",
    },
    role: {
      en: "ML Developer (Scientific Writing)",
      id: "Pengembang ML (Penulisan Ilmiah)",
    },
    summary: {
      en: "Scientific writing project helping high school students evaluate suitable university majors from academic report grades using a Keras Sequential neural network deployed on Streamlit.",
      id: "Proyek penulisan ilmiah yang membantu siswa SMA/MA memetakan kecocokan jurusan perguruan tinggi berdasarkan nilai rapor menggunakan model Keras Sequential pada Streamlit.",
    },
    businessUnderstanding: {
      en: "High school students frequently pick university majors from peer trends instead of measurable academic strengths, driving mismatch and dropout risk. Re:BestMajor turns subject report-card grades into ranked major probabilities so students and counselors can start career discussions backed by objective quantitative signals.",
      id: "Siswa SMA/MA sering memilih jurusan kuliah karena tren lingkungan dibanding kekuatan akademik terukur sehingga rawan salah jurusan. Re:BestMajor mengolah nilai rapor per mata pelajaran menjadi probabilitas peringkat jurusan agar siswa dan guru BK memiliki acuan diskusi yang objektif.",
    },
    architectureNotes: {
      en: [
        "TensorFlow/Keras Sequential classifier trained on structured academic grade features",
        "Interactive Streamlit input interface returning immediate ranked major probabilities",
      ],
      id: [
        "Klasifikator TensorFlow/Keras Sequential terlatih pada fitur nilai rapor terstruktur",
        "Antarmuka input Streamlit interaktif yang menyajikan peringkat probabilitas jurusan seketika",
      ],
    },
    highlights: {
      en: [
        "Trained TensorFlow/Keras Sequential classifier paired with interpretable feature inputs",
        "Interactive Streamlit web interface delivering instant ranked major predictions",
      ],
      id: [
        "Model klasifikasi TensorFlow/Keras Sequential dengan masukan nilai akademik terstruktur",
        "Antarmuka web Streamlit interaktif yang menyajikan peringkat rekomendasi secara langsung",
      ],
    },
    stack: ["Python", "TensorFlow", "Keras", "scikit-learn", "Streamlit"],
    slides: [
      {
        id: "re-best-major-main",
        src: "/images/projects/re-best-major.webp",
        width: 640,
        height: 360,
        alt: {
          en: "Re:BestMajor Streamlit interface displaying college major recommendation scores",
          id: "Antarmuka Streamlit Re:BestMajor menampilkan skor rekomendasi jurusan kuliah",
        },
        caption: {
          en: "Re:BestMajor Inference View: Report-card input sliders paired with Neural Network probability ranking.",
          id: "Tampilan Inferensi Re:BestMajor: Input nilai rapor dan pemeringkatan probabilitas Neural Network.",
        },
      },
    ],
  },
] as const;
