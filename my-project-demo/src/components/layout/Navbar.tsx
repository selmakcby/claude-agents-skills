"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Araçlar", href: "#" },
  { label: "Lokasyonlar", href: "#" },
  { label: "Kurumsal", href: "#" },
  { label: "İletişim", href: "#" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <header
      className={`sticky top-0 z-50 h-16 bg-slate-950 transition-shadow ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      <nav
        aria-label="Ana navigasyon"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between"
      >
        <a
          href="#"
          className="text-amber-500 font-bold text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded"
        >
          DriveEasy
        </a>

        <ul className="hidden md:flex items-center gap-6" role="list">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-slate-300 hover:text-amber-400 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-lg border border-amber-500 text-amber-500 text-sm font-medium hover:bg-amber-500 hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Giriş Yap
          </a>

          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Menüyü aç/kapat"
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="md:hidden bg-slate-900 border-t border-slate-800"
      >
        <ul className="flex flex-col px-4 py-3 gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block py-2 px-3 rounded-lg text-slate-300 hover:text-amber-400 hover:bg-slate-800 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          <li className="pt-2 border-t border-slate-800 mt-1">
            <a
              href="#"
              className="block py-2 px-3 rounded-lg border border-amber-500 text-amber-500 text-sm font-medium hover:bg-amber-500 hover:text-slate-950 transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              onClick={() => setMenuOpen(false)}
            >
              Giriş Yap
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
