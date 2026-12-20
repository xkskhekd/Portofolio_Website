"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import {
  certificates,
  certificateCategoryLabels,
  type Certificate,
} from "@/data/certificates";

const FEATURED_MAX = 4;
const LIST_LIMIT = 5;

const pagesOf = (cert: Certificate) => [cert.image, ...(cert.extraImages ?? [])];

/* ---------- Kartu unggulan (bento) ---------- */
function FeaturedCard({
  cert,
  onOpen,
  className,
}: {
  cert: Certificate;
  onOpen: () => void;
  className?: string;
}) {
  const pageCount = pagesOf(cert).length;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Lihat sertifikat ${cert.title}`}
      className={clsx(
        "group flex min-h-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/7 bg-surface text-left transition duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]",
        className
      )}
    >
      {/* Gambar tidak dipotong: object-contain di atas latar gelap */}
      <div className="relative min-h-0 flex-1 bg-background">
        <Image
          src={cert.image}
          alt={`Sertifikat ${cert.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 760px"
          className="object-contain p-3 transition-transform duration-400 group-hover:scale-103"
        />
        {pageCount > 1 && (
          <span className="absolute top-3 right-3 rounded-full border border-white/10 bg-black/60 px-2.5 py-0.5 text-[10px] text-text-dim">
            {pageCount} halaman
          </span>
        )}
      </div>
      <div className="border-t border-white/6 px-4 py-3">
        <p className="font-heading line-clamp-2 text-[13px] leading-snug font-semibold text-text">
          {cert.title}
        </p>
        <p className="mt-1 text-[11px] text-muted">
          {cert.issuer} · {cert.year}
        </p>
      </div>
    </button>
  );
}

