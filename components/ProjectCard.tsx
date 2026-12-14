"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { getCategory } from "@/lib/categories";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cat = getCategory(project.category);

  return (
    <motion.div
      // Kartu tersembunyi: hilang total di HP (tanpa celah kosong),
      // di layar 768px ke atas slotnya tetap ada tapi tidak terlihat dan tidak bisa diklik.
      // Hapus "hidden" dari className di bawah kalau mau celahnya tetap ada juga di HP.
      className={project.hidden ? "hidden md:block" : undefined}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      aria-hidden={project.hidden ? true : undefined}
      style={project.hidden ? { visibility: "hidden", pointerEvents: "none" } : undefined}
    >
      <Link
        href={`/projects/${project.slug}`}
        tabIndex={project.hidden ? -1 : undefined}
        className="group block overflow-hidden rounded-2xl border border-white/[0.07] bg-surface no-underline transition duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
      >
        {/* Thumbnail */}
        <div style={{ position: "relative", width: "100%", height: "140px", overflow: "hidden" }}>
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 340px"
            className="transition-transform duration-400 group-hover:scale-105"
            style={{ objectFit: "cover" }}
          />
          {/* Overlay gradient */}
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 40%, rgba(20,20,20,0.8) 100%)",
          }} />
          {/* Category badge di atas gambar */}
          <div style={{ position: "absolute", top: "12px", left: "12px" }}>
            <span style={{
              fontSize: "10px",
              fontWeight: 600,
              color: cat.color,
              background: "rgba(11,11,11,0.75)",
              border: `1px solid ${cat.badgeBorder}`,
              borderRadius: "999px",
              padding: "3px 10px",
              backdropFilter: "blur(6px)",
              letterSpacing: "0.05em",
            }}>
              {project.categoryLabel}
            </span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "16px" }}>
          {/* Title */}
          <h3 style={{
            fontFamily: "var(--font-space-grotesk), sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            color: "#EAEAEA",
            lineHeight: 1.35,
            marginBottom: "10px",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}>
            {project.title}
          </h3>

          {/* Description */}
          <p style={{
            fontSize: "13px",
            color: "#9CA3AF",
            lineHeight: 1.65,
            marginBottom: "16px",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}>
            {project.description}
          </p>

          {/* Tech stack */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
            {project.tech.slice(0, 4).map((t, i) => (
              <span key={`${t}-${i}`} style={{
                fontSize: "11px",
                fontFamily: "monospace",
                color: "#6B7280",
                background: "rgba(255,255,255,0.05)",
                padding: "2px 8px",
                borderRadius: "4px",
              }}>
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span style={{ fontSize: "11px", color: "#6B7280", padding: "2px 4px" }}>
                +{project.tech.length - 4}
              </span>
            )}
          </div>

          {/* Result */}
          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "12px",
            display: "flex",
            gap: "8px",
            alignItems: "flex-start",
          }}>
            <span style={{ color: "#22C55E", fontSize: "13px", flexShrink: 0 }}>→</span>
            <p style={{ fontSize: "12px", color: "#9CA3AF", lineHeight: 1.5 }}>{project.result}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}