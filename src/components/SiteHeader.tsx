import { useEffect, useState } from "react";
import { navigation } from "../data/portfolio";
import Icon from "./Icon";

export default function SiteHeader({
  theme,
  onToggleTheme,
}: {
  theme: "light" | "dark";
  onToggleTheme: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#home" aria-label="Abdallah Al-Nawaiseh, home">
          <span className="wordmark-mark" aria-hidden="true">AN</span>
          <span className="wordmark-copy">
            <strong>Abdallah Al-Nawaiseh</strong>
            <small>Software Engineer</small>
          </span>
        </a>

        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? " primary-navigation--open" : ""}`}
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            aria-pressed={theme === "dark"}
            onClick={onToggleTheme}
          >
            <Icon name={theme === "light" ? "moon" : "sun"} />
          </button>
          <a className="header-contact" href="#contact">
            Contact <Icon name="arrowUpRight" />
          </a>
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
