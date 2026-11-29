
import { useEffect, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import type { SectionId } from "../hooks/useActiveSection";
import type { Theme } from "../hooks/useTheme";
import { ThemeToggle } from "./ThemeToggle";

const navigation: { id: SectionId; label: string }[] = [
  { id: "home", label: "Beranda" },
  { id: "about", label: "Tentang Saya" },
  { id: "portfolio", label: "Portfolio" },
  { id: "experience", label: "Pengalaman" },
  { id: "education", label: "Pendidikan" },
  { id: "certifications", label: "Sertifikasi" },
];

type NavbarProps = {
  activeSection: SectionId;
  theme: Theme;
  onToggleTheme: () => void;
};

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () =>
      window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <nav aria-label="Navigasi utama" className="navbar container">

        {/* BRAND NAME */}
        <a
          aria-label={`${portfolioData.name}, ke beranda`}
          className="wordmark"
          href="#home"
        >
          <span>{portfolioData.name}</span>
        </a>

        {/* NAVIGATION */}
        <div
          className={`nav-panel${menuOpen ? " open" : ""}`}
          id="primary-menu"
        >
          <ul className="nav-links">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  aria-current={
                    activeSection === id ? "location" : undefined
                  }
                  className={`nav-link${
                    activeSection === id ? " active" : ""
                  }`}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* NAVIGATION ACTIONS */}
        <div className="nav-actions">
          <ThemeToggle
            onToggle={onToggleTheme}
            theme={theme}
          />

          <button
            aria-expanded={menuOpen}
            aria-label={
              menuOpen ? "Tutup menu" : "Buka menu"
            }
            aria-controls="primary-menu"
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span className="menu-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>

      </nav>
    </header>
  );
}
