import type { LocalizedList, LocalizedText } from "./types";

export interface ExperienceItem {
  readonly id: string;
  readonly role: LocalizedText;
  readonly organization: string;
  readonly location: string;
  readonly period: LocalizedText;
  readonly active?: boolean;
  readonly summary: LocalizedText;
  readonly highlights: LocalizedList;
}

export interface EducationItem {
  readonly id: string;
  readonly degree: LocalizedText;
  readonly institution: string;
  readonly period: string;
  readonly detail: LocalizedText;
}

export interface CapabilityGroup {
  readonly id: string;
  readonly title: LocalizedText;
  readonly focus: LocalizedText;
  readonly tools: readonly string[];
}

export const PROFILE = {
  brandMark: "AZH",
  fullName: "Ahmad Zaky Humami",
  photo: {
    src: "/images/profile-zaky.webp",
    width: 600,
    height: 600,
    alt: "Portrait of Ahmad Zaky Humami",
  },
  cvUrl: "/images/CV_AhmadZakyHumami.pdf",
  contact: {
    email: "ahmadzakyhnm@gmail.com",
    phone: "+62 851-5620-0870",
    phoneHref: "tel:+6285156200870",
    location: {
      en: "Bekasi, West Java, Indonesia",
      id: "Bekasi, Jawa Barat, Indonesia",
    },
    socials: {
      github: "https://github.com/ahmadzkh",
      linkedin: "https://www.linkedin.com/in/ahmadzkh/",
      instagram: "https://www.instagram.com/ahmadzkh_/",
    },
  },
  hero: {
    headline: {
      en: "ENGINEERING ENTERPRISE WEB SYSTEMS & APPLIED ML TOOLS.",
      id: "REKAYASA SISTEM WEB ENTERPRISE & INSTRUMEN ML TERAPAN.",
    },
    supportCopy: {
      en: "Software Developer Intern at PT Grahabuana Cikarang (Jababeka Group) and Course Instructor at LepKom Universitas Gunadarma. Building transactional Laravel/TypeScript systems and decision-support models.",
      id: "Software Developer Intern di PT Grahabuana Cikarang (Jababeka Group) dan Instruktur Kursus di LepKom Universitas Gunadarma. Membangun sistem transaksional Laravel/TypeScript serta model pendukung keputusan.",
    },
    primaryCta: {
      en: "Inspect Case Studies",
      id: "Lihat Studi Kasus",
    },
    secondaryCta: {
      en: "Download CV (PDF)",
      id: "Unduh CV (PDF)",
    },
    activePanel: {
      heading: {
        en: "ACTIVE ASSIGNMENT",
        id: "PENUGASAN AKTIF",
      },
      role: "Software Developer Intern",
      org: "PT Grahabuana Cikarang (Jababeka Group)",
      program: {
        en: "Maganghub Kemnaker Program (Oct 2026 - Mar 2027)",
        id: "Program Maganghub Kemnaker (Okt 2026 - Mar 2027)",
      },
      projectLine: {
        en: "Primary System: BudgetControl Enterprise ERP",
        id: "Sistem Utama: BudgetControl Enterprise ERP",
      },
      parallelLine: {
        en: "Parallel Role: Course Instructor (Golang & C#), LepKom UG",
        id: "Peran Paralel: Instruktur Kursus (Golang & C#), LepKom UG",
      },
    },
  },
  about: {
    bio: {
      en: "Informatics graduate from Universitas Gunadarma with hands-on focus on PHP/Laravel backend engineering, TypeScript/React interfaces, and applied machine learning. Experienced in shipping business-critical approval systems as well as teaching Golang and C# programming fundamentals to university lab students.",
      id: "Lulusan S1 Informatika Universitas Gunadarma dengan fokus pada rekayasa backend PHP/Laravel, antarmuka TypeScript/React, serta machine learning terapan. Berpengalaman membangun sistem persetujuan bisnis sekaligus membimbing praktikum bahasa Golang dan C# bagi mahasiswa laboratorium.",
    },
  },
  experiences: [
    {
      id: "pt-gbc",
      role: {
        en: "Software Developer Intern",
        id: "Software Developer Intern",
      },
      organization: "PT Grahabuana Cikarang (Jababeka Group)",
      location: "Cikarang, Bekasi",
      period: {
        en: "Oct 2026 - Present",
        id: "Okt 2026 - Sekarang",
      },
      active: true,
      summary: {
        en: "Developing and hardening the internal BudgetControl enterprise web system under the Maganghub Kemnaker program.",
        id: "Mengembangkan dan memperkuat sistem web enterprise internal BudgetControl dalam program Maganghub Kemnaker.",
      },
      highlights: {
        en: [
          "Implemented budget ceiling validation, requisition forms, and multi-tier approval workflows",
          "Improved operational data table clarity, audit logging, and form validation resilience",
        ],
        id: [
          "Mengimplementasikan validasi pagu anggaran, formulir pengajuan, dan alur persetujuan berjenjang",
          "Meningkatkan keterbacaan tabel data operasional, pencatatan audit, dan ketahanan validasi form",
        ],
      },
    },
    {
      id: "lepkom-ug",
      role: {
        en: "Course Instructor (Laboratory)",
        id: "Instruktur Kursus Laboratorium",
      },
      organization: "Lembaga Pengembangan Komputerisasi Universitas Gunadarma",
      location: "Jakarta Timur",
      period: {
        en: "Mar 2025 - Present",
        id: "Mar 2025 - Sekarang",
      },
      active: true,
      summary: {
        en: "Delivering hands-on programming curricula in Golang and C# for university laboratory cohorts.",
        id: "Menyampaikan modul praktik pemrograman bahasa Golang dan C# bagi peserta laboratorium universitas.",
      },
      highlights: {
        en: [
          "Guided students from language fundamentals through functional project delivery",
          "Evaluated practical lab exams and reviewed student code architecture",
        ],
        id: [
          "Membimbing mahasiswa dari dasar bahasa pemrograman hingga penyusunan proyek fungsional",
          "Mengevaluasi ujian praktikum dan meninjau struktur kode peserta laboratorium",
        ],
      },
    },
    {
      id: "smkn1-backend",
      role: {
        en: "Backend Developer",
        id: "Backend Developer",
      },
      organization: "SMK Negeri 1 Kota Bekasi (BKK Information System)",
      location: "Kota Bekasi",
      period: {
        en: "Aug 2021 - Feb 2022",
        id: "Agu 2021 - Feb 2022",
      },
      summary: {
        en: "Designed UML workflows and built the Laravel & MySQL backend for the school's job placement portal.",
        id: "Merancang alur UML hingga Class Diagram serta mengembangkan backend Laravel & MySQL untuk portal Bursa Kerja Khusus.",
      },
      highlights: {
        en: [
          "Modeled relational database schemas for employer listings and alumni applications",
        ],
        id: [
          "Memodelkan skema basis data relasional untuk lowongan perusahaan dan pelamar alumni",
        ],
      },
    },
    {
      id: "smkn1-fullstack",
      role: {
        en: "Full Stack Developer",
        id: "Full Stack Developer",
      },
      organization: "SMK Negeri 1 Kota Bekasi (PPOB System)",
      location: "Kota Bekasi",
      period: {
        en: "Nov 2020 - Apr 2021",
        id: "Nov 2020 - Apr 2021",
      },
      summary: {
        en: "Architected and delivered the initial postpaid electricity billing (PPOB) web application using Laravel and MySQL.",
        id: "Merancang antarmuka dan mengembangkan aplikasi web pembayaran listrik pascabayar (PPOB) awal menggunakan Laravel dan MySQL.",
      },
      highlights: {
        en: [
          "Built end-to-end meter recording, billing calculations, and payment confirmation pages",
        ],
        id: [
          "Membangun alur menyeluruh pencatatan meteran, kalkulasi tagihan, dan konfirmasi pembayaran",
        ],
      },
    },
  ] satisfies readonly ExperienceItem[],
  education: [
    {
      id: "ug-s1",
      degree: {
        en: "B.Sc. in Informatics (S1 Informatika)",
        id: "S1 Informatika",
      },
      institution: "Universitas Gunadarma, Kota Bekasi",
      period: "2022 - 2026",
      detail: {
        en: "GPA 3.70 / 4.00. Thesis research on IndoBERT & Fuzzy AHP review prioritization (SentiRank).",
        id: "IPK 3,70 / 4,00. Penelitian skripsi tentang pemeringkatan ulasan berbasis IndoBERT & Fuzzy AHP (SentiRank).",
      },
    },
    {
      id: "smkn1",
      degree: {
        en: "Vocational Diploma in Software Engineering (RPL)",
        id: "SMK Rekayasa Perangkat Lunak (RPL)",
      },
      institution: "SMK Negeri 1 Kota Bekasi",
      period: "2019 - 2022",
      detail: {
        en: "Final score 88. Certified BNSP Level II Software Engineering competence.",
        id: "Nilai akhir 88. Tersertifikasi kompetensi BNSP KKNI Level II Rekayasa Perangkat Lunak.",
      },
    },
  ] satisfies readonly EducationItem[],
  capabilities: [
    {
      id: "backend",
      title: {
        en: "Backend & Enterprise Architecture",
        id: "Backend & Arsitektur Enterprise",
      },
      focus: {
        en: "Transactional web apps, RBAC approval pipelines, REST APIs, and relational modeling.",
        id: "Aplikasi web transaksional, alur persetujuan RBAC, REST API, dan pemodelan relasional.",
      },
      tools: ["PHP", "Laravel", "FastAPI", "Express.js", "Golang", "C#", "MySQL", "MongoDB"],
    },
    {
      id: "frontend",
      title: {
        en: "Frontend & Interactive UI",
        id: "Frontend & Antarmuka Interaktif",
      },
      focus: {
        en: "Type-safe component systems, responsive ERP data workspaces, and accessible interfaces.",
        id: "Sistem komponen bertipe ketat, ruang kerja data ERP responsif, dan antarmuka aksesibel.",
      },
      tools: ["TypeScript", "React 19", "Next.js", "Tailwind CSS", "Vite", "HTML5 / CSS3"],
    },
    {
      id: "ml",
      title: {
        en: "Applied Machine Learning & Data",
        id: "Machine Learning Terapan & Data",
      },
      focus: {
        en: "NLP sentiment & aspect modeling, decision ranking, and analytical dashboards.",
        id: "Pemodelan sentimen & aspek NLP, pemeringkatan keputusan, dan dasbor analitik.",
      },
      tools: ["Python", "IndoBERT", "TensorFlow / Keras", "scikit-learn", "SVM", "Fuzzy AHP", "Streamlit"],
    },
    {
      id: "ops",
      title: {
        en: "Engineering Workflow & Delivery",
        id: "Alur Rekayasa & Pengiriman",
      },
      focus: {
        en: "Version control discipline, containerized APIs, cloud deployment, and UI prototyping.",
        id: "Disiplin kontrol versi, API terkontainerisasi, deployment cloud, dan prototipe antarmuka.",
      },
      tools: ["Git / GitHub", "GitHub Actions", "Docker", "Supabase", "Vercel", "Figma"],
    },
  ] satisfies readonly CapabilityGroup[],
  spokenLanguages: {
    en: ["Indonesian (Native)", "English (Professional Technical Reading & Writing)"],
    id: ["Bahasa Indonesia (Penutur Asli)", "Bahasa Inggris (Membaca & Menulis Teknis Profesional)"],
  },
} as const;
