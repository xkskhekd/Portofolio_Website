"use client";

import { useState, useEffect } from "react";

const sections = [
  { id: "hero", label: "Hero" },
  { id: "projects", label: "Proyek" },
  { id: "experience", label: "Pengalaman" },
  { id: "certificates", label: "Sertifikat" },
  { id: "about", label: "Tentang" },
  { id: "contact", label: "Kontak" },
];

export default function DotNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    // Section yang melewati garis tengah layar dianggap aktif
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    // Hanya tampil di desktop (768px ke atas)
    <div
      className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex"
    >
      {sections.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
          title={label}
          aria-label={`Ke bagian ${label}`}
          aria-current={active === id ? "true" : undefined}
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "4px 0",
          }}
        >
          <span style={{
            display: "block",
            borderRadius: "50%",
            transition: "all 0.3s",
            width: active === id ? "10px" : "6px",
            height: active === id ? "10px" : "6px",
            background: active === id ? "var(--c-accent)" : "var(--c-line-strong)",
            boxShadow: active === id ? "0 0 8px rgba(34,197,94,0.6)" : "none",
          }} />
        </button>
      ))}
    </div>
  );
}