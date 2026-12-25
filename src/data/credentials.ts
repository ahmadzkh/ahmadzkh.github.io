import type { LocalizedText } from "./types";

export interface VisualCertificate {
  readonly id: string;
  readonly title: LocalizedText;
  readonly issuer: string;
  readonly year: string;
  readonly category: "cloud" | "programming" | "competition" | "ml";
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

export interface CompetencyRecord {
  readonly id: string;
  readonly badge: string;
  readonly title: LocalizedText;
  readonly issuer: string;
  readonly period: LocalizedText;
  readonly detail: LocalizedText;
}

export interface CourseLedgerItem {
  readonly id: string;
  readonly course: string;
  readonly issuer: string;
  readonly year: string;
  readonly track: LocalizedText;
}

/**
 * High-signal national competency certifications, intensive bootcamps, and honors.
 */
export const COMPETENCY_RECORDS: readonly CompetencyRecord[] = [
  {
    id: "bnsp-ai-ads-2026",
    badge: "BNSP NATIONAL · AI",
    title: {
      en: "Artificial Intelligence: Occupation of Associate Data Scientist",
      id: "Artificial Intelligence: Okupasi Ilmuwan Data Madya (Associate Data Scientist)",
    },
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP) · Jakarta",
    period: {
      en: "15 Jul 2026 - Jul 2029 (Valid 3 Years)",
      id: "15 Jul 2026 - Jul 2029 (Berlaku 3 Tahun)",
    },
    detail: {
      en: "National professional competency certification issued in Jakarta verifying end-to-end capability in data collection, exploratory analysis, feature engineering, predictive machine learning modeling, rigorous model evaluation, and applied AI delivery.",
      id: "Sertifikasi kompetensi profesi nasional terbit di Jakarta yang memverifikasi kecakapan menyeluruh dalam pengumpulan dan penyiapan data, analisis eksploratif, rekayasa fitur, pemodelan machine learning prediktif, evaluasi model, serta penerapan AI terapan.",
    },
  },
  {
    id: "bnsp-rpl-2021",
    badge: "BNSP NATIONAL · SE",
    title: {
      en: "KKNI Level II Competency Certificate in Software Engineering",
      id: "Sertifikat Kompetensi KKNI Level II Rekayasa Perangkat Lunak",
    },
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    period: {
      en: "Dec 2021 - Dec 2024 (Valid 3 Years)",
      id: "Des 2021 - Des 2024 (Berlaku 3 Tahun)",
    },
    detail: {
      en: "National vocational competency accreditation covering structured software analysis, object-oriented web implementation, and relational database administration.",
      id: "Akreditasi kompetensi nasional mencakup analisis perangkat lunak terstruktur, implementasi aplikasi web berorientasi objek, dan administrasi basis data relasional.",
    },
  },
  {
    id: "dbs-coding-camp-2025",
    badge: "INTENSIVE BOOTCAMP",
    title: {
      en: "Coding Camp 2025 powered by DBS Foundation",
      id: "Coding Camp 2025 powered by DBS Foundation",
    },
    issuer: "Dicoding Indonesia x DBS Foundation",
    period: {
      en: "Feb 2025 - Jul 2025",
      id: "Feb 2025 - Jul 2025",
    },
    detail: {
      en: "Intensive Machine Learning Engineer graduate cohort covering data processing, supervised modeling, soft skills, and the HAJAR capstone engineering project.",
      id: "Lulusan pelatihan intensif Machine Learning Engineer mencakup pemrosesan data, pemodelan terawasi, keterampilan profesional, dan proyek capstone HAJAR.",
    },
  },
  {
    id: "bekasi-mayor-2021",
    badge: "1ST PLACE HONOR",
    title: {
      en: "1st Place, Bekasi Mayor Rotating Trophy Digital Competition",
      id: "Juara 1 Lomba Digital Siswa Piala Bergilir Walikota Bekasi",
    },
    issuer: "Pemerintah Kota Bekasi",
    period: {
      en: "Aug 2021",
      id: "Agu 2021",
    },
    detail: {
      en: "First place award in the Software Engineering division for functional full-stack web application delivery.",
      id: "Penghargaan Juara 1 bidang Rekayasa Perangkat Lunak atas pengembangan aplikasi web fungsional menyeluruh.",
    },
  },
] as const;

/**
 * Verified visual certificates rendered inside the 3D Coverflow Carousel with Lightbox zoom.
 */
