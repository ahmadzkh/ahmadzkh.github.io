import type { LocalizedList, LocalizedText } from "./types";

export interface RoleProgression {
  readonly role: LocalizedText;
  readonly period: LocalizedText;
}

export interface ExperienceItem {
  readonly id: string;
  readonly role: LocalizedText;
  readonly organization: string;
  readonly location: string;
  readonly period: LocalizedText;
  readonly active?: boolean;
  readonly progression?: readonly RoleProgression[];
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
    src: "/images/profile-zaky.webp?v=4",
    width: 600,
    height: 600,
    alt: "Portrait of Ahmad Zaky Humami",
  },
  heroCutout: {
    src: "/images/zaky-manga-hero.webp?v=2",
    width: 372,
    height: 769,
    alt: "Editorial sticker cutout portrait of Ahmad Zaky Humami in graduation stole",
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
      en: "PORTFOLIO",
      id: "PORTOFOLIO",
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
      role: "Software Developer Intern",
      org: "PT Grahabuana Cikarang (Jababeka Group)",
      program: {
        en: "Maganghub Kemnaker Batch 2 2026 (Oct 2026 - Mar 2027)",
        id: "Batch 2 Maganghub Kemnaker 2026 (Okt 2026 - Mar 2027)",
      },
      focusLine: {
        en: "Enterprise Web · Laravel / TypeScript · Applied ML",
        id: "Sistem Web Enterprise · Laravel / TypeScript · ML Terapan",
      },
      teachingLine: {
        en: "Course Instructor (Golang & C#), LepKom UG",
        id: "Instruktur Kursus (Golang & C#), LepKom UG",
      },
    },
  },
  about: {
    bio: {
      en: "Informatics graduate from Universitas Gunadarma (GPA 3.71) focused on PHP/Laravel backend engineering, TypeScript/React interfaces, and applied machine learning. Experienced in shipping business-critical approval workflows and teaching Golang and C# programming fundamentals to university laboratory cohorts.",
      id: "Lulusan S1 Informatika Universitas Gunadarma (IPK 3,71) dengan fokus pada rekayasa backend PHP/Laravel, antarmuka TypeScript/React, serta machine learning terapan. Berpengalaman membangun sistem persetujuan bisnis dan membimbing praktikum bahasa Golang serta C# bagi mahasiswa laboratorium.",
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
        en: "Developing and hardening the internal BudgetControl enterprise web system under the Batch 2 Maganghub Kemnaker 2026 program.",
        id: "Mengembangkan dan memperkuat sistem web enterprise internal BudgetControl dalam program Batch 2 Maganghub Kemnaker 2026.",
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
        en: "Course Instructor & Laboratory Assistant",
        id: "Instruktur Kursus & Asisten Laboratorium",
      },
      organization: "Lembaga Pengembangan Komputerisasi Universitas Gunadarma",
      location: "Jakarta Timur",
      period: {
        en: "Oct 2024 - Present",
        id: "Okt 2024 - Sekarang",
      },
      active: true,
      progression: [
        {
          role: {
            en: "Course Instructor (Golang & C#)",
            id: "Instruktur Kursus / Pengajar (Golang & C#)",
          },
          period: {
            en: "Mar 2025 - Present",
            id: "Mar 2025 - Sekarang",
          },
        },
        {
          role: {
            en: "Laboratory Assistant",
            id: "Asisten Laboratorium",
          },
          period: {
            en: "Oct 2024 - Feb 2025",
            id: "Okt 2024 - Feb 2025",
          },
        },
      ],
      summary: {
        en: "Progressed from Laboratory Assistant to Course Instructor, delivering hands-on programming curricula in Golang and C# for university laboratory cohorts.",
        id: "Berkembang dari Asisten Laboratorium menjadi Instruktur Kursus, menyampaikan modul praktik pemrograman Golang dan C# bagi peserta laboratorium universitas.",
      },
      highlights: {
        en: [
          "Guided students from language fundamentals through functional project delivery",
          "Evaluated practical lab exams, assisted troubleshooting sessions, and reviewed student code architecture",
        ],
        id: [
          "Membimbing mahasiswa dari dasar bahasa pemrograman hingga penyusunan proyek fungsional",
          "Mengevaluasi ujian praktikum, mendampingi sesi debugging, dan meninjau struktur kode peserta",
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
        en: "GPA 3.71 / 4.00. Thesis research on IndoBERT & Fuzzy AHP review prioritization (SentiRank).",
        id: "IPK 3,71 / 4,00. Penelitian skripsi tentang pemeringkatan ulasan berbasis IndoBERT & Fuzzy AHP (SentiRank).",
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
