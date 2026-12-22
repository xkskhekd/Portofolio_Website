export type CategoryKey = "electrical" | "ml" | "other";

export type CategoryStyle = {
  label: string;
  shortLabel: string;
  color: string;
  badgeBg: string;
  badgeBorder: string;
  rowBg: string;
  rowBorder: string;
  tabBg: string;
  tabBorder: string;
};

export const categories: Record<CategoryKey, CategoryStyle> = {
  electrical: {
    label: "Electrical Engineering",
    shortLabel: "Electrical",
    color: "var(--cat-electrical)",
    badgeBg: "rgba(250,204,21,0.08)",
    badgeBorder: "rgba(250,204,21,0.25)",
    rowBg: "rgba(250,204,21,0.06)",
    rowBorder: "rgba(250,204,21,0.15)",
    tabBg: "rgba(250,204,21,0.1)",
    tabBorder: "rgba(250,204,21,0.4)",
  },
  ml: {
    label: "Machine Learning",
    shortLabel: "ML",
    color: "var(--cat-ml)",
    badgeBg: "rgba(96,165,250,0.08)",
    badgeBorder: "rgba(96,165,250,0.25)",
    rowBg: "rgba(96,165,250,0.06)",
    rowBorder: "rgba(96,165,250,0.15)",
    tabBg: "rgba(96,165,250,0.1)",
    tabBorder: "rgba(96,165,250,0.4)",
  },
  other: {
    label: "Other Projects",
    shortLabel: "Other",
    color: "var(--cat-other)",
    badgeBg: "rgba(192,132,252,0.08)",
    badgeBorder: "rgba(192,132,252,0.25)",
    rowBg: "rgba(192,132,252,0.06)",
    rowBorder: "rgba(192,132,252,0.15)",
    tabBg: "rgba(192,132,252,0.1)",
    tabBorder: "rgba(192,132,252,0.4)",
  },
};

export const categoryOrder: CategoryKey[] = ["electrical", "ml", "other"];

const fallbackCategory: CategoryStyle = {
  label: "Other",
  shortLabel: "Other",
  color: "var(--c-text-dim)",
  badgeBg: "rgba(156,163,175,0.08)",
  badgeBorder: "rgba(156,163,175,0.25)",
  rowBg: "rgba(156,163,175,0.06)",
  rowBorder: "rgba(156,163,175,0.15)",
  tabBg: "rgba(156,163,175,0.1)",
  tabBorder: "rgba(156,163,175,0.4)",
};

// Aman dipakai untuk kategori yang salah ketik di data: tidak akan crash
export function getCategory(key: string): CategoryStyle {
  return categories[key as CategoryKey] ?? fallbackCategory;
}