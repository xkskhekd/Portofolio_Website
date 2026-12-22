"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";

const experiences = [
  {
    type: "programmer",
    tag: "Bootcamp",
    role: "AI Cohort Member",
    company: "Coding Camp Powered by DBS Foundation",
    period: "Februari 2026 - Juli 2026",
    location: "Remote, Indonesia",
    points: [
      "Berperan sebagai AI Engineer dan Project Manager dalam tim capstone 6 orang, mengembangkan Mirage: sistem prediksi mood berbasis CNN .",
      "Melakukan evaluasi model CNN pada 58.409 citra (5 kelas emosi), mencapai akurasi 86,47% pada data uji independen.",
      "Membangun fungsi inference model dan mengintegrasikannya ke backend, serta berkontribusi pada deployment end-to-end aplikasi.",
      "Mengikuti kurikulum intensif AI/ML melalui Dicoding Academy, Instructor-Led Training, serta konsultasi rutin bersama fasilitator dan tim.",
    ],
  },
  {
    type: "electrical",
    tag: "Organisasi",
    role: "Anggota Bidang Divisi Riset & Pendidikan",
    company: "Himpunan Mahasiswa Teknik Elektro (HIMATRO) Universitas Malikussaleh",
    period: "2025 — 2026",
    location: "Lhokseumawe, Indonesia",
    points: [
      "Merancang dan menyampaikan modul pelatihan Arduino Uno untuk angkatan 2024 guna memperkuat pemahaman dasar embedded system.",
      "Menyelenggarakan 2 seminar teknis: “Bedah Buku: Transformasi Energi” dan “Eksplorasi Potensi Panel Surya Sebagai Solusi Energi Terbarukan di Aceh.”",
      "Mengoordinasikan keikutsertaan tim dalam 4 kompetisi: StatExplore 25 (Big Data), LKTM BKS PTN Wilayah Barat (Penelitian & Pengabdian Masyarakat), GEMASTIK (IoT & Embedded System), dan i-IEC 2026 (Inovasi & Kewirausahaan).",
      "Menjadi panitia Fakultas Teknik Open House, pameran capaian dan peralatan tiap jurusan bagi mahasiswa baru angkatan 2025.",
    ],
  },
  {
    type: "electrical",
    tag: "Asisten Lab",
    role: "Koordinator Asisten Lab Teknik Elektro",
    company: "Universitas Malikussaleh",
    period: "Februari 2025 - Juni 2026",
    location: "Lhokseumawe, Indonesia",
    points: [
      "Menjadi instruktur di 6 laboratorium teknik listrik, mendukung praktikum mahasiswa semester 2–7.",
      "Mengelola kegiatan laboratorium end-to-end termasuk persiapan alat, pengajaran, troubleshooting rangkaian, dan evaluasi.",
      "Memberikan instruksi praktis pada mesin listrik, sistem tenaga, elektronika, dan embedded system menggunakan berbagai alat ukur dan kit eksperimen.",
      "Melakukan kalibrasi, pengujian sistem, serta berkontribusi dalam pengembangan modul dan SOP laboratorium bersama dosen.",
    ],
  },
  {
    type: "programmer",
    tag: "Riset & Pengabdian",
    role: "Technical Lead - (AR & Web)",
    company: "Direktorat Jenderal Pendidikan Tinggi, Riset, dan Teknologi",
    period: "April 2025 - November 2025",
    location: "Hybrid, Indonesia",
    points: [
      "Memimpin bidang teknikal dalam proyek PKM-PM, menangani arsitektur sistem, implementasi, hingga deployment solusi AR dan web.",
      "Mengembangkan aplikasi AR berbasis marker menggunakan Unity dan Vuforia dengan fitur tracking, animasi, dan UI interaktif.",
      "Membuat aset 3D lengkap di Blender yang dioptimasi untuk performa real-time pada aplikasi AR.",
      "Melakukan deployment dan demonstrasi langsung di sekolah, meningkatkan pemahaman siswa melalui storytelling 3D interaktif.",
    ],
  },
  {
    type: "programmer",
    tag: "Unit Kampus",
    role: "Programmer Division",
    company: "UPT. BKK Universitas Malikussaleh",
    period: "Maret 2025 - Juli 2025",
    location: "Lhokseumawe, Indonesia",
    points: [
      "Mengembangkan sistem logbook magang berbasis web untuk mencatat aktivitas mingguan bagi ±40 pengguna aktif.",
      "Mengimplementasikan fitur CRUD, autentikasi pengguna, dan integrasi MySQL untuk menggantikan pelaporan manual.",
      "Melakukan maintenance dan pembaruan konten website UPT BKK serta portal karier, termasuk artikel dan lowongan kerja.",
      "Berkontribusi pada debugging, peningkatan UI/UX, deployment dasar, serta kolaborasi dengan stakeholder non-teknis.",
    ],
  },
  {
    type: "electrical",
    tag: "Magang Industri",
    role: "Electrical Engineering Intern",
    company: "PT. Industri Nabati Lestari",
    period: "Januari 2025 - Februari 2025",
    location: "Simalungun, Indonesia",
    points: [
      "Melaksanakan maintenance kelistrikan industri melalui rotasi tim electrical, mechanical, dan utility untuk menjaga keandalan produksi.",
      "Melakukan wiring panel, sistem starter motor, serta troubleshooting, termasuk perakitan panel kontrol motor 3-phase DOL untuk operasional.",
      "Menangani instalasi, pengujian, dan commissioning sistem listrik secara mandiri dengan validasi teknisi senior sebelum digunakan.",
      "Melakukan inspeksi, perawatan, dan analisis kerusakan peralatan industri menggunakan alat ukur listrik serta dokumentasi teknis.",
    ],
  },
  {
    type: "programmer",
    tag: "Magang Industri",
    role: "Information Technology Intern",
    company: "PT.Industri Nabati Lestari",
    period: "Juli 2021 - Oktober 2021",
    location: "Simalungun, Indonesia",
    points: [
      "Memberikan dukungan IT harian untuk troubleshooting hardware, Windows, software kantor, printer, CCTV, dan jaringan dasar",
      "Mendukung operasional ERP sebagai user support, termasuk instalasi client dan input data sesuai standar bisnis.",
      "Melakukan maintenance jaringan LAN sederhana seperti pengecekan kabel, konektivitas, dan konfigurasi IP.",
      "Mengembangkan prototype sistem absensi berbasis web dengan Laravel, Bootstrap, dan MySQL untuk pembelajaran sistem internal.",
    ],
  },

];

