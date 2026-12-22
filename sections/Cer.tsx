"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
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

const FEATURED_MAX = 3;
const LIST_LIMIT = 5;

// Rasio awal (A4 landscape) dipakai sebentar sampai gambar selesai dimuat
const DEFAULT_RATIO = 1.414;
// Tinggi maksimal gambar di lightbox, sisanya untuk teks keterangan
const IMG_MAX_VH = 68;

const pagesOf = (cert: Certificate) => [cert.image, ...(cert.extraImages ?? [])];

/* ---------- Kartu unggulan ---------- */
function FeaturedCard({ cert, onOpen }: { cert: Certificate; onOpen: () => void }) {
  const pageCount = pagesOf(cert).length;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Lihat sertifikat ${cert.title}`}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left transition duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
    >
      {/* Sertifikat mengisi penuh bingkai; bagian atas yang ditampilkan */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-background">
        <Image
          src={cert.image}
          alt={`Sertifikat ${cert.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover object-top transition-transform duration-400 group-hover:scale-105"
        />
        {pageCount > 1 && (
          <span className="absolute top-3 right-3 rounded-full border border-line-strong bg-black/60 px-2.5 py-0.5 text-[13px] text-white/85">
            {pageCount} halaman
          </span>
        )}
      </div>
      <div className="border-t border-line px-4 py-3">
        <p className="font-heading line-clamp-2 text-[15px] leading-snug font-semibold text-text">
          {cert.title}
        </p>
        <p className="mt-1 text-[13px] text-muted">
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
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const closeRef = useRef<HTMLButtonElement>(null);

  const src = pages[page];
  const ratio = ratios[src] ?? DEFAULT_RATIO;

  const info = cert.pageInfo?.[page];
  const credentialId = info?.credentialId ?? cert.credentialId;
  const credentialUrl = info?.credentialUrl ?? cert.credentialUrl;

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

  const chip =
    "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-black/60 text-white/85 transition-colors hover:text-white";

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
      {/* Lebar kotak mengikuti rasio gambar, jadi tidak ada ruang kosong */}
      <div
        className="relative flex max-h-[calc(100dvh-2rem)] flex-col overflow-y-auto rounded-2xl border border-line-strong bg-surface transition-[width] duration-300"
        style={{
          width: `min(calc(100vw - 2rem), 56rem, max(20rem, calc(${IMG_MAX_VH}vh * ${ratio})))`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className={`${chip} absolute top-3 right-3 z-10`}
        >
          <X size={18} />
        </button>

        <div
          className="relative w-full shrink-0 bg-background"
          style={{ aspectRatio: ratio }}
        >
          <Image
            key={src}
            src={src}
            alt={`Sertifikat ${cert.title}, halaman ${page + 1} dari ${pages.length}`}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-contain"
            onLoad={(e) => {
              const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
              if (w && h) setRatios((r) => ({ ...r, [src]: w / h }));
            }}
          />

          {hasMany && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Halaman sebelumnya"
                className={`${chip} absolute top-1/2 left-3 -translate-y-1/2`}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Halaman berikutnya"
                className={`${chip} absolute top-1/2 right-3 -translate-y-1/2`}
              >
                <ChevronRight size={18} />
              </button>
              <span
                aria-live="polite"
                className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-line-strong bg-black/60 px-3 py-1 text-[14px] text-white/85"
              >
                Halaman {page + 1} dari {pages.length}
              </span>
            </>
          )}
        </div>

        <div className="p-5">
          <h3 className="font-heading text-lg font-semibold text-text">{cert.title}</h3>
          <p className="mt-1 text-[16px] text-accent">{cert.issuer}</p>

          {info?.label && (
            <p className="mt-3 rounded-lg border border-accent/20 bg-accent/5 px-3 py-2 text-[15px] text-text">
              {hasMany && (
                <span className="mr-2 font-mono text-accent">
                  {page + 1}/{pages.length}
                </span>
              )}
              {info.label}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px] text-text-dim">
            <span>{cert.year}</span>
            <span>{certificateCategoryLabels[cert.category]}</span>
            {credentialId && (
              <span className="font-mono text-[14px] break-all">No. {credentialId}</span>
            )}
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-accent no-underline hover:underline"
            >
              <ExternalLink size={13} />
              Buka ukuran penuh
            </a>
          </div>

          {cert.description && (
            <p className="mt-3 text-[15px] leading-relaxed text-text-dim">{cert.description}</p>
          )}

          {credentialUrl && (
            <a
              href={credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/8 px-4 py-2 text-[15px] text-accent no-underline transition-colors hover:bg-accent/15"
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

  const total = certificates.reduce((n, c) => n + (c.count ?? 1), 0);
  const featured = certificates.filter((c) => c.featured).slice(0, FEATURED_MAX);
  const rest = certificates.filter((c) => !featured.includes(c));
  const visibleRest = expanded ? rest : rest.slice(0, LIST_LIMIT);
  const hasMore = rest.length > LIST_LIMIT;

  return (
    <SectionWrapper id="certificates">
      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <p style={{ color: "var(--c-accent)", fontSize: "15px", fontFamily: "monospace", marginBottom: "8px" }}>
          /Sertifikat
        </p>
        <h2
          style={{
            fontFamily: "var(--font-space-grotesk), sans-serif",
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 700,
            color: "var(--c-text)",
          }}
        >
          Sertifikat & Penghargaan
        </h2>
        <p style={{ color: "var(--c-text-dim)", fontSize: "16px", marginTop: "12px", lineHeight: 1.65 }}>
          {total} sertifikat dari kursus, kompetisi, magang, dan kegiatan organisasi.
          Klik untuk melihat versi lengkapnya.
        </p>
      </div>

      {/* Unggulan: maksimal 3 kartu sejajar dengan ukuran sama */}
      {featured.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {featured.map((cert) => (
            <FeaturedCard key={cert.id} cert={cert} onOpen={() => setSelected(cert)} />
          ))}
        </div>
      )}

      {/* Daftar ringkas untuk sisanya */}
      {rest.length > 0 && (
        <div style={{ marginTop: featured.length > 0 ? "48px" : 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <div style={{ width: "3px", height: "20px", background: "var(--c-accent)", borderRadius: "2px" }} />
            <p style={{ fontSize: "14px", color: "var(--c-accent)", fontFamily: "monospace", letterSpacing: "0.08em" }}>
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
                className="flex w-full cursor-pointer flex-col items-start gap-1 border-l-2 border-l-accent/20 px-4 py-3.5 text-left transition-colors duration-200 odd:bg-faint hover:border-l-accent hover:bg-accent/5 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-4 md:px-5 md:py-4"
              >
                <div>
                  <p className="font-heading text-[16px] font-semibold text-text">{cert.title}</p>
                  <p className="mt-0.5 text-[15px] text-muted">{cert.issuer}</p>
                </div>
                <div className="flex items-center gap-4 text-[14px] md:justify-end">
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
              className="mt-3 flex cursor-pointer items-center gap-1.5 border-none bg-transparent px-5 py-2 font-mono text-[15px] tracking-wider text-accent"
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