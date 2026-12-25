import type { ProjectSlide } from "./projects";
import type { LocalizedText } from "./types";

export interface AchievementItem {
  readonly id: string;
  readonly indexLabel: string;
  readonly year: string;
  readonly badge: LocalizedText;
  readonly title: LocalizedText;
  readonly organization: string;
  readonly summary: LocalizedText;
  readonly cover: ProjectSlide;
  readonly gallery: readonly ProjectSlide[];
}

export interface MomentItem {
  readonly id: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly tag: LocalizedText;
  readonly caption: LocalizedText;
  readonly year: string;
  readonly layout: "wide" | "tall" | "standard";
}

export const HERO_COLLAGE_IMAGES = [
  {
    src: "/images/moments/pt-gbc-team-2026.webp",
    width: 1080,
    height: 608,
    alt: "Intern cohort at PT Grahabuana Cikarang",
  },
  {
    src: "/images/moments/lepkom-teaching-lab.webp",
    width: 1100,
    height: 620,
    alt: "Teaching C# laboratory session at LepKom UG",
  },
  {
    src: "/images/moments/lomba-digital-trophy.webp",
    width: 1080,
    height: 513,
    alt: "1st Place Bekasi Mayor Rotating Trophy",
  },
  {
    src: "/images/moments/lepkom-assistants-1.webp",
    width: 1100,
    height: 619,
    alt: "LepKom Universitas Gunadarma assistants",
  },
  {
    src: "/images/moments/sidang-skripsi-sentirank.webp",
    width: 1200,
    height: 900,
    alt: "SentiRank thesis defense at Universitas Gunadarma",
  },
  {
    src: "/images/moments/coding-camp-hajar-capstone.webp",
    width: 1100,
    height: 504,
    alt: "Coding Camp 2025 HAJAR capstone presentation",
  },
] as const;

