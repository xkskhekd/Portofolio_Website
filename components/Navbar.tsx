"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  { label: "Proyek", href: "#projects" },
  { label: "Pengalaman", href: "#experience" },
  { label: "Sertifikat", href: "#certificates" },
  { label: "Tentang", href: "#about" },
  { label: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "all 0.3s",
          background: scrolled
            ? "color-mix(in srgb, var(--c-bg) 92%, transparent)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid var(--c-line)" : "1px solid transparent",
        }}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:px-20">
          <Link href="/" style={{ textDecoration: "none" }}>
            <span
              style={{
                fontFamily: "var(--font-space-grotesk), sans-serif",
                fontSize: "19px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              <span style={{ color: "var(--c-accent)" }}>&lt;</span>
              <span style={{ color: "var(--c-text)" }}>xkskhekd</span>
              <span style={{ color: "var(--c-accent)" }}>/&gt;</span>
            </span>
          </Link>

          {/* Menu desktop */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="cursor-pointer text-[15px] text-text-dim no-underline transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle />
            <a
              href="/CV_Fathi_Annaqi.pdf"
              download
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "14px",
                color: "var(--c-accent)",
                background: "rgba(34,197,94,0.08)",
                border: "1px solid rgba(34,197,94,0.3)",
                borderRadius: "8px",
                padding: "8px 20px",
                textDecoration: "none",
              }}
            >
              <Download size={14} />
              Download CV
            </a>
          </div>

          {/* Tombol tema + menu: HP */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center border-none bg-transparent text-text-dim"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed",
              top: "64px",
              left: 0,
              right: 0,
              zIndex: 40,
              background: "color-mix(in srgb, var(--c-surface) 97%, transparent)",
              backdropFilter: "blur(12px)",
              borderBottom: "1px solid var(--c-line)",
              padding: "16px 20px 24px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  style={{
                    fontSize: "16px",
                    color: "var(--c-text-dim)",
                    textDecoration: "none",
                    padding: "8px 0",
                    borderBottom: "1px solid var(--c-line)",
                    cursor: "pointer",
                  }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/CV_Fathi_Annaqi.pdf"
                download
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "15px",
                  color: "var(--c-accent)",
                  textDecoration: "none",
                  paddingTop: "4px",
                }}
              >
                <Download size={14} />
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}