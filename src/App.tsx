import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Goals from "./components/Goals";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-vhn-blue text-vhn-brown font-sans antialiased relative selection:bg-vhn-burgundy selection:text-white pb-6">
      {/* Decorative moodboard backgrounds (soft blur dots) */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-vhn-blue-light/30 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-96 h-96 rounded-full bg-vhn-cream/40 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-5 w-80 h-80 rounded-full bg-vhn-blue-light/40 blur-3xl pointer-events-none -z-10" />

      {/* Sticky Header Nav */}
      <Navbar />

      {/* Core Sections */}
      <main className="mx-auto max-w-6xl py-4 flex flex-col gap-12">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Goals />
        <Contact />
      </main>

      {/* Footer: Centered, tiny uppercase, tracking-widest */}
      <footer className="border-t border-dashed border-vhn-brown/20 mt-16 pt-8 pb-4 text-center">
        <p className="text-[10px] tracking-[0.3em] font-sans font-bold uppercase text-vhn-brown/60">
          © 2026 VŨ HỒNG NHUNG • ALL RIGHTS RESERVED
        </p>
      </footer>
    </div>
  );
}
