"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import ProjectCard from "@/components/ProjectCard";
import MiniProjects from "@/components/MiniProjects";
import { projects } from "@/data/projects";
import { categories, categoryOrder, type CategoryKey } from "@/lib/categories";

export default function Projects() {
  const [active, setActive] = useState<CategoryKey>("electrical");

  const filtered = projects.filter((p) => p.category === active);

  return (
    <SectionWrapper id="projects">
      <div style={{ marginBottom: "40px" }}>
        <p style={{ color: "var(--c-accent)", fontSize: "14px", fontFamily: "monospace", marginBottom: "8px" }}>
          /Proyek
        </p>
        <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "clamp(28px, 5vw, 40px)", fontWeight: 700, color: "var(--c-text)" }}>
          Projects
        </h2>
        <p style={{ color: "var(--c-text-dim)", fontSize: "16px", marginTop: "12px", lineHeight: 1.65 }}>
          Proyek pilihan yang mencerminkan pendekatan teknis dan dampak nyata di lapangan.
        </p>
      </div>

      {/* Filter tabs: satu baris penuh, label dipendekkan di HP */}
      <div className="mb-10 flex flex-nowrap gap-2 md:gap-2.5">
        {categoryOrder.map((key) => {
          const f = categories[key];
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => setActive(key)}
              className="flex-1 px-3.5 py-2 text-[14px] md:flex-none md:px-5 md:py-2.5 md:text-[15px]"
              style={{
                fontWeight: 500,
                borderRadius: "10px",
                border: isActive ? `1px solid ${f.tabBorder}` : "1px solid var(--c-line)",
                background: isActive ? f.tabBg : "var(--c-surface)",
                color: isActive ? f.color : "var(--c-text-dim)",
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
                textAlign: "center",
              }}
            >
              <span className="md:hidden">{f.shortLabel}</span>
              <span className="hidden md:inline">{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Project cards */}
      <motion.div
        layout
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}
      >
        {filtered.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </motion.div>

      {/* Mini projects: ikut kategori aktif */}
      <MiniProjects activeCategory={active} />
    </SectionWrapper>
  );
}