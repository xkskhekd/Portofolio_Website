"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";

const skills: Record<string, string[]> = {
  "Electrical Engineering": [
    "Power Systems", "Protection & Relay", "Arduino/ESP32",
    "Renewable Energy", "Harvest Energy", "Embedded Systems",
  ],
  "Machine Learning": [
    "TensorFlow", "PyTorch", "scikit-learn",
    "Time Series Analysis", "Numpy", "Pandas",
  ],
  "Framework & Library": [
    "Next.Js", "React.Js", "Bootstrap",
    "Laravel", "Tailwind",
  ],
  "Tools & Platforms": [
    "VS Code", "MATLAB/Simulink", "Unity",
    "AutoCAD Electrical", "Github",
  ],
  "Design": [
    "Photoshop", "Figma", "Blender",
  ],
};

const paragraphs = [
  "Saya Fathi Annaqi, lulusan Teknik Elektro di Universitas Malikussaleh, dengan fokus pada renewable energy dan power system dan di sela itu, saya juga ngutak-ngatik machine learning. Bagi saya dua bidang ini nggak terpisah: sistem energi butuh kecerdasan komputasi untuk jadi lebih adaptif, dan itu yang terus saya eksplorasi.",
  "Pengalaman saya nggak cuma di ruang kelas. Saya pernah magang menangani maintenance sistem kelistrikan di sebuah pabrik minyak makan, lalu pindah jalur ke UPT Bimbingan Karir & Kewirausahaan sebagai programmer membangun sistem auto-generate logbook mingguan untuk peserta magang dan menangani website tracer study. Saya juga pernah menjabat sebagai Koordinator Asisten Lab Teknik Elektro Unimal (2025–2026), aktif freelance web programming, dan penerima Beasiswa DBS Foundation.",
  "Di ranah riset, saya terlibat sebagai Technical Lead (AR & Web) di tim PKM-PM pendanaan nasional, sambil mengerjakan proyek teknis seperti multi-source energy harvesting berbasis embedded system, estimasi State of Charge baterai dengan ML di Raspberry Pi, dan deployment sistem tenaga surya untuk kebutuhan pasca bencana semuanya mencerminkan cara saya bekerja, system thinking, cepat problem solving, dan detail dalam eksekusi.",
  "Ke depan, saya ingin terus mengembangkan solusi yang menggabungkan energy systems dan machine learning untuk kebutuhan industri dan terbuka untuk peluang magang, kolaborasi riset, maupun proyek freelance.",
];

export default function About() {
  return (
    <SectionWrapper id="about">
      {/* Header: membentang di atas kedua kolom */}
      <div style={{ marginBottom: "24px" }}>
        <p style={{ color: "var(--c-accent)", fontSize: "14px", fontFamily: "monospace", marginBottom: "8px" }}>
          /Tentang
        </p>
        <h2
          style={{
            fontFamily: "var(--font-space-grotesk), sans-serif",
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 700,
            color: "var(--c-text)",
          }}
        >
          About Me
        </h2>
      </div>

      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16">
        {/* Kiri: paragraf */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {paragraphs.map((text, i) => (
            <p key={i} style={{ fontSize: "16px", color: "var(--c-text-dim)", lineHeight: 1.75 }}>
              {text}
            </p>
          ))}
        </div>

        {/* Kanan: skill (md:pt-1 menyelaraskan baris teks dengan paragraf di kiri) */}
        <div className="flex flex-col gap-8 md:pt-1">
          {Object.entries(skills).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-space-grotesk), sans-serif",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--c-text)",
                  marginBottom: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <span style={{ width: "16px", height: "1px", background: "var(--c-accent)", display: "inline-block" }} />
                {category}
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {items.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      fontSize: "14px",
                      color: "var(--c-text-dim)",
                      background: "var(--c-surface)",
                      border: "1px solid var(--c-line)",
                      padding: "6px 12px",
                      borderRadius: "8px",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}