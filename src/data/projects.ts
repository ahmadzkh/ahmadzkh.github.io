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
  readonly summary: LocalizedText;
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
 * Publicly accessible deployments and open repositories.
 */
export interface PublicProject extends BaseProject {
  readonly visibility: "public";
  readonly badgeLabel: "Public Live";
  readonly liveUrl: string;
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
    badgeLabel: "Public Live",
    period: "2026",
    title: "SentiRank",
    subtitle: {
      en: "IndoBERT Aspect Sentiment & Fuzzy AHP Decision-Support Dashboard",
      id: "Dasbor Pendukung Keputusan Sentimen Aspek IndoBERT & Fuzzy AHP",
    },
    summary: {
      en: "Thesis-grade analytical platform for prioritizing mobile app improvements from user reviews. Combines IndoBERT sentiment inference, SVM aspect classification, and AHP/Fuzzy AHP multi-criteria ranking via FastAPI microservices and a Next.js workspace.",
      id: "Platform analitik riset skripsi untuk memprioritaskan perbaikan aplikasi dari ulasan pengguna. Menggabungkan inferensi sentimen IndoBERT, klasifikasi aspek SVM, dan pemeringkatan multi-kriteria AHP/Fuzzy AHP dengan microservice FastAPI dan Next.js.",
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
    liveUrl: "https://sentirank.vercel.app",
    repoUrl: "https://github.com/ahmadzkh/SentiRank",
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
          en: "SentiRank Workspace: Aspect sentiment distributions alongside Fuzzy AHP multi-criteria priority weights.",
          id: "Ruang Kerja SentiRank: Distribusi sentimen per aspek berdampingan dengan bobot prioritas Fuzzy AHP.",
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
    badgeLabel: "Public Live",
    period: "2025 - 2026",
    title: "Pytricity",
    subtitle: {
      en: "Postpaid Electricity Billing & PPOB Transaction Platform",
      id: "Platform Pembayaran Listrik Pascabayar & Transaksi PPOB",
    },
    summary: {
      en: "Modernized Next.js and TypeScript edition of my postpaid electricity PPOB platform. Streamlines meter usage recording, automated tariff calculation, billing status verification, and payment history tracking for customers and operators.",
      id: "Versi pembaruan berbasis Next.js dan TypeScript dari aplikasi PPOB listrik pascabayar. Menangani pencatatan meteran, perhitungan tarif otomatis, verifikasi status tagihan, dan riwayat pembayaran bagi pelanggan serta operator.",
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
    liveUrl: "https://pytrcity-frontend.vercel.app",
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
    badgeLabel: "Public Live",
    period: "2025",
    title: "HRIS LepKom",
    subtitle: {
      en: "Human Resource & Assistant Recruitment Information System",
      id: "Sistem Informasi SDM & Rekrutmen Asisten Laboratorium",
    },
    summary: {
      en: "Operational HR platform built for Lembaga Pengembangan Komputerisasi Universitas Gunadarma. Centralizes assistant recruitment stages, shift scheduling, performance assessment scoring, and document management.",
      id: "Platform SDM operasional untuk Lembaga Pengembangan Komputerisasi Universitas Gunadarma. Memusatkan tahapan rekrutmen asisten, penjadwalan kelas, penilaian kinerja, dan pengelolaan berkas administrasi.",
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
    liveUrl: "https://hris-lepkom-frontend.vercel.app/",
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
    badgeLabel: "Public Live",
    period: "2026",
    title: "ATS CV Studio",
    subtitle: {
      en: "100% Client-Side Offline PWA ATS Resume Builder & PDF/DOCX Exporter",
      id: "Pembuat CV ATS Offline PWA 100% Client-Side & Ekspor PDF/DOCX",
    },
    summary: {
      en: "Client-side offline PWA for building, auditing, and exporting ATS-compliant resumes. Features live A4 preview, real-time ATS score audit, PDF/DOCX/JSON import-export, bilingual ID/EN templates, and Ctrl+K command navigation.",
      id: "Aplikasi PWA offline sisi klien untuk menyusun, mengaudit, dan mengekspor CV ramah ATS. Dilengkapi pratinjau A4 langsung, skor audit ATS, impor-ekspor PDF/DOCX/JSON, templat dwibahasa ID/EN, dan navigasi Ctrl+K.",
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
    liveUrl: "https://ats-cv-generator-six.vercel.app/",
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
    badgeLabel: "Public Live",
    period: "2025",
    title: "Mandiri Alumunium",
    subtitle: {
      en: "Production Commercial Web Profile for Aluminium Fabrication",
      id: "Website Profil Bisnis Produksi untuk Fabrikasi Aluminium",
    },
    summary: {
      en: "Conversion-focused company profile showcasing fabrication services, product galleries, and direct WhatsApp consultation flows for an aluminium fabrication workshop.",
      id: "Website profil perusahaan yang menampilkan layanan fabrikasi, galeri hasil pengerjaan, dan alur konsultasi langsung WhatsApp bagi bengkel fabrikasi aluminium.",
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
    liveUrl: "https://mandiri-alumunium.vercel.app",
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
    badgeLabel: "Public Live",
    period: "2025",
    title: "Re:BestMajor",
    subtitle: {
      en: "Neural Network University Major Recommendation System",
      id: "Sistem Rekomendasi Jurusan Kuliah Berbasis Neural Network",
    },
    summary: {
      en: "Scientific writing project helping high school students evaluate suitable university majors from academic report grades using a Keras Sequential neural network deployed on Streamlit.",
      id: "Proyek penulisan ilmiah yang membantu siswa SMA/MA memetakan kecocokan jurusan perguruan tinggi berdasarkan nilai rapor menggunakan model Keras Sequential pada Streamlit.",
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
    liveUrl: "https://ahmadzkh-carijurusan.streamlit.app/",
    repoUrl: "https://github.com/ahmadzkh/re-bestmajors",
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
