import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Goals", href: "#goals" },
  ];

  return (
    <nav
      className={`sticky top-4 z-50 mx-auto max-w-6xl px-4 transition-all duration-300 ${
        isScrolled ? "mt-2" : "mt-4"
      }`}
    >
      <div
        className="flex items-center justify-between border-2 border-vhn-brown bg-white px-6 py-3 shadow-[4px_4px_0px_0px_rgba(54,33,24,1)] transition-all duration-300"
        style={{
          borderRadius: "16px 4px 16px 4px",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          className="font-serif text-2xl font-bold tracking-tight text-vhn-brown transition-transform hover:scale-105"
        >
          VHN
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 font-sans font-medium text-vhn-brown">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-1 tracking-wide hover:text-vhn-burgundy transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-vhn-burgundy transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* Contact Button */}
          <a
            href="#contact"
            id="nav-contact-btn"
            className="border-2 border-vhn-brown bg-vhn-burgundy px-5 py-1.5 text-sm font-semibold tracking-wide text-vhn-cream hover:bg-vhn-brown hover:text-white transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(54,33,24,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[0px_0px_0px_0px_rgba(54,33,24,1)]"
            style={{ borderRadius: "8px 2px 8px 2px" }}
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden rounded-md p-1.5 text-vhn-brown hover:bg-vhn-blue-light border border-transparent hover:border-vhn-brown transition-all"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div
          className="mt-2 border-2 border-vhn-brown bg-white p-6 shadow-[4px_4px_0px_0px_rgba(54,33,24,1)] md:hidden flex flex-col gap-4 animate-fadeIn"
          style={{ borderRadius: "4px 16px 4px 16px" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-medium text-lg text-vhn-brown py-2 border-b border-dashed border-vhn-blue hover:text-vhn-burgundy transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-2 text-center border-2 border-vhn-brown bg-vhn-burgundy py-2 text-md font-semibold text-vhn-cream hover:bg-vhn-brown hover:text-white transition-all shadow-[2px_2px_0px_0px_rgba(54,33,24,1)]"
            style={{ borderRadius: "8px" }}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
