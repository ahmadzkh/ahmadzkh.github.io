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
    id: "budget-control",
    slug: "budget-control",
    tier: "featured",
    category: "enterprise",
    visibility: "internal-enterprise",
    badgeLabel: "Internal Enterprise",
    organization: "PT Grahabuana Cikarang (Jababeka Group)",
    period: "2026 - Present",
    title: "BudgetControl ERP",
    subtitle: {
      en: "Corporate Budget Ceiling, Requisition, & Multi-Tier Approval System",
      id: "Sistem Kendali Pagu Anggaran, Pengajuan, & Persetujuan Korporat",
    },
    summary: {
      en: "Internal enterprise web platform built during my software engineering internship at PT Grahabuana Cikarang. Enforces real-time CAPEX/OPEX ceiling checks, multi-tier finance sign-offs, and append-only audit trails across estate operating units.",
      id: "Platform web enterprise internal yang dikembangkan selama magang Software Developer di PT Grahabuana Cikarang. Menerapkan validasi pagu CAPEX/OPEX secara langsung, alur persetujuan berjenjang tim keuangan, dan rekam jejak audit transaksi lintas unit.",
    },
    highlights: {
      en: [
        "Real-time ceiling guardrail checking COA allocations before requisition submission",
        "Role-based 3-tier approval workflow preventing self-approval across departments",
        "Atomic headroom reservation and variance ledger for management reporting",
      ],
      id: [
        "Guardrail pagu langsung yang memeriksa saldo pos COA sebelum pengajuan dikirim",
        "Alur persetujuan 3 tingkat berbasis peran untuk mencegah otorisasi sepihak",
        "Reservasi sisa anggaran atomik dan buku besar varians untuk laporan manajemen",
      ],
    },
    confidentialityNotice: {
      en: "Confidential internal system of PT Grahabuana Cikarang. External demo and repository links are omitted under NDA. Displayed previews use simulated dummy data.",
      id: "Sistem internal PT Grahabuana Cikarang. Tautan demo dan repositori ditiadakan demi kerahasiaan data korporat. Pratinjau yang ditampilkan menggunakan data simulasi dummy.",
    },
    stack: ["PHP", "Laravel", "React", "TypeScript", "Tailwind CSS", "MySQL"],
    slides: [
      {
        id: "bc-overview",
        src: "/images/projects/budget-control-overview.svg",
        width: 1280,
        height: 800,
        isSimulatedDummy: true,
        alt: {
          en: "BudgetControl simulated dashboard showing FY CAPEX pool and cost center realization",
          id: "Pratinjau simulasi dasbor BudgetControl menampilkan pagu CAPEX dan realisasi unit",
        },
        caption: {
          en: "Executive Ceiling Overview (Simulated Dummy Data): Tracks CAPEX pool, committed realization, and per-cost-center headroom alerts.",
          id: "Ringkasan Pagu Eksekutif (Data Dummy Simulasi): Memantau total pagu, realisasi terkomitmen, dan status batas anggaran tiap unit.",
        },
      },
      {
        id: "bc-rka",
        src: "/images/projects/budget-control-rka.svg",
        width: 1280,
        height: 800,
        isSimulatedDummy: true,
        alt: {
          en: "BudgetControl simulated requisition form with real-time guardrail verification",
          id: "Pratinjau simulasi formulir pengajuan anggaran BudgetControl dengan cek guardrail",
        },
        caption: {
          en: "Requisition & Guardrail Check (Simulated Dummy Data): Validates requested line items against remaining COA balance prior to routing.",
          id: "Formulir Pengajuan & Cek Guardrail (Data Dummy Simulasi): Memvalidasi rincian biaya terhadap sisa saldo COA sebelum dikirim.",
        },
      },
      {
        id: "bc-approval",
        src: "/images/projects/budget-control-approval.svg",
        width: 1280,
        height: 800,
        isSimulatedDummy: true,
        alt: {
          en: "BudgetControl simulated 3-tier approval state machine across department, finance, and executive roles",
          id: "Pratinjau simulasi alur persetujuan 3 tingkat lintas departemen dan keuangan",
        },
        caption: {
          en: "Multi-Tier Approval Matrix (Simulated Dummy Data): Enforces threshold-based escalation with transactional rollback on rejection.",
          id: "Matriks Persetujuan Berjenjang (Data Dummy Simulasi): Mengatur eskalasi sesuai nominal pengajuan disertai pelepasan saldo saat ditolak.",
        },
      },
      {
        id: "bc-audit",
        src: "/images/projects/budget-control-audit.svg",
        width: 1280,
        height: 800,
        isSimulatedDummy: true,
        alt: {
          en: "BudgetControl simulated quarterly variance chart and append-only audit log",
          id: "Pratinjau simulasi grafik varians kuartalan dan log audit BudgetControl",
        },
        caption: {
          en: "Variance Report & Audit Trail (Simulated Dummy Data): Immutable ledger logging actor roles, balance deltas, and quarterly realization.",
          id: "Laporan Varians & Audit Trail (Data Dummy Simulasi): Log transaksi tidak dapat diubah yang mencatat peran aktor dan selisih saldo.",
        },
      },
    ],
  },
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
        src: "/images/projects/sentirank.webp",
        width: 640,
        height: 360,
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
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "REST API"],
    liveUrl: "https://pytrcity-frontend.vercel.app",
    repoUrl: "https://github.com/ahmadzkh/pytrcity",
    slides: [
      {
        id: "pytricity-main",
        src: "/images/projects/pytricity.webp",
        width: 1440,
        height: 810,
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
        src: "/images/projects/hris-lepkom.webp",
        width: 1264,
        height: 625,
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
    repoUrl: "https://github.com/ahmadzkh/mandiri-alumunium",
    slides: [
      {
        id: "mandiri-main",
        src: "/images/projects/mandiri-alumunium.webp",
        width: 640,
        height: 360,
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
