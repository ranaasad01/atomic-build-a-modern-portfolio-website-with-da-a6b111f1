"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/lib/data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      const reversed = [...sections].reverse();
      for (const id of reversed) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const headerStyle: React.CSSProperties = {
    background: scrolled ? "rgba(15, 23, 42, 0.85)" : "transparent",
    backdropFilter: scrolled ? "blur(16px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(99, 102, 241, 0.15)" : "none",
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" style={headerStyle}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-lg font-bold gradient-text hover:opacity-80 transition-opacity">
            alex.dev
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              const linkClass = isActive
                ? "relative text-sm font-medium text-indigo-400"
                : "relative text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors duration-200";
              return (
                <button key={link.href} onClick={() => handleNavClick(link.href)} className={linkClass}>
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 h-0.5 rounded-full"
                      style={{ bottom: "-4px", background: "linear-gradient(90deg, #6366f1, #a5b4fc)" }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-indigo-500/10 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className="block w-5 h-0.5 bg-current transition-all duration-300"
                style={{ transform: menuOpen ? "translateY(8px) rotate(45deg)" : "none" }}
              />
              <span
                className="block w-5 h-0.5 bg-current transition-all duration-300"
                style={{ opacity: menuOpen ? 0 : 1 }}
              />
              <span
                className="block w-5 h-0.5 bg-current transition-all duration-300"
                style={{ transform: menuOpen ? "translateY(-8px) rotate(-45deg)" : "none" }}
              />
            </button>
          </div>
        </div>
      </div>

      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? "300px" : "0",
          background: "rgba(15, 23, 42, 0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: menuOpen ? "1px solid rgba(99, 102, 241, 0.15)" : "none",
        }}
      >
        <nav className="flex flex-col px-4 py-4 gap-1">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            const mobileClass = isActive
              ? "text-left px-4 py-3 rounded-lg text-sm font-medium bg-indigo-500/10 text-indigo-400"
              : "text-left px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 transition-all duration-200";
            return (
              <button key={link.href} onClick={() => handleNavClick(link.href)} className={mobileClass}>
                {link.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
