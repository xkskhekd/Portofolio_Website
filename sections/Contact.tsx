"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--c-bg)",
  border: "1px solid var(--c-line-strong)",
  borderRadius: "10px",
  padding: "12px 16px",
  fontSize: "15px",
  color: "var(--c-text)",
  outline: "none",
  fontFamily: "inherit",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "14px",
  color: "var(--c-text-dim)",
  marginBottom: "8px",
};

const cardStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  padding: "16px",
  background: "var(--c-bg)",
  border: "1px solid var(--c-line)",
  borderRadius: "12px",
  textDecoration: "none",
};

const iconBoxStyle: React.CSSProperties = {
  width: "40px",
  height: "40px",
  background: "rgba(34,197,94,0.1)",
  border: "1px solid rgba(34,197,94,0.2)",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/xkoqkaqa", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Request failed");

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
    }
  };

  const isLocked = status === "sending" || status === "sent";

  return (
    <SectionWrapper id="contact">
      {/* Header: membentang di atas kedua kolom */}
      <div style={{ marginBottom: "16px" }}>
        <p style={{ color: "var(--c-accent)", fontSize: "14px", fontFamily: "monospace", marginBottom: "8px" }}>
          /Kontak
        </p>
        <h2
          style={{
            fontFamily: "var(--font-space-grotesk), sans-serif",
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 700,
            color: "var(--c-text)",
          }}
        >
          Mari Berkolaborasi
        </h2>
      </div>

      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-20">
        {/* Kiri: paragraf + kartu kontak */}
        <div>
          <p
            style={{
              fontSize: "16px",
              color: "var(--c-text-dim)",
              lineHeight: 1.7,
              marginBottom: "40px",
              maxWidth: "400px",
            }}
          >
            Saya terbuka untuk diskusi proyek, peluang kolaborasi, atau sekadar
            ngobrol tentang engineering dan ML.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <a
              href="https://mail.google.com/mail/?view=cm&to=fathiannaqi3@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              style={cardStyle}
            >
              <div style={iconBoxStyle}>
                <Mail size={16} color="var(--c-accent)" />
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "var(--c-muted)", marginBottom: "2px" }}>Email</p>
                <p style={{ fontSize: "15px", color: "var(--c-text)" }}>fathiannaqi3@gmail.com</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/fathi-annaqi-205a2a222/"
              target="_blank"
              rel="noopener noreferrer"
              style={cardStyle}
            >
              <div style={iconBoxStyle}>
                <Linkedin size={16} color="var(--c-accent)" />
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "var(--c-muted)", marginBottom: "2px" }}>LinkedIn</p>
                <p style={{ fontSize: "15px", color: "var(--c-text)" }}>Fathi Annaqi</p>
              </div>
            </a>

            <a
              href="https://github.com/xkskhekd"
              target="_blank"
              rel="noopener noreferrer"
              style={cardStyle}
            >
              <div style={iconBoxStyle}>
                <Github size={16} color="var(--c-accent)" />
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "var(--c-muted)", marginBottom: "2px" }}>GitHub</p>
                <p style={{ fontSize: "15px", color: "var(--c-text)" }}>xkskhekd</p>
              </div>
            </a>

            <a
              href="https://www.instagram.com/xkskhekd/"
              target="_blank"
              rel="noopener noreferrer"
              style={cardStyle}
            >
              <div style={iconBoxStyle}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--c-accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="var(--c-accent)" stroke="none" />
                </svg>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "var(--c-muted)", marginBottom: "2px" }}>Instagram</p>
                <p style={{ fontSize: "15px", color: "var(--c-text)" }}>xkskhekd</p>
              </div>
            </a>
          </div>
        </div>

        {/* Kanan: form (md:pt-1 menyelaraskan label "Nama" dengan baris pertama paragraf di kiri) */}
        <motion.div
          className="md:pt-1"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <div>
              <label htmlFor="contact-name" style={labelStyle}>Nama</label>
              <input
                id="contact-name"
                className="form-field"
                type="text"
                placeholder="Nama Anda"
                value={form.name}
                required
                style={inputStyle}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="contact-email" style={labelStyle}>Email</label>
              <input
                id="contact-email"
                className="form-field"
                type="email"
                placeholder="email@domain.com"
                value={form.email}
                required
                style={inputStyle}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="contact-message" style={labelStyle}>Pesan</label>
              <textarea
                id="contact-message"
                className="form-field"
                placeholder="Ceritakan proyek atau apapun yang ingin Anda bahas..."
                value={form.message}
                required
                rows={6}
                style={{ ...inputStyle, resize: "none", lineHeight: 1.6 }}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              disabled={isLocked}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                background: status === "sent" ? "var(--c-accent-dim)" : "var(--c-accent)",
                color: "var(--c-bg)",
                fontFamily: "var(--font-space-grotesk), sans-serif",
                fontWeight: 600,
                fontSize: "16px",
                padding: "14px 24px",
                borderRadius: "10px",
                border: "none",
                cursor: isLocked ? "not-allowed" : "pointer",
                opacity: status === "sending" ? 0.7 : 1,
                transition: "all 0.2s",
              }}
            >
              <Send size={16} />
              {(status === "idle" || status === "error") && "Kirim Pesan"}
              {status === "sending" && "Mengirim..."}
              {status === "sent" && "✓ Terkirim!"}
            </button>

            {status === "error" && (
              <p role="alert" style={{ fontSize: "14px", color: "var(--c-danger)" }}>
                Pesan gagal terkirim. Periksa koneksi Anda lalu coba lagi, atau
                hubungi lewat email di samping.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}