/* ---------- Lightbox ---------- */
function LightboxPanel({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  const pages = pagesOf(cert);
  const hasMany = pages.length > 1;
  const [page, setPage] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  const prev = useCallback(
    () => setPage((p) => (p - 1 + pages.length) % pages.length),
    [pages.length]
  );
  const next = useCallback(
    () => setPage((p) => (p + 1) % pages.length),
    [pages.length]
  );

  // Esc menutup, panah kiri/kanan berpindah halaman
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (hasMany && e.key === "ArrowLeft") prev();
      if (hasMany && e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, prev, next, hasMany]);

  // Kunci scroll halaman di belakang selama lightbox terbuka
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Sertifikat ${cert.title}`}
    >
      <div
        className="relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/60 text-text-dim transition-colors hover:text-accent"
        >
          <X size={18} />
        </button>

        <div className="relative h-[55vh] w-full shrink-0 bg-background">
          <Image
            key={pages[page]}
            src={pages[page]}
            alt={`Sertifikat ${cert.title}, halaman ${page + 1} dari ${pages.length}`}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-contain p-4"
          />

          {hasMany && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Halaman sebelumnya"
                className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/60 text-text-dim transition-colors hover:text-accent"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Halaman berikutnya"
                className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black/60 text-text-dim transition-colors hover:text-accent"
              >
                <ChevronRight size={18} />
              </button>
              <span
                aria-live="polite"
                className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[11px] text-text-dim"
              >
                Halaman {page + 1} dari {pages.length}
              </span>
            </>
          )}
        </div>

        <div className="overflow-y-auto p-5">
          <h3 className="font-heading text-lg font-semibold text-text">{cert.title}</h3>
          <p className="mt-1 text-sm text-accent">{cert.issuer}</p>

          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[13px] text-text-dim">
            <span>{cert.year}</span>
            <span>{certificateCategoryLabels[cert.category]}</span>
            {cert.credentialId && (
              <span className="font-mono text-xs break-all">No. {cert.credentialId}</span>
            )}
          </div>

          {cert.description && (
            <p className="mt-3 text-[13px] leading-relaxed text-text-dim">{cert.description}</p>
          )}

          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/8 px-4 py-2 text-[13px] text-accent no-underline transition-colors hover:bg-accent/15"
            >
              <ExternalLink size={14} />
              Verifikasi sertifikat
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Lightbox({ cert, onClose }: { cert: Certificate | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {cert && <LightboxPanel key={cert.id} cert={cert} onClose={onClose} />}
    </AnimatePresence>
  );
}

/* ---------- Section ---------- */
export default function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [expanded, setExpanded] = useState(false);
  const close = useCallback(() => setSelected(null), []);

  if (certificates.length === 0) return null;

  const featured = certificates.filter((c) => c.featured).slice(0, FEATURED_MAX);
  const rest = certificates.filter((c) => !featured.includes(c));
  const visibleRest = expanded ? rest : rest.slice(0, LIST_LIMIT);
  const hasMore = rest.length > LIST_LIMIT;
  const isBento = featured.length === FEATURED_MAX;

  return (
    <SectionWrapper id="certificates">
      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <p style={{ color: "#22C55E", fontSize: "13px", fontFamily: "monospace", marginBottom: "8px" }}>
          Sertifikat
        </p>
        <h2
          style={{
            fontFamily: "var(--font-space-grotesk), sans-serif",
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 700,
            color: "#EAEAEA",
          }}
        >
          Sertifikat & Penghargaan
        </h2>
        <p style={{ color: "#9CA3AF", fontSize: "15px", marginTop: "12px", lineHeight: 1.65 }}>
          {certificates.length} sertifikat dari kursus, kompetisi, dan kegiatan organisasi.
          Klik untuk melihat versi lengkapnya.
        </p>
      </div>

      {/* Bento: 4 unggulan = 1 kartu besar + 3 kartu kecil */}
      {featured.length > 0 && (
        <div
          className={clsx(
            "grid auto-rows-[220px] grid-cols-1 gap-4 md:grid-cols-3",
            isBento ? "md:auto-rows-[190px]" : "md:auto-rows-[260px]"
          )}
        >
          {featured.map((cert, i) => (
            <FeaturedCard
              key={cert.id}
              cert={cert}
              onOpen={() => setSelected(cert)}
              className={isBento && i === 0 ? "md:col-span-2 md:row-span-3" : undefined}
            />
          ))}
        </div>
      )}

      {/* Daftar ringkas untuk sisanya */}
      {rest.length > 0 && (
        <div style={{ marginTop: featured.length > 0 ? "48px" : 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <div style={{ width: "3px", height: "20px", background: "#22C55E", borderRadius: "2px" }} />
            <p style={{ fontSize: "12px", color: "#22C55E", fontFamily: "monospace", letterSpacing: "0.08em" }}>
              SERTIFIKAT LAINNYA
            </p>
          </div>

          <div className="flex flex-col gap-px">
            {visibleRest.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelected(cert)}
                aria-label={`Lihat sertifikat ${cert.title}`}
                className="flex w-full cursor-pointer flex-col items-start gap-1 border-l-2 border-l-accent/20 px-4 py-3.5 text-left transition-colors duration-200 odd:bg-white/2 hover:border-l-accent hover:bg-accent/5 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-4 md:px-5 md:py-4"
              >
                <div>
                  <p className="font-heading text-sm font-semibold text-text">{cert.title}</p>
                  <p className="mt-0.5 text-[13px] text-muted">{cert.issuer}</p>
                </div>
                <div className="flex items-center gap-4 text-[12px] md:justify-end">
                  <span className="font-mono text-accent">{cert.year}</span>
                  <span className="text-muted">{certificateCategoryLabels[cert.category]}</span>
                  <Maximize2 size={13} className="text-text-dim" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>

          {hasMore && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="mt-3 flex cursor-pointer items-center gap-1.5 border-none bg-transparent px-5 py-2 font-mono text-[13px] tracking-wider text-accent"
            >
              {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {expanded ? "Sembunyikan" : `Lihat ${rest.length - LIST_LIMIT} sertifikat lainnya`}
            </button>
          )}
        </div>
      )}

      <Lightbox cert={selected} onClose={close} />
    </SectionWrapper>
  );
}