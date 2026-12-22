"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // penyimpanan diblokir: tema tetap berganti, hanya tidak diingat
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Ganti tema terang atau gelap"
      title="Ganti tema"
      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-transparent text-text-dim transition-colors hover:border-accent/40 hover:text-accent"
    >
      {/* Ikon dipilih lewat CSS, jadi tidak ada kedipan saat halaman dimuat */}
      <Sun size={16} className="light:hidden" aria-hidden="true" />
      <Moon size={16} className="hidden light:block" aria-hidden="true" />
    </button>
  );
}