export const ACHIEVEMENTS: readonly AchievementItem[] = [
  {
    id: "pt-gbc-intern",
    indexLabel: "01",
    year: "2026",
    badge: {
      en: "ACTIVE INTERNSHIP",
      id: "MAGANG AKTIF",
    },
    title: {
      en: "PT Grahabuana Cikarang (Jababeka Group)",
      id: "PT Grahabuana Cikarang (Jababeka Group)",
    },
    organization: "Batch 2 Maganghub Kemnaker 2026",
    summary: {
      en: "Software Developer Intern building internal enterprise budget control and multi-tier approval workflows.",
      id: "Software Developer Intern yang membangun sistem kontrol anggaran dan alur persetujuan berjenjang internal.",
    },
    cover: {
      id: "ach-gbc-team",
      src: "/images/moments/pt-gbc-team-2026.webp",
      width: 1080,
      height: 608,
      alt: {
        en: "Group photo with colleagues in PT Grahabuana Cikarang lobby",
        id: "Foto bersama rekan di lobi PT Grahabuana Cikarang",
      },
      caption: {
        en: "PT Grahabuana Cikarang (Jababeka Group): Cohort team moment inside the main lobby.",
        id: "PT Grahabuana Cikarang (Jababeka Group): Kebersamaan tim di lobi utama perusahaan.",
      },
    },
    gallery: [
      {
        id: "ach-gbc-1",
        src: "/images/moments/pt-gbc-team-2026.webp",
        width: 1080,
        height: 608,
        alt: {
          en: "Group photo at PT Grahabuana Cikarang",
          id: "Foto bersama di PT Grahabuana Cikarang",
        },
        caption: {
          en: "PT Grahabuana Cikarang (Jababeka Group): Engineering & cohort gathering.",
          id: "PT Grahabuana Cikarang (Jababeka Group): Momen kebersamaan batch magang.",
        },
      },
      {
        id: "ach-gbc-2",
        src: "/images/moments/pt-gbc-batch-2026.webp",
        width: 1100,
        height: 909,
        alt: {
          en: "Maganghub cohort lobby portrait",
          id: "Potret lobi peserta Maganghub",
        },
        caption: {
          en: "Batch 2 Maganghub Kemnaker 2026 at Jababeka lobby.",
          id: "Batch 2 Maganghub Kemnaker 2026 di lobi Jababeka.",
        },
      },
    ],
  },
  {
    id: "juara-1-bekasi",
    indexLabel: "02",
    year: "2021",
    badge: {
      en: "1ST PLACE WINNER",
      id: "JUARA 1 RPL",
    },
    title: {
      en: "Bekasi Mayor Rotating Trophy: Software Engineering",
      id: "Piala Bergilir Walikota Bekasi: Rekayasa Perangkat Lunak",
    },
    organization: "Lomba Digital Siswa 2021 · Rp 3.500.000",
    summary: {
      en: "Won 1st Place in the city-wide Software Engineering track for delivering a functional full-stack web application.",
      id: "Meraih Juara 1 tingkat kota bidang Rekayasa Perangkat Lunak atas pengembangan aplikasi web fungsional.",
    },
    cover: {
      id: "ach-lomba-trophy",
      src: "/images/moments/lomba-digital-trophy.webp",
      width: 1080,
      height: 513,
      alt: {
        en: "1st Place trophy and prize check for Lomba Digital Siswa 2021",
        id: "Piala Juara 1 dan hadiah Lomba Digital Siswa 2021",
      },
      caption: {
        en: "1st Place Trophy: Lomba Digital Siswa 2021 Software Engineering Division (Rp 3.500.000).",
        id: "Piala Juara 1: Lomba Digital Siswa 2021 Bidang Rekayasa Perangkat Lunak (Rp 3.500.000).",
      },
    },
    gallery: [
      {
        id: "ach-lomba-1",
        src: "/images/moments/lomba-digital-trophy.webp",
        width: 1080,
        height: 513,
        alt: {
          en: "1st Place trophy close-up",
          id: "Foto dekat piala Juara 1",
        },
        caption: {
          en: "Bekasi Mayor Rotating Trophy for Software Engineering.",
          id: "Piala Bergilir Walikota Bekasi bidang Rekayasa Perangkat Lunak.",
        },
      },
      {
        id: "ach-lomba-2",
        src: "/images/moments/lomba-digital-team-stadium.webp",
        width: 1080,
        height: 513,
        alt: {
          en: "Awarding team photo at Patriot Candrabhaga Stadium",
          id: "Foto tim penyerahan piala di Stadion Patriot Candrabhaga",
        },
        caption: {
          en: "SMKN 1 Kota Bekasi team receiving the 1st Place trophy at the stadium ceremony.",
          id: "Tim SMKN 1 Kota Bekasi menerima piala Juara 1 pada seremoni stadion.",
        },
      },
      {
        id: "ach-lomba-3",
        src: "/images/moments/lomba-digital-winners-group.webp",
        width: 1080,
        height: 513,
        alt: {
          en: "All winners group photo",
          id: "Foto bersama seluruh pemenang",
        },
        caption: {
          en: "Group photo with all Lomba Digital Siswa 2021 winners.",
          id: "Foto bersama seluruh pemenang Lomba Digital Siswa 2021.",
        },
      },
    ],
  },
  {
    id: "thesis-defense",
    indexLabel: "03",
    year: "2026",
    badge: {
      en: "GPA 3.71 / 4.00",
      id: "IPK 3,71 / 4,00",
    },
    title: {
      en: "B.Sc. Informatics Thesis Defense (SentiRank)",
      id: "Sidang Skripsi S1 Informatika (SentiRank)",
    },
    organization: "Universitas Gunadarma",
    summary: {
      en: "Defended NLP and Multi-Criteria Decision Support research combining IndoBERT sentiment analysis and Fuzzy AHP.",
      id: "Mempertahankan riset NLP dan Pendukung Keputusan yang memadukan sentimen IndoBERT serta Fuzzy AHP.",
    },
    cover: {
      id: "ach-sidang",
      src: "/images/moments/sidang-skripsi-sentirank.webp",
      width: 1200,
      height: 900,
      alt: {
        en: "Thesis defense photo with advisor in front of SentiRank title slide",
        id: "Foto sidang skripsi bersama dosen pembimbing di depan slide SentiRank",
      },
      caption: {
        en: "Thesis defense completed with supervisor Dr. Dhian Sweetania, ST., MMSI. (NPM blurred for privacy).",
        id: "Sidang skripsi selesai bersama dosen pembimbing Dr. Dhian Sweetania, ST., MMSI. (NPM disamarkan).",
      },
    },
    gallery: [
      {
        id: "ach-sidang-1",
        src: "/images/moments/sidang-skripsi-sentirank.webp",
        width: 1200,
        height: 900,
        alt: {
          en: "Thesis defense with advisor",
          id: "Sidang skripsi bersama pembimbing",
        },
        caption: {
          en: "Presenting SentiRank (IndoBERT + AHP / Fuzzy AHP) at Universitas Gunadarma.",
          id: "Presentasi SentiRank (IndoBERT + AHP / Fuzzy AHP) di Universitas Gunadarma.",
        },
      },
      {
        id: "ach-sidang-2",
        src: "/images/moments/gunadarma-stole-editorial.webp",
        width: 900,
        height: 1125,
        alt: {
          en: "Graduation stole portrait in front of Gunadarma clock tower",
          id: "Potret selempang wisuda di depan gedung jam Universitas Gunadarma",
        },
        caption: {
          en: "Universitas Gunadarma, Faculty of Industrial Technology, Informatics 2022 cohort.",
          id: "Universitas Gunadarma, Fakultas Teknologi Industri, Informatika angkatan 2022.",
        },
      },
    ],
  },
  {
    id: "lepkom-instructor",
    indexLabel: "04",
    year: "2024 - 2026",
    badge: {
      en: "TEACHING & LAB",
      id: "PENGAJAR & LAB",
    },
    title: {
      en: "Course Instructor (Golang & C#) & Lab Assistant",
      id: "Instruktur Kursus (Golang & C#) & Asisten Lab",
    },
    organization: "LepKom Universitas Gunadarma",
    summary: {
      en: "Progressed from Laboratory Assistant (Oct 2024) to Course Instructor (Mar 2025), guiding hands-on programming cohorts.",
      id: "Berkembang dari Asisten Laboratorium (Okt 2024) menjadi Instruktur Kursus (Mar 2025) yang membimbing praktikum pemrograman.",
    },
    cover: {
      id: "ach-lepkom-teach",
      src: "/images/moments/lepkom-teaching-lab.webp",
      width: 1100,
      height: 620,
      alt: {
        en: "Leading a C# programming lab session at LepKom UG",
        id: "Memimpin sesi praktikum C# di Laboratorium LepKom UG",
      },
      caption: {
        en: "Delivering practical C# instruction at LepKom lab (whiteboard internal IPs blurred).",
        id: "Menyampaikan materi praktikum C# di lab LepKom (IP internal papan tulis disamarkan).",
      },
    },
    gallery: [
      {
        id: "ach-lepkom-1",
        src: "/images/moments/lepkom-teaching-lab.webp",
        width: 1100,
        height: 620,
        alt: {
          en: "Teaching C# at LepKom laboratory",
          id: "Mengajar C# di laboratorium LepKom",
        },
        caption: {
          en: "Hands-on laboratory session guiding university students through C# OOP concepts.",
          id: "Sesi praktikum membimbing mahasiswa memahami konsep OOP pada C#.",
        },
      },
      {
        id: "ach-lepkom-2",
        src: "/images/moments/lepkom-assistants-1.webp",
        width: 1100,
        height: 619,
        alt: {
          en: "Group photo with LepKom assistants",
          id: "Foto bersama asisten LepKom",
        },
        caption: {
          en: "LepKom Universitas Gunadarma assistant and instructor cohort.",
          id: "Keluarga besar asisten dan instruktur LepKom Universitas Gunadarma.",
        },
      },
    ],
  },
  {
    id: "coding-camp-dbs",
    indexLabel: "05",
    year: "2025",
    badge: {
      en: "ML ENGINEER TRACK",
      id: "JALUR ML ENGINEER",
    },
    title: {
      en: "Coding Camp 2025 powered by DBS Foundation",
      id: "Coding Camp 2025 powered by DBS Foundation",
    },
    organization: "Dicoding Indonesia x DBS Foundation",
    summary: {
      en: "Graduated specializing in Machine Learning Engineer and shipped the HAJAR capstone detecting online gambling spam comments.",
      id: "Lulus spesialisasi Machine Learning Engineer dan merampungkan capstone HAJAR untuk deteksi komentar judi online.",
    },
    cover: {
      id: "ach-hajar",
      src: "/images/moments/coding-camp-hajar-capstone.webp",
      width: 1100,
      height: 504,
      alt: {
        en: "HAJAR capstone slide during Coding Camp 2025 peer review",
        id: "Slide capstone HAJAR saat peer review Coding Camp 2025",
      },
      caption: {
        en: "Capstone presentation: HAJAR automated online gambling comment detection using Machine Learning.",
        id: "Presentasi capstone: HAJAR deteksi komentar judi online otomatis berbasis Machine Learning.",
      },
    },
    gallery: [
      {
        id: "ach-dbs-1",
        src: "/images/moments/coding-camp-hajar-capstone.webp",
        width: 1100,
        height: 504,
        alt: {
          en: "HAJAR capstone review slide",
          id: "Slide evaluasi capstone HAJAR",
        },
        caption: {
          en: "Team peer-review presentation explaining HAJAR ML integration (participant sidebar removed).",
          id: "Presentasi peer review menjelaskan integrasi ML pada HAJAR (panel daftar peserta dihapus).",
        },
      },
      {
        id: "ach-dbs-2",
        src: "/images/certificates/coding-camp-dbs-2025.webp",
        width: 1280,
        height: 905,
        alt: {
          en: "Coding Camp 2025 official completion certificate",
          id: "Sertifikat resmi kelulusan Coding Camp 2025",
        },
        caption: {
          en: "Official Coding Camp 2025 graduation certificate (serial & signatures blurred).",
          id: "Sertifikat kelulusan resmi Coding Camp 2025 (nomor seri & tanda tangan disamarkan).",
        },
      },
    ],
  },
  {
    id: "bnsp-national",
    indexLabel: "06",
    year: "2021 - 2026",
    badge: {
      en: "NATIONAL CERT",
      id: "SERTIFIKASI NASIONAL",
    },
    title: {
      en: "BNSP Associate Data Scientist (AI) & KKNI Level II SE",
      id: "BNSP Ilmuwan Data Madya (AI) & KKNI Level II RPL",
    },
    organization: "Badan Nasional Sertifikasi Profesi (BNSP)",
    summary: {
      en: "Dual national competency track spanning Software Engineering (Dec 2021) and Artificial Intelligence (Jul 2026, Valid 3 Years).",
      id: "Dua sertifikasi kompetensi nasional meliputi Rekayasa Perangkat Lunak (Des 2021) dan Artificial Intelligence (Jul 2026, Berlaku 3 Tahun).",
    },
    cover: {
      id: "ach-bnsp-editorial",
      src: "/images/moments/gunadarma-stole-editorial.webp",
      width: 900,
      height: 1125,
      alt: {
        en: "Ahmad Zaky Humami portrait at Universitas Gunadarma",
        id: "Potret Ahmad Zaky Humami di Universitas Gunadarma",
      },
      caption: {
        en: "National competency milestone: BNSP AI Associate Data Scientist (Jakarta, 15 Jul 2026).",
        id: "Capaian kompetensi nasional: BNSP AI Ilmuwan Data Madya (Jakarta, 15 Jul 2026).",
      },
    },
    gallery: [
      {
        id: "ach-bnsp-1",
        src: "/images/moments/gunadarma-stole-editorial.webp",
        width: 900,
        height: 1125,
        alt: {
          en: "Portrait at Gunadarma campus",
          id: "Potret di kampus Gunadarma",
        },
        caption: {
          en: "Dual BNSP track bridging enterprise software engineering and applied AI modeling.",
          id: "Jalur ganda BNSP yang menjembatani rekayasa perangkat lunak dan AI terapan.",
        },
      },
    ],
  },
] as const;

