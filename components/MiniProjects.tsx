"use client";

import { useState } from "react";
import { miniProjects } from "@/data/mini-projects";
import { ChevronDown, ChevronUp } from "lucide-react";
import { categories, type CategoryKey } from "@/lib/categories";

const SHOW_LIMIT = 5;

type Props = {
  activeCategory: CategoryKey;
};

export default function MiniProjects({ activeCategory }: Props) {
  const [expanded, setExpanded] = useState(false);

  const filtered = miniProjects.filter((p) => p.category === activeCategory);
  const visible = expanded ? filtered : filtered.slice(0, SHOW_LIMIT);
  const hasMore = filtered.length > SHOW_LIMIT;

  const cfg = categories[activeCategory];

  if (filtered.length === 0) return null;

  return (
    <div style={{ marginTop: "48px" }}>
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
        <div style={{ width: "3px", height: "20px", background: cfg.color, borderRadius: "2px" }} />
        <p style={{ fontSize: "13px", color: cfg.color, fontFamily: "monospace", letterSpacing: "0.08em" }}>
          SIDE PROJECTS & EXPERIMENTS
        </p>
      </div>

      {/* List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
        {visible.map((p) => (
          <div
            key={p.title}
            className="flex flex-col items-start gap-2 border-l-2 border-l-(--row-border) px-4 py-3.5 transition-colors duration-200 odd:bg-faint hover:border-l-(--row-hover) hover:bg-(--row-bg) md:grid md:grid-cols-[1fr_auto] md:gap-4 md:px-5 md:py-4"
            style={
              {
                "--row-border": cfg.rowBorder,
                "--row-hover": cfg.color,
                "--row-bg": cfg.rowBg,
              } as React.CSSProperties
            }
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: cfg.color, flexShrink: 0, display: "inline-block" }} />
                <p style={{ fontSize: "15px", fontWeight: 600, color: "var(--c-text)", fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                  {p.title}
                </p>
              </div>
              <p style={{ fontSize: "14px", color: "var(--c-muted)", lineHeight: 1.6, paddingLeft: "13px" }}>
                {p.overview}
              </p>
            </div>
            <div className="shrink-0 pl-3.25 text-left md:pl-0 md:text-right">
              <p style={{ fontSize: "13px", color: cfg.color, fontFamily: "monospace" }}>{p.year}</p>
              <p className="whitespace-normal md:whitespace-nowrap" style={{ fontSize: "12px", color: "var(--c-muted)", marginTop: "2px" }}>
                {p.context}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Expand / Collapse */}
      {hasMore && (
        <button
          onClick={() => setExpanded(!expanded)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "12px",
            background: "none",
            border: "none",
            color: cfg.color,
            fontSize: "14px",
            fontFamily: "monospace",
            cursor: "pointer",
            padding: "8px 20px",
            letterSpacing: "0.05em",
          }}
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {expanded ? "Sembunyikan" : `Lihat ${filtered.length - SHOW_LIMIT} proyek lainnya`}
        </button>
      )}
    </div>
  );
}