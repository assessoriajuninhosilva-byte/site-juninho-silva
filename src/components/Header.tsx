"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { navItems, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const portalConfigured = Boolean(site.clientPortalUrl);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner container">
        <Logo className="header-logo" priority />

        <nav className="desktop-nav" aria-label="Navegação principal">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`nav-link ${isActive(item.href) ? "is-active" : ""}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          {portalConfigured ? (
            <a
              href={site.clientPortalUrl}
              className="btn btn-primary header-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Já sou cliente
            </a>
          ) : (
            <span className="btn btn-primary header-cta is-disabled" aria-disabled="true" title="Portal em breve">
              Já sou cliente
            </span>
          )}
          <button
            type="button"
            className={`menu-toggle ${open ? "is-open" : ""}`}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`mobile-nav ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav className="mobile-nav-inner" aria-label="Navegação mobile">
          <ul className="mobile-nav-list">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`mobile-nav-link ${isActive(item.href) ? "is-active" : ""}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                >
                  <span className="mobile-nav-index">0{i + 1}</span>
                  <span className="mobile-nav-label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-nav-footer">
            {portalConfigured ? (
              <a
                href={site.clientPortalUrl}
                className="btn btn-primary mobile-portal-btn"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
              >
                Já sou cliente
                <span className="btn-arrow" aria-hidden="true" />
              </a>
            ) : (
              <span className="btn btn-primary mobile-portal-btn is-disabled" aria-disabled="true">
                Já sou cliente
              </span>
            )}
            <p className="mobile-nav-note">Área exclusiva para clientes.</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