export const FIELD_PHOTO_STACK: readonly ProjectSlide[] = [
  {
    id: "field-gbc",
    src: "/images/moments/pt-gbc-team-2026.webp",
    width: 1080,
    height: 608,
    alt: {
      en: "PT Grahabuana Cikarang intern cohort",
      id: "Tim magang PT Grahabuana Cikarang",
    },
    caption: {
      en: "PT Grahabuana Cikarang (Jababeka Group), Batch 2 Maganghub 2026.",
      id: "PT Grahabuana Cikarang (Jababeka Group), Batch 2 Maganghub 2026.",
    },
  },
  {
    id: "field-lepkom-teach",
    src: "/images/moments/lepkom-teaching-lab.webp",
    width: 1100,
    height: 620,
    alt: {
      en: "Teaching C# in LepKom laboratory",
      id: "Mengajar C# di laboratorium LepKom",
    },
    caption: {
      en: "C# Laboratory teaching session at LepKom Universitas Gunadarma.",
      id: "Sesi pengajaran praktikum C# di LepKom Universitas Gunadarma.",
    },
  },
  {
    id: "field-lepkom-team",
    src: "/images/moments/lepkom-assistants-1.webp",
    width: 1100,
    height: 619,
    alt: {
      en: "LepKom assistant team",
      id: "Tim asisten LepKom",
    },
    caption: {
      en: "Assistant and instructor team at LepKom Universitas Gunadarma.",
      id: "Tim asisten dan instruktur di LepKom Universitas Gunadarma.",
    },
  },
  {
    id: "field-sidang",
    src: "/images/moments/sidang-skripsi-sentirank.webp",
    width: 1200,
    height: 900,
    alt: {
      en: "Thesis defense with advisor",
      id: "Sidang skripsi bersama pembimbing",
    },
    caption: {
      en: "SentiRank undergraduate thesis defense at Universitas Gunadarma.",
      id: "Sidang skripsi SentiRank di Universitas Gunadarma.",
    },
  },
] as const;

