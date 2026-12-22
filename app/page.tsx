import Navbar from "@/components/Navbar";
import DotNav from "@/components/DotNav";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Certificates from "@/sections/Cer";

export default function Home() {
  return (
    <>
      <Navbar />
      <DotNav />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Certificates />
        <About />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-line">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-muted text-[15px] font-body">
            © 2026 Fathi Annaqi · Built with Next.js & Tailwind
          </p>
          <p className="text-muted text-[13px] font-mono">
            Electrical Engineer + Machine Learning
          </p>
        </div>
      </footer>
    </>
  );
}