const typeConfig = {
  electrical: {
    label: "Electrical",
    color: "var(--cat-electrical)",
    bg: "rgba(250,204,21,0.1)",
    border: "rgba(250,204,21,0.3)",
    dot: "var(--cat-electrical)",
  },
  programmer: {
    label: "Programming",
    color: "var(--cat-ml)",
    bg: "rgba(96,165,250,0.1)",
    border: "rgba(96,165,250,0.3)",
    dot: "var(--cat-ml)",
  },
};

export default function Experience() {
  return (
    <SectionWrapper id="experience" style={{ background: "color-mix(in srgb, var(--c-surface) 40%, transparent)" }}>
      {/* Header */}
      <div style={{ marginBottom: "48px" }}>
        <p style={{ color: "var(--c-accent)", fontSize: "14px", fontFamily: "monospace", marginBottom: "8px" }}>
          /Pengalaman
        </p>
        <h2
          style={{
            fontFamily: "var(--font-space-grotesk), sans-serif",
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 700,
            color: "var(--c-text)",
            marginBottom: "16px",
          }}
        >
          Experience
        </h2>

        {/* Legend */}
        <div style={{ display: "flex", gap: "20px" }}>
          {Object.entries(typeConfig).map(([key, cfg]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{
                width: "10px", height: "10px",
                borderRadius: "50%",
                background: cfg.dot,
                display: "inline-block",
              }} />
              <span style={{ fontSize: "14px", color: "var(--c-text-dim)" }}>{cfg.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div style={{ position: "relative" }}>

        {/* Vertical line */}
        <div
          className="left-2.5 md:left-5"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: "1px",
            background: "linear-gradient(to bottom, var(--c-accent), rgba(34,197,94,0.1))",
          }}
        />

        <div className="flex flex-col gap-5 md:gap-8">
          {experiences.map((exp, i) => {
            const cfg = typeConfig[exp.type as keyof typeof typeConfig];
            return (
              <motion.div
                key={`${exp.role}-${exp.period}`}
                className="flex items-start gap-4 md:gap-8"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Dot on timeline */}
                <div className="relative flex w-5 shrink-0 justify-center pt-5 md:w-10">
                  <div style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: cfg.dot,
                    border: "2px solid var(--c-bg)",
                    boxShadow: `0 0 0 3px ${cfg.border}`,
                    zIndex: 1,
                  }} />
                </div>

                {/* Card */}
                <div
                  className="mb-2 min-w-0 flex-1 rounded-xl p-4 md:p-6"
                  style={{
                    background: "var(--c-bg)",
                    border: "1px solid var(--c-line)",
                    borderLeft: `3px solid ${cfg.dot}`,
                  }}
                >
                  {/* Card header */}
                  <div className="mb-2 flex flex-col flex-wrap justify-between gap-2 md:flex-row">
                    <div>
                      {/* Badge bidang (warna) + label jenis kegiatan */}
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span style={{
                          fontSize: "12px",
                          fontWeight: 500,
                          color: cfg.color,
                          background: cfg.bg,
                          border: `1px solid ${cfg.border}`,
                          borderRadius: "999px",
                          padding: "2px 10px",
                          display: "inline-block",
                        }}>
                          {cfg.label}
                        </span>
                        {exp.tag && (
                          <span style={{
                            fontSize: "12px",
                            color: "var(--c-text-dim)",
                            border: "1px solid var(--c-line-strong)",
                            borderRadius: "999px",
                            padding: "2px 10px",
                            display: "inline-block",
                          }}>
                            {exp.tag}
                          </span>
                        )}
                      </div>

                      <h3 style={{
                        fontFamily: "var(--font-space-grotesk), sans-serif",
                        fontSize: "17px",
                        fontWeight: 600,
                        color: "var(--c-text)",
                        marginBottom: "2px",
                      }}>
                        {exp.role}
                      </h3>
                      <p style={{ color: "var(--c-accent)", fontSize: "14px" }}>{exp.company}</p>
                    </div>

                    <div className="text-left md:text-right">
                      <p style={{ color: "var(--c-text-dim)", fontSize: "13px", fontFamily: "monospace" }}>
                        {exp.period}
                      </p>
                      <p style={{ color: "var(--c-muted)", fontSize: "12px", marginTop: "2px" }}>
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  {/* Points */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "16px" }}>
                    {exp.points.map((point, j) => (
                      <div key={j} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                        <span style={{ color: cfg.color, fontSize: "13px", flexShrink: 0, marginTop: "2px" }}>▸</span>
                        <p style={{ fontSize: "15px", color: "var(--c-text-dim)", lineHeight: 1.6 }}>{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}