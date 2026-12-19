export type CertificateCategory = "course" | "competition" | "organization" | "other";

export const certificateCategoryLabels: Record<CertificateCategory, string> = {
  course: "Kursus & Pelatihan",
  competition: "Kompetisi & Penghargaan",
  organization: "Organisasi & Kegiatan",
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
  featured?: boolean;        // true = tampil di bento (maksimal 4, yang pertama jadi kartu besar)
};

// Urutkan dari yang terbaru. Sertifikat tanpa featured otomatis masuk daftar ringkas.
export const certificates: Certificate[] = [
  {
    id: "himatro-riset-pendidikan-2026",
    title: "Anggota Bidang Divisi Riset & Pendidikan",
    issuer: "HIMATRO Universitas Malikussaleh",
    year: "2025–2026",
    category: "organization",
    image: "/images/certificates/himatro-riset-pendidikan.jpg",
    credentialId: "756/DST/UN45.2.1.1.5/AL.01.03/2026",
    featured: true,
  },

  // ===== TEMPLATE: salin blok ini untuk tiap sertifikat baru =====
  // {
  //   id: "nama-unik-sertifikat",
  //   title: "Judul Sertifikat",
  //   issuer: "Penerbit",
  //   year: "2026",
  //   category: "course", // course | competition | organization | other
  //   image: "/images/certificates/nama-file.jpg",
  //   credentialId: "ID-123",              // opsional
  //   credentialUrl: "https://...",        // opsional (tautan verifikasi)
  //   featured: true,                      // opsional (maksimal 4)
  // },
];