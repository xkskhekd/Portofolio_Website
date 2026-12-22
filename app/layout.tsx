import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
  title: "Fathi Annaqi — Electrical Engineer & Machine Learning Enthusiast",
  description:
    "Portfolio Fathi Annaqi, lulusan Teknik Elektro Universitas Malikussaleh yang fokus di renewable energy, power system, dan machine learning. Lihat proyek-proyek dari power system, embedded systems, hingga deep learning.",
  keywords: [
    "Fathi Annaqi",
    "Electrical Engineer",
    "Machine Learning Engineer",
    "Renewable Energy",
    "Power System",
    "Embedded Systems",
    "Raspberry Pi",
    "Deep Learning",
    "Universitas Malikussaleh",
    "Portfolio Teknik Elektro",
  ],
  authors: [{ name: "Fathi Annaqi" }],
  creator: "Fathi Annaqi",
  openGraph: {
    title: "Fathi Annaqi — Electrical Engineer & Machine Learning Enthusiast",
    description:
      "Portfolio Fathi Annaqi: proyek power system, embedded systems, dan machine learning dari lulusan Teknik Elektro Universitas Malikussaleh.",
    type: "website",
    locale: "id_ID",
    images: ["/images/photoss.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fathi Annaqi — Electrical Engineer & Machine Learning Enthusiast",
    description:
      "Portfolio Fathi Annaqi: proyek power system, embedded systems, dan machine learning.",
    images: ["/images/photoss.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Jalan sebelum halaman digambar: pasang tema yang tersimpan (bawaan: gelap)
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t="dark"}var d=document.documentElement;d.setAttribute("data-theme",t);d.style.colorScheme=t}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-body bg-background text-text antialiased`}
      >
        {children}
      </body>
    </html>
  );
}