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
    id: "budget-control",
    slug: "budget-control",
    tier: "featured",
    category: "enterprise",
    visibility: "internal-enterprise",
    badgeLabel: "Internal Enterprise",
    organization: "PT Grahabuana Cikarang (Jababeka Group)",
    watermarkLabel: "PT GRAHABUANA CIKARANG · INTERNAL",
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
      en: "Internal preview under NDA · Simulated data",
      id: "Pratinjau internal (NDA) · Data simulasi",
    },
    stack: ["PHP", "Laravel", "React", "TypeScript", "Tailwind CSS", "MySQL"],
    slides: [
      {
        id: "bc-dashboard",
        src: "/images/projects/budget-control-dashboard.webp",
        width: 1280,
        height: 794,
        isSimulatedDummy: true,
        alt: {
          en: "BudgetControl ERP Executive KPI Cockpit showing investment plans, margins, and approval charts",
          id: "Kokpit KPI Eksekutif BudgetControl ERP menampilkan rencana investasi, margin, dan grafik persetujuan",
        },
        caption: {
          en: "Executive KPI Cockpit: Real-time investment ceiling, margin overview, and Business Plan approval status breakdown.",
          id: "Kokpit KPI Eksekutif: Ringkasan rencana investasi, margin profit, dan distribusi status persetujuan Business Plan.",
        },
      },
      {
        id: "bc-business-plans",
        src: "/images/projects/budget-control-business-plans.webp",
        width: 1280,
        height: 794,
        isSimulatedDummy: true,
        alt: {
          en: "BudgetControl ERP Business Plans directory with multi-filter status tabs and sub-project WBS totals",
          id: "Direktori Business Plans BudgetControl ERP dengan tab status dan rincian anggaran sub-proyek",
        },
        caption: {
          en: "Business Plans & WBS Directory: Multi-facet filtering across companies, townships, approval stages, and budget totals.",
          id: "Direktori Business Plans & WBS: Penyaringan lintas perusahaan, kawasan, tahap persetujuan, dan total pagu anggaran.",
        },
      },
      {
        id: "bc-pricelist",
        src: "/images/projects/budget-control-pricelist.webp",
        width: 1280,
        height: 794,
        isSimulatedDummy: true,
        alt: {
          en: "BudgetControl ERP Pricelist and publication catalog linked to approved Business Plans",
          id: "Katalog Pricelist dan publikasi BudgetControl ERP yang terhubung ke Business Plan",
        },
        caption: {
          en: "Pricelist & Publication Control: Versioned unit pricing tied directly to approved Business Plans and margin targets.",
          id: "Kontrol Pricelist & Publikasi: Penetapan harga jual berversi yang terhubung langsung ke Business Plan dan target margin.",
        },
      },
      {
        id: "bc-approvals",
        src: "/images/projects/budget-control-approvals.webp",
        width: 1280,
        height: 794,
        isSimulatedDummy: true,
        alt: {
          en: "BudgetControl ERP Pending Approvals verification queue for Business Plans and Pricelists",
          id: "Antrean Verifikasi Pending Approvals BudgetControl ERP untuk Business Plan dan Pricelist",
        },
        caption: {
          en: "Pending Approvals Queue: Centralized verification inbox separating Business Plan and Pricelist sign-off stages.",
          id: "Antrean Persetujuan: Kotak verifikasi terpusat yang memisahkan persetujuan Business Plan dan Pricelist.",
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
    repoUrl: "https://github.com/ahmadzkh/Pytricity-2.0",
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
    repoUrl: "https://github.com/ahmadzkh/mandiri-alumunium",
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
