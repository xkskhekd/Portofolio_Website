"use client";

import { motion } from "framer-motion";
import { Download, ArrowDown } from "lucide-react";
import Image from "next/image";

function PhotoBlock({ className }: { className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "280px",
        height: "340px",
        margin: "32px auto",
      }}
    >
      <div style={{
        position: "absolute", inset: "-20px",
        background: "radial-gradient(circle, rgba(34,197,94,0.12) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        border: "1px solid rgba(34,197,94,0.2)",
        borderRadius: "24px", zIndex: 0,
      }} />
      <Image
        src="/images/profile.png"
        alt="Foto Fathi Annaqi"
        fill
        priority
        sizes="280px"
        style={{ objectFit: "cover", objectPosition: "top", borderRadius: "24px", filter: "grayscale(20%)" }}
      />
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "100px",
        background: "linear-gradient(to top, var(--c-bg), transparent)",
        borderRadius: "0 0 24px 24px", zIndex: 1,
      }} />
      <div style={{
        position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)",
        background: "color-mix(in srgb, var(--c-bg) 85%, transparent)", border: "1px solid rgba(34,197,94,0.25)",
        backdropFilter: "blur(8px)", borderRadius: "999px", padding: "6px 16px",
        zIndex: 2, whiteSpace: "nowrap",
      }}>
        <span style={{ fontSize: "12px", color: "var(--c-accent)", fontFamily: "monospace" }}>
          EE + ML Engineer
        </span>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="pt-25 px-5 pb-10 md:pt-20 md:px-20 md:pb-12"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: "linear-gradient(var(--c-accent) 1px, transparent 1px), linear-gradient(90deg, var(--c-accent) 1px, transparent 1px)",
        backgroundSize: "60px 60px", pointerEvents: "none",
      }} />

      {/* Glow orb */}
      <div style={{
        position: "absolute", top: "25%", right: "20%", width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div
        className="grid grid-cols-1 gap-0 md:grid-cols-[1fr_340px] md:gap-12"
        style={{
          maxWidth: "1152px",
          margin: "0 auto",
          width: "100%",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >

        {/* Kolom kiri */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0, duration: 0.7 }}
            style={{ marginBottom: "32px" }}
          >
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "var(--c-surface)", border: "1px solid rgba(34,197,94,0.25)",
              padding: "8px 16px", borderRadius: "999px",
            }}>
              <span style={{ width: "8px", height: "8px", background: "var(--c-accent)", borderRadius: "50%" }} />
              <span style={{ fontSize: "14px", color: "var(--c-accent)" }}>Open to Opportunities</span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0, duration: 0.7 }}
            style={{ fontSize: "15px", color: "var(--c-text)", fontFamily: "monospace", marginBottom: "20px", letterSpacing: "0.05em" }}
          >
            Hello World, Saya Fathi Annaqi
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            style={{
              fontFamily: "var(--font-space-grotesk), sans-serif",
              fontSize: "clamp(28px, 3.5vw, 52px)",
              fontWeight: 700, lineHeight: 1.0, letterSpacing: "-0.02em", marginBottom: "0px",
            }}
          >
            <span style={{ color: "var(--c-text)" }}>Electrical Engineer</span>
            <br />
            <span style={{ color: "var(--c-text-dim)", fontWeight: 500, fontSize: "clamp(20px, 1.8vw, 40px)" }}>
              yang juga ngutak-ngatik
            </span>
            <br />
            <span style={{ color: "var(--c-accent)" }}>Machine Learning</span>
          </motion.h1>

          {/* Foto khusus HP: setelah headline, sebelum bio */}
          <PhotoBlock className="md:hidden" />

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{
              maxWidth: "520px",
              marginTop: "20px",
              marginBottom: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <p style={{ fontSize: "16px", color: "var(--c-text-dim)", lineHeight: 1.75 }}>
              Saya suka membangun sistem yang benar-benar bekerja, dari panel
              listrik sampai model prediksi.
            </p>
            <p style={{ fontSize: "16px", color: "var(--c-text-dim)", lineHeight: 1.75 }}>
              Lulusan Teknik Elektro yang aktif di dunia AI dan embedded
              systems.
            </p>
            <p style={{ fontSize: "15px", color: "var(--c-muted)", lineHeight: 1.75 }}>
              Ini portofolio saya sebagai Electrical Engineer &amp; Machine
              Learning enthusiast.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "36px" }}
          >
            {["Power Systems", "Machine Learning", "Embedded Systems", "ESP32/Arduino", "Python"].map((skill) => (
              <span key={skill} style={{
                fontSize: "13px", color: "var(--c-muted)", border: "1px solid var(--c-line)",
                padding: "4px 10px", borderRadius: "6px", fontFamily: "monospace",
              }}>
                {skill}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}
          >
            <a href="/CV_Fathi_Annaqi.pdf" download="CV_Fathi_Annaqi.pdf" style={{
              display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "15px",
              color: "var(--c-bg)", background: "var(--c-accent)", padding: "10px 20px",
              borderRadius: "8px", textDecoration: "none", fontWeight: 600,
            }}>
              <Download size={15} />
              Download CV
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "15px",
                color: "var(--c-muted)", textDecoration: "none", padding: "10px 4px", cursor: "pointer",
              }}
            >
              Lihat proyek saya
              <ArrowDown size={14} />
            </a>
          </motion.div>
        </div>

        {/* Kolom kanan: foto khusus desktop */}
        <PhotoBlock className="hidden md:block" />

      </div>

      {/* Indikator scroll, hanya desktop */}
      <motion.div
        className="hidden md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)",
          flexDirection: "column", alignItems: "center", gap: "8px",
        }}
      >
        <span style={{ fontSize: "12px", color: "var(--c-muted)", letterSpacing: "0.1em" }}>scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ width: "1px", height: "32px", background: "linear-gradient(to bottom, rgba(34,197,94,0.5), transparent)" }}
        />
      </motion.div>
    </section>
  );
}