export const MOMENTS_GALLERY: readonly MomentItem[] = [
  {
    id: "m-lepkom-1",
    src: "/images/moments/lepkom-assistants-1.webp",
    width: 1100,
    height: 619,
    tag: { en: "LepKom UG", id: "LepKom UG" },
    caption: {
      en: "Assistant & instructor squad signing the LepKom L after lab term wrap-up.",
      id: "Foto bersama tim asisten dan instruktur LepKom seusai periode praktikum.",
    },
    year: "2025",
    layout: "wide",
  },
  {
    id: "m-gunadarma-editorial",
    src: "/images/moments/gunadarma-stole-editorial.webp",
    width: 900,
    height: 1125,
    tag: { en: "Graduation", id: "Kelulusan" },
    caption: {
      en: "Informatics 2022 cohort stole portrait beneath the Gunadarma clock tower.",
      id: "Potret selempang Informatika 2022 di depan menara jam Universitas Gunadarma.",
    },
    year: "2026",
    layout: "tall",
  },
  {
    id: "m-gbc-batch",
    src: "/images/moments/pt-gbc-batch-2026.webp",
    width: 1100,
    height: 909,
    tag: { en: "PT GBC", id: "PT GBC" },
    caption: {
      en: "Batch 2 Maganghub 2026 group photo at the Jababeka lobby.",
      id: "Foto grup Batch 2 Maganghub 2026 di lobi Jababeka.",
    },
    year: "2026",
    layout: "standard",
  },
  {
    id: "m-sidang-candid",
    src: "/images/moments/sidang-skripsi-candid.webp",
    width: 1100,
    height: 619,
    tag: { en: "Thesis Day", id: "Hari Sidang" },
    caption: {
      en: "Post-defense moment holding the bound SentiRank thesis manuscript.",
      id: "Momen seusai sidang memegang naskah skripsi SentiRank.",
    },
    year: "2026",
    layout: "standard",
  },
  {
    id: "m-lepkom-lab",
    src: "/images/moments/lepkom-lab-session.webp",
    width: 1100,
    height: 619,
    tag: { en: "Lab Squad", id: "Tim Lab" },
    caption: {
      en: "Inside the LepKom computing lab between instructional sessions.",
      id: "Suasana ruang laboratorium komputer LepKom di sela sesi praktikum.",
    },
    year: "2025",
    layout: "standard",
  },
  {
    id: "m-lomba-team",
    src: "/images/moments/lomba-digital-team-stadium.webp",
    width: 1080,
    height: 513,
    tag: { en: "1st Place", id: "Juara 1" },
    caption: {
      en: "SMKN 1 Kota Bekasi team celebrating 1st Place at Patriot Candrabhaga Stadium.",
      id: "Tim SMKN 1 Kota Bekasi merayakan Juara 1 di Stadion Patriot Candrabhaga.",
    },
    year: "2021",
    layout: "wide",
  },
  {
    id: "m-gbc-photobooth",
    src: "/images/moments/pt-gbc-photobooth.webp",
    width: 640,
    height: 1920,
    tag: { en: "Jababeka", id: "Jababeka" },
    caption: {
      en: "Onboarding photobooth strip with fellow Jababeka interns.",
      id: "Photobooth penyambutan bersama rekan magang Jababeka.",
    },
    year: "2026",
    layout: "tall",
  },
  {
    id: "m-lepkom-2",
    src: "/images/moments/lepkom-assistants-2.webp",
    width: 1100,
    height: 619,
    tag: { en: "LepKom UG", id: "LepKom UG" },
    caption: {
      en: "Formal cohort snapshot with LepKom coordinators and teaching assistants.",
      id: "Foto formal bersama koordinator dan asisten pengajar LepKom.",
    },
    year: "2025",
    layout: "standard",
  },
  {
    id: "m-lomba-winners",
    src: "/images/moments/lomba-digital-winners-group.webp",
    width: 1080,
    height: 513,
    tag: { en: "Bekasi 2021", id: "Bekasi 2021" },
    caption: {
      en: "All division winners of Lomba Digital Siswa Piala Walikota Bekasi 2021.",
      id: "Seluruh pemenang Lomba Digital Siswa Piala Walikota Bekasi 2021.",
    },
    year: "2021",
    layout: "wide",
  },
] as const;
