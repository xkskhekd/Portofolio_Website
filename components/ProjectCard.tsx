"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      // h-full: kartu mengisi tinggi baris grid, jadi semua kartu sejajar.
      // Kartu tersembunyi: hilang total di HP (tanpa celah kosong),
      // di layar 768px ke atas slotnya tetap ada tapi tidak terlihat dan tidak bisa diklik.
      // Hapus "hidden md:block" kalau mau celahnya tetap ada juga di HP.
      className={clsx("h-full", project.hidden && "hidden md:block")}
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
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/7 bg-surface no-underline transition duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
      >
        {/* Gambar: rasio tetap, jadi semua kartu sama tinggi */}
        <div className="relative aspect-16/10 w-full overflow-hidden">
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            className="object-cover transition-transform duration-400 group-hover:scale-105"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, transparent 55%, rgba(20,20,20,0.7) 100%)" }}
          />
        </div>
      </Link>
    </motion.div>
  );
}