// Migrasi sekali jalan: warna hex -> variabel tema, plus naikkan ukuran font kecil.
// Pakai:  node scripts/migrate-theme.mjs --dry   (hanya laporan, tidak menulis apa pun)
//         node scripts/migrate-theme.mjs         (menulis perubahan)
import fs from "node:fs";
import path from "node:path";

const DRY = process.argv.includes("--dry");
const ROOT = process.cwd();
const DIRS = ["app", "components", "sections", "lib"];
const EXTS = new Set([".ts", ".tsx"]);

// File yang sudah saya tulis ulang manual (sudah bertema dan sudah di-bump), jangan disentuh.
const EXCLUDE = new Set([
  "app/layout.tsx",
  "components/Navbar.tsx",
  "components/ProjectCard.tsx",
  "components/ThemeToggle.tsx",
  "sections/Certificates.tsx",
]);

const SENTINEL = path.join(ROOT, "scripts", ".theme-migrated");
if (fs.existsSync(SENTINEL) && !DRY) {
  console.error("Sudah pernah dijalankan (scripts/.theme-migrated ada). Menjalankan lagi akan menaikkan ukuran font dua kali.");
  console.error("Kalau memang mau diulang dari awal: git checkout -- . lalu hapus file penanda itu.");
  process.exit(1);
}

const HEX = [
  [/#EAEAEA\b/gi, "var(--c-text)"],
  [/#FFFFFF\b/gi, "var(--c-text)"],
  [/#9CA3AF\b/gi, "var(--c-text-dim)"],
  [/#6B7280\b/gi, "var(--c-muted)"],
  [/#0B0B0B\b/gi, "var(--c-bg)"],
  [/#141414\b/gi, "var(--c-surface)"],
  [/#22C55E\b/gi, "var(--c-accent)"],
  [/#16A34A\b/gi, "var(--c-accent-dim)"],
  [/#F87171\b/gi, "var(--c-danger)"],
  [/#FACC15\b/gi, "var(--cat-electrical)"],
  [/#60A5FA\b/gi, "var(--cat-ml)"],
  [/#C084FC\b/gi, "var(--cat-other)"],
];

const WHITE_RGBA = /rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*(0?\.\d+|1|0)\s*\)/g;
const DARK_RGBA = /rgba\(\s*(11|20)\s*,\s*\1\s*,\s*\1\s*,\s*(0?\.\d+|1|0)\s*\)/g;
const TW_WHITE = /\b((?:[a-z]+:)*)(border|bg)-white\/(\[[\d.]+\]|\d+)/g;
const FONT_INLINE = /fontSize:\s*"(\d+)px"/g;
const FONT_TW = /\btext-\[(\d+)px\]/g;

const BUMP = { 10: 12, 11: 12, 12: 13, 13: 14, 14: 15, 15: 16 };
const bump = (n) => BUMP[n] ?? n;
const token = (a) => (a < 0.05 ? "faint" : a <= 0.09 ? "line" : "line-strong");

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, name.name);
    if (name.isDirectory()) walk(full, out);
    else if (EXTS.has(path.extname(name.name))) out.push(full);
  }
  return out;
}

let totalFiles = 0;
for (const dir of DIRS) {
  for (const file of walk(path.join(ROOT, dir))) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    if (EXCLUDE.has(rel)) continue;

    const before = fs.readFileSync(file, "utf8");
    let src = before;
    const counts = { hex: 0, rgba: 0, tw: 0, font: 0 };

    for (const [re, to] of HEX) src = src.replace(re, () => (counts.hex++, to));

    src = src.replace(WHITE_RGBA, (m, a) => {
      const v = parseFloat(a);
      if (v > 0.25) return m; // kapsi/teks di atas gambar: biarkan
      counts.rgba++;
      return `var(--c-${token(v)})`;
    });

    // overlay gelap di atas gambar (baris berisi "inset: 0") dibiarkan hitam di kedua tema
    src = src
      .split("\n")
      .map((line) =>
        line.includes("inset: 0")
          ? line
          : line.replace(DARK_RGBA, (_, c, a) => {
              counts.rgba++;
              const v = c === "11" ? "--c-bg" : "--c-surface";
              return `color-mix(in srgb, var(${v}) ${Math.round(parseFloat(a) * 100)}%, transparent)`;
            })
      )
      .join("\n");

    src = src.replace(TW_WHITE, (_, pre, kind, raw) => {
      const a = raw.startsWith("[") ? parseFloat(raw.slice(1, -1)) : parseInt(raw, 10) / 100;
      counts.tw++;
      return `${pre}${kind}-${token(a)}`;
    });

    src = src.replace(FONT_INLINE, (m, n) => {
      const to = bump(parseInt(n, 10));
      if (to !== parseInt(n, 10)) counts.font++;
      return `fontSize: "${to}px"`;
    });
    src = src.replace(FONT_TW, (m, n) => {
      const to = bump(parseInt(n, 10));
      if (to !== parseInt(n, 10)) counts.font++;
      return `text-[${to}px]`;
    });
    src = src.replace(/\btext-xs\b/g, () => (counts.font++, "text-[13px]"));
    src = src.replace(/\btext-sm\b/g, () => (counts.font++, "text-[15px]"));

    if (src !== before) {
      totalFiles++;
      console.log(
        `${DRY ? "[dry] " : ""}${rel}: warna ${counts.hex}, rgba ${counts.rgba}, class ${counts.tw}, font ${counts.font}`
      );
      if (!DRY) fs.writeFileSync(file, src);
    }
  }
}

if (!DRY) fs.writeFileSync(SENTINEL, new Date().toISOString());
console.log(`\nSelesai. ${totalFiles} file ${DRY ? "akan diubah" : "diubah"}.`);