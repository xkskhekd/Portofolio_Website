export type CertificateCategory =
  | "course"
  | "certification"
  | "competition"
  | "organization"
  | "work"
  | "ip"
  | "other";

export const certificateCategoryLabels: Record<CertificateCategory, string> = {
  course: "Kursus & Pelatihan",
  certification: "Sertifikasi & Uji Kompetensi",
  competition: "Kompetisi & Penghargaan",
  organization: "Organisasi & Kegiatan",
  work: "Magang & Pekerjaan",
  ip: "Hak Kekayaan Intelektual",
  other: "Lainnya",
};


export type Certificate = {
  id: string;                
  title: string;
  issuer: string;
  year: string;
  category: CertificateCategory;
  image: string;
  extraImages?: string[];  
  count?: number;          
  credentialId?: string;     
  credentialUrl?: string;    
  description?: string;     
  featured?: boolean;        
};

export const certificates: Certificate[] = [
  // ===== UNGGULAN =====
  {
    id: "coding-camp-2026-ai-engineer",
    title: "Coding Camp 2026 powered by DBS Foundation: AI Engineer",
    issuer: "Dicoding Indonesia × DBS Foundation",
    year: "2026",
    category: "course",
    image: "/images/certificates/coding-camp.webp",
    extraImages: ["/images/certificates/coding-camp-nilai.webp"],
    credentialId: "CC26/GRAD/XXVI-07/CACC251D6Y2280",
    description:
      "Program pelatihan IT selektif hasil kolaborasi DBS Foundation dan Dicoding untuk jalur AI Engineer (9 Februari - 20 Juli 2026). Lulus penuh (Full Graduated) dengan capstone project selesai, nilai 94/100.",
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
  {
    id: "ukm-srr-pemateri-mini-energy-project-2026",
    title: "Pemateri: Pelatihan Perangkaian Prototipe Mini Energy Project",
    issuer: "UKM Sains, Riset dan Robotika, Universitas Malikussaleh",
    year: "2026",
    category: "organization",
    image: "/images/certificates/ukm-srr-pemateri-2026.webp",
    credentialId: "001/UKM-SRR/ENERVA/X/2026",
    description:
      "Sertifikat penghargaan sebagai pemateri pada pelatihan perangkaian prototipe mini energy project yang diselenggarakan Divisi Sains dan Konversi Energi UKM Sains, Riset dan Robotika (3 Oktober 2026, Lhokseumawe).",
  },
  {
    id: "hak-cipta-si-gempi-2026",
    title: "Surat Pencatatan Ciptaan (Hak Cipta): Si Gempi",
    issuer: "Kementerian Hukum RI, Direktorat Jenderal Kekayaan Intelektual",
    year: "2026",
    category: "ip",
    image: "/images/certificates/hak-cipta-si-gempi-2026.webp",
    extraImages: ["/images/certificates/hak-cipta-si-gempi-2026-2.webp"],
    credentialId: "001105688",
    description:
      "Pencatatan hak cipta berjenis Buku untuk “Si Gempi”, atas nama tim pencipta berjumlah 6 orang. Nomor permohonan EC002026019758 (31 Januari 2026), pertama kali diumumkan 19 Desember 2025.",
  },
  {
    id: "asisten-praktikum-teknik-elektro",
    title: "Asisten Praktikum Laboratorium Teknik Elektro (6 sertifikat)",
    issuer: "Laboratorium Teknik Elektro, Universitas Malikussaleh",
    year: "2025-2026",
    category: "work",
    count: 6,
    image: "/images/certificates/asisten-praktikum-te1-2026.webp",
    extraImages: [
      "/images/certificates/asisten-praktikum-fisika-2026.webp",
      "/images/certificates/asisten-praktikum-te2-2026.webp",
      "/images/certificates/asisten-praktikum-dasar-komputer-2026.webp",
      "/images/certificates/asisten-praktikum-sistem-tenaga-2025.webp",
      "/images/certificates/asisten-praktikum-te1-2025.webp",
    ],
    description:
      "Enam sertifikat asisten praktikum: Teknik Elektro I (Genap 2025/2026), Praktikum Fisika (Genap 2025/2026), Teknik Elektro II (Ganjil 2025/2026), Praktikum Dasar Komputer (Ganjil 2025/2026), Sistem Tenaga I (Genap 2024/2025), dan Teknik Elektro I (Genap 2024/2025). Gunakan tombol panah untuk melihat tiap sertifikat.",
  },
  {
    id: "himatro-riset-pendidikan-2026",
    title: "Anggota Bidang Divisi Riset & Pendidikan",
    issuer: "HIMATRO Universitas Malikussaleh",
    year: "2025-2026",
    category: "organization",
    image: "/images/certificates/himatro-riset-pendidikan.webp",
    credentialId: "756/DST/UN45.2.1.1.5/AL.01.03/2026",
    description:
      "Atas dedikasi, tanggung jawab, dan kontribusi aktif dalam menjalankan tugas serta mengembangkan program kerja HIMATRO periode 2025-2026.",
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
    id: "kuliah-umum-bedah-buku-transformasi-energi-2026",
    title: "Panitia Kuliah Umum: Bedah Buku “Transformasi Energi: Mewujudkan Kehidupan Ramah Lingkungan”",
    issuer: "Jurusan Teknik Elektro, Universitas Malikussaleh",
    year: "2026",
    category: "organization",
    image: "/images/certificates/kuliah-umum-bedah-buku-2026.png",
    credentialId: "001/P-KU-TE/VI/2026",
    description:
      "Panitia kegiatan kuliah umum “Literature Review: Bedah Buku ‘Transformasi Energi: Mewujudkan Kehidupan Ramah Lingkungan’” yang diselenggarakan Jurusan Teknik Elektro, 25 Juni 2026.",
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
      "Magang internal 18 Februari - 15 Juli 2025 sebagai Programmer. Predikat A (Sangat Memuaskan), nilai rata-rata 89,71.",
  },
  {
    id: "kkp-pt-inl-2025",
    title: "Kuliah Kerja Praktik: Divisi Maintenance",
    issuer: "PT Industri Nabati Lestari",
    year: "2025",
    category: "work",
    image: "/images/certificates/kkp-inl-2025.webp",
    credentialId: "01/INL/SDM/I/2026",
    description: "Kerja praktik 6 Januari - 28 Februari 2025 di Divisi Maintenance. Hasil: Baik.",
  },
  {
    id: "pelatihan-instalasi-listrik-himatro-2023",
    title: "Pelatihan Instalasi Listrik",
    issuer: "HIMATRO Universitas Malikussaleh",
    year: "2023",
    category: "course",
    image: "/images/certificates/pelatihan-instalasi-2023.webp",
    extraImages: ["/images/certificates/pelatihan-instalasi-2023-2.webp"],
    credentialId: "134/SUK/PELATIHAN/HIMATRO/VI/2023",
    description:
      "Peserta pelatihan 17-18 Juni 2023 (24 jam): komponen dan simbol instalasi listrik, perancangan wiring diagram, perakitan, dan presentasi hasil instalasi.",
  },
    {
    id: "uji-kompetensi-rpl-2022",
    title: "Sertifikat Uji Kompetensi: Rekayasa Perangkat Lunak",
    issuer: "SMK Al Washliyah 2 Perdagangan, penguji eksternal CV Dwin Technology Medan",
    year: "2022",
    category: "certification",
    image: "/images/certificates/uji-kompetensi-rpl-2022.webp",
    extraImages: ["/images/certificates/uji-kompetensi-rpl-2022-2.webp"],
    credentialId: "202210202757004607208900001",
    description:
      "Uji kompetensi keahlian dengan penugasan “Membuat Aplikasi Catatan Perjalanan”. Predikat Sangat Kompeten, mencakup 12 unit kompetensi (antara lain implementasi user interface, SQL, struktur data, dan pemrograman terstruktur). Berlaku 3 tahun sejak 31 Mei 2022.",
  },
  {
    id: "pkl-pt-inl-2021",
    title: "Praktik Kerja Lapangan: Area Kerja IT",
    issuer: "PT Industri Nabati Lestari",
    year: "2021",
    category: "work",
    image: "/images/certificates/pkl-inl-2021.webp",
    extraImages: ["/images/certificates/pkl-inl-2021-2.webp"],
    credentialId: "016/INL/PIA/XI/2021",
    description:
      "PKL selama 90 hari (7 Juli - 18 Oktober 2021) di bagian IT. Hasil: Baik, nilai rata-rata 83.",
  },
  {
    id: "lks-smk-sumut-2021",
    title: "Peserta LKS SMK Tingkat Provinsi Sumatera Utara: IT Software Solution for Business",
    issuer: "Dinas Pendidikan Provinsi Sumatera Utara",
    year: "2021",
    category: "competition",
    image: "/images/certificates/lks-smk-2021.webp",
    credentialId: "421.5/6818/BID.SMK/IX/2021",
    description:
      "Peserta Lomba Kompetensi Siswa (LKS) SMK tingkat Provinsi Sumatera Utara, Gelombang I (29 September - 2 Oktober 2021, Deli Serdang), bidang lomba IT Software Solution for Business.",
  },
];