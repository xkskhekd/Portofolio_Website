export type CertificateCategory = "course" | "competition" | "organization" | "work" | "other";

export const certificateCategoryLabels: Record<CertificateCategory, string> = {
  course: "Kursus & Pelatihan",
  competition: "Kompetisi & Penghargaan",
  organization: "Organisasi & Kegiatan",
  work: "Magang & Pekerjaan",
  other: "Lainnya",
};

export type Certificate = {
  id: string;                // unik, huruf kecil dan tanda hubung
  title: string;
  issuer: string;
  year: string;
  category: CertificateCategory;
  image: string;             // taruh file di public/images/certificates/
  credentialId?: string;     // nomor atau ID kredensial
  credentialUrl?: string;    // tautan verifikasi resmi
  description?: string;      // keterangan singkat, tampil di lightbox
  featured?: boolean;        // true = tampil sebagai kartu unggulan (maksimal 4)
};

// Urutan: unggulan dulu (urut kepentingan), lalu sisanya dari yang terbaru.
export const certificates: Certificate[] = [
  // ===== UNGGULAN =====
  {
    id: "coding-camp-2026-ai-engineer",
    title: "Coding Camp 2026 powered by DBS Foundation: AI Engineer",
    issuer: "Dicoding Indonesia × DBS Foundation",
    year: "2026",
    category: "course",
    image: "/images/certificates/coding-camp-2026.webp",
    credentialId: "CC26/GRAD/XXVI-07/CACC251D6Y2280",
    description:
      "Program pelatihan IT selektif hasil kolaborasi DBS Foundation dan Dicoding untuk jalur AI Engineer (9 Februari – 20 Juli 2026). Lulus penuh (Full Graduated) dengan capstone project selesai, nilai 94/100.",
    featured: true,
  },
  {
    id: "i-iec-2026-silver-award",
    title: "Silver Award: International Innovation and Entrepreneurship Challenge (i-IEC) 2026",
    issuer: "Kolej Vokasional Sultan Ahmad Shah, Malaysia",
    year: "2026",
    category: "competition",
    image: "/images/certificates/i-iec-2026-silver.webp",
    credentialId: "C 01526-26",
    description:
      "Penghargaan Silver (15 September 2026) untuk proyek tim 4 orang: State of Charge Estimation Experiment on Machine Learning-Based Hybrid Energy Harvesting System Using ESP32.",
    featured: true,
  },
  {
    id: "pkm-pm-2025-pendanaan",
    title: "Pendanaan PKM-PM 2025: Si Gempi",
    issuer: "Kemendiktisaintek RI, Program Kreativitas Mahasiswa",
    year: "2025",
    category: "competition",
    image: "/images/certificates/pkm-pm-2025.webp",
    credentialId: "5108/B2/DT.01.00/2025",
    description:
      "Peraih pendanaan bidang PKM-PM Program Kreativitas Mahasiswa 2025 untuk “Si Gempi: Komik Edukasi Hukum Cambuk Berbasis AR 3D Sebagai Solusi Pencegahan Jarimah di SMAN 1 Kuta Makmur”, bersama tim 5 orang dari Universitas Malikussaleh.",
    featured: true,
  },

  // ===== DAFTAR TAMBAHAN (terbaru di atas) =====
  {
    id: "asisten-praktikum-teknik-elektro-ii",
    title: "Asisten Praktikum: Praktikum Teknik Elektro II",
    issuer: "Laboratorium Teknik Elektro, Universitas Malikussaleh",
    year: "2026",
    category: "work",
    image: "/images/certificates/asisten-praktikum-2026.webp",
    credentialId: "132/UN45.2.1.2.5/TA.00.00/2026",
    description:
      "Asisten praktikum semester Ganjil 2025/2026, Laboratorium Sistem Tenaga Listrik dan Komunikasi.",
  },
  {
    id: "himatro-riset-pendidikan-2026",
    title: "Anggota Bidang Divisi Riset & Pendidikan",
    issuer: "HIMATRO Universitas Malikussaleh",
    year: "2025–2026",
    category: "organization",
    image: "/images/certificates/himatro-riset-pendidikan.jpg",
    credentialId: "756/DST/UN45.2.1.1.5/AL.01.03/2026",
    description:
      "Atas dedikasi, tanggung jawab, dan kontribusi aktif dalam menjalankan tugas serta mengembangkan program kerja HIMATRO periode 2025–2026.",
  },
  {
    id: "startup-school-pembangkit-energi-bersih",
    title: "Online Startup School: Pembangkit Energi Bersih (Bahasa)",
    issuer: "Online Startup School",
    year: "2026",
    category: "course",
    image: "/images/certificates/startup-school-energi-bersih.webp",
    credentialId: "v3kzonxjdd",
    description: "Diterbitkan 14 Februari 2026.",
  },
  {
    id: "magang-internal-upt-bkk-2025",
    title: "Magang Internal: Programmer",
    issuer: "UPT Bimbingan Karir dan Kewirausahaan Universitas Malikussaleh",
    year: "2025",
    category: "work",
    image: "/images/certificates/magang-upt-bkk-2025.webp",
    credentialId: "37/UN45.43/PP.02.10/2025",
    description:
      "Magang internal 18 Februari – 15 Juli 2025 sebagai Programmer. Predikat A (Sangat Memuaskan), nilai rata-rata 89,71.",
  },
  {
    id: "kkp-pt-inl-2025",
    title: "Kuliah Kerja Praktik: Divisi Maintenance",
    issuer: "PT Industri Nabati Lestari",
    year: "2025",
    category: "work",
    image: "/images/certificates/kkp-inl-2025.webp",
    credentialId: "01/INL/SDM/I/2026",
    description: "Kerja praktik 6 Januari – 28 Februari 2025 di Divisi Maintenance. Hasil: Baik.",
  },
  {
    id: "pelatihan-instalasi-listrik-himatro-2023",
    title: "Pelatihan Instalasi Listrik",
    issuer: "HIMATRO Universitas Malikussaleh",
    year: "2023",
    category: "course",
    image: "/images/certificates/pelatihan-instalasi-2023.webp",
    credentialId: "134/SUK/PELATIHAN/HIMATRO/VI/2023",
    description:
      "Peserta pelatihan 17–18 Juni 2023 (24 jam): komponen dan simbol instalasi listrik, perancangan wiring diagram, perakitan, dan presentasi hasil instalasi.",
  },
];