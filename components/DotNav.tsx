"use client";

import { useState, useEffect } from "react";
import { useIsMobile } from "@/hooks/useIsMobile";

const sections = [
  { id: "hero", label: "Hero" },
  { id: "projects", label: "Proyek" },
  { id: "experience", label: "Pengalaman" },
  { id: "about", label: "Tentang" },
  { id: "contact", label: "Kontak" },
];

export default function DotNav() {
  const [active, setActive] = useState("hero");
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return;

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
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div style={{
      position: "fixed",
      right: "24px",
      top: "50%",
      transform: "translateY(-50%)",
      zIndex: 40,
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    }}>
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
            background: active === id ? "#22C55E" : "rgba(255,255,255,0.2)",
            boxShadow: active === id ? "0 0 8px rgba(34,197,94,0.6)" : "none",
          }} />
        </button>
      ))}
    </div>
  );
}