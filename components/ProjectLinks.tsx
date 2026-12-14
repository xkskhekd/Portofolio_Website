"use client";

import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { getCategory } from "@/lib/categories";

type Props = {
  projectUrl: string;
  category: string;
  otherProjects: Project[];
};

export default function ProjectLinks({ projectUrl, category, otherProjects }: Props) {
  // Sembunyikan tombol kalau link masih placeholder
  const isPlaceholder = /your-link-here|your-repo-here|github\.com\/username\//.test(projectUrl);
  const hasLink = Boolean(projectUrl) && !isPlaceholder;

  return (
    <>
      {hasLink && (
        <div style={{ marginBottom: "64px" }}>
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-wrap items-center gap-2.5 rounded-[10px] border border-white/10 bg-surface px-6 py-3.5 no-underline transition-colors hover:border-accent/40 hover:bg-accent/5"
          >
            <ExternalLink size={16} color="#22C55E" />
            <span style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: "14px", fontWeight: 600, color: "#22C55E" }}>
              Behind The Build
            </span>
            <span style={{ fontSize: "12px", color: "#6B7280", marginLeft: "4px" }}>
              {category === "electrical" ? "— Lihat file proyek" : "— Lihat source code"}
            </span>
          </a>
        </div>
      )}

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="pt-10 pb-12 md:pt-12 md:pb-16">
          <p style={{ fontSize: "11px", color: "#6B7280", fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: "24px" }}>
            PROYEK LAINNYA
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {otherProjects.map((p) => {
              const c = getCategory(p.category);
              return (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="block overflow-hidden rounded-[10px] border border-white/[0.07] bg-surface no-underline transition-colors hover:border-accent/25"
                >
                  <div className="relative h-40 w-full md:h-30">
                    <Image
                      src={p.images[0]}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 450px"
                      style={{ objectFit: "cover" }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "rgba(11,11,11,0.4)" }} />
                  </div>
                  <div style={{ padding: "12px" }}>
                    <span style={{ fontSize: "10px", color: c.color, fontFamily: "monospace", letterSpacing: "0.05em" }}>
                      {p.categoryLabel}
                    </span>
                    <p style={{ fontSize: "13px", color: "#EAEAEA", fontWeight: 600, marginTop: "4px", lineHeight: 1.3 }}>
                      {p.title}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}