export const VISUAL_CERTIFICATES: readonly VisualCertificate[] = [
  {
    id: "coding-camp-dbs-2025",
    title: {
      en: "Coding Camp 2025: Machine Learning Engineer",
      id: "Coding Camp 2025: Machine Learning Engineer",
    },
    issuer: "Dicoding x DBS Foundation",
    year: "2025",
    category: "ml",
    src: "/images/certificates/coding-camp-dbs-2025.webp",
    width: 1280,
    height: 905,
  },
  {
    id: "lomba-digital-siswa-2021",
    title: {
      en: "Lomba Digital Siswa 2021 Award Certificate",
      id: "Sertifikat Penghargaan Lomba Digital Siswa 2021",
    },
    issuer: "STMIK Bani Saleh · Bekasi",
    year: "2021",
    category: "competition",
    src: "/images/certificates/lomba-digital-siswa-2021.webp",
    width: 1280,
    height: 917,
  },
  {
    id: "hackathon-bpk",
    title: {
      en: "BPK RI National Hackathon E-Certificate",
      id: "E-Sertifikat Hackathon BPK RI",
    },
    issuer: "Badan Pemeriksa Keuangan RI",
    year: "2021",
    category: "competition",
    src: "/images/certificates/hackathon-bpk-ri.webp",
    width: 1225,
    height: 868,
  },
  {
    id: "dicoding-aws",
    title: {
      en: "Cloud Practitioner Essentials (AWS Cloud)",
      id: "Cloud Practitioner Essentials (AWS Cloud)",
    },
    issuer: "Dicoding Indonesia",
    year: "2025",
    category: "cloud",
    src: "/images/certificates/dicoding-aws-cloud.webp",
    width: 902,
    height: 640,
  },
  {
    id: "dicoding-python",
    title: {
      en: "Getting Started with Python Programming",
      id: "Memulai Pemrograman dengan Python",
    },
    issuer: "Dicoding Indonesia",
    year: "2025",
    category: "programming",
    src: "/images/certificates/dicoding-python.webp",
    width: 1400,
    height: 990,
  },
  {
    id: "dicoding-js",
    title: {
      en: "JavaScript Programming Fundamentals",
      id: "Belajar Dasar Pemrograman JavaScript",
    },
    issuer: "Dicoding Indonesia",
    year: "2025",
    category: "programming",
    src: "/images/certificates/dicoding-javascript.webp",
    width: 1400,
    height: 988,
  },
] as const;

/**
 * Complete Progate 2020 foundational certifications presented as a structured text ledger (zero image overhead).
 */
export const PROGATE_LEDGER: readonly CourseLedgerItem[] = [
  {
    id: "progate-rsc",
    course: "Ready, Set, Code! Batch II Completion",
    issuer: "Progate",
    year: "Nov 2020",
    track: {
      en: "Online Coding Bootcamp Cohort",
      id: "Pelatihan Coding Daring Angkatan II",
    },
  },
  {
    id: "progate-react",
    course: "React Study Track",
    issuer: "Progate",
    year: "2020",
    track: {
      en: "Component State, Props, & SPA Fundamentals",
      id: "Dasar Komponen, State, Props, & SPA",
    },
  },
  {
    id: "progate-js",
    course: "JavaScript (ES6) Study Track",
    issuer: "Progate",
    year: "2020",
    track: {
      en: "ES6 Syntax, Classes, & Functional Arrays",
      id: "Sintaks ES6, Kelas, & Manipulasi Array",
    },
  },
  {
    id: "progate-php",
    course: "PHP Study Track",
    issuer: "Progate",
    year: "2020",
    track: {
      en: "Server-Side Scripting & OOP Basics",
      id: "Pemrograman Sisi Server & Dasar OOP",
    },
  },
  {
    id: "progate-python",
    course: "Python Study Track",
    issuer: "Progate",
    year: "2020",
    track: {
      en: "Control Flow, Modules, & Object Modeling",
      id: "Alur Kontrol, Modul, & Pemodelan Objek",
    },
  },
  {
    id: "progate-html-css",
    course: "HTML & CSS Study Track",
    issuer: "Progate",
    year: "2020",
    track: {
      en: "Semantic Markup & Responsive Layouting",
      id: "Markup Semantik & Tata Letak Responsif",
    },
  },
  {
    id: "progate-sass",
    course: "SASS Study Track",
    issuer: "Progate",
    year: "2020",
    track: {
      en: "CSS Preprocessing, Mixins, & Variables",
      id: "Preprosesor CSS, Mixin, & Variabel",
    },
  },
  {
    id: "progate-git",
    course: "Git Study Track",
    issuer: "Progate",
    year: "2020",
    track: {
      en: "Branching, Commits, & Collaboration Flow",
      id: "Percabangan, Commit, & Alur Kolaborasi",
    },
  },
  {
    id: "progate-cli",
    course: "Command Line Study Track",
    issuer: "Progate",
    year: "2020",
    track: {
      en: "Unix Shell Navigation & File Operations",
      id: "Navigasi Shell Unix & Operasi Berkas",
    },
  },
] as const;
