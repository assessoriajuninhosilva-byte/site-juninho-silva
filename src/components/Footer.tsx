import Link from "next/link";
import { Logo } from "./Logo";
import { navItems, portfolioCategories, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const portalConfigured = Boolean(site.clientPortalUrl);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo className="footer-logo" />
          <p className="footer-tagline">
            Design, identidade visual e marketing
            <br />
            com personalidade.
          </p>
        </div>

        <div className="footer-col">
          <p className="footer-label">Navegação</p>
          <ul className="footer-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-label">Portfólio</p>
          <ul className="footer-list">
            {portfolioCategories.map((c) => (
              <li key={c.slug}>
                <Link href={c.href} className="footer-link">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-label">Contato</p>
          <ul className="footer-list">
            <li>
              <a
                href={site.whatsapp.message}
                className="footer-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <span className="footer-link footer-muted">{site.whatsapp.display}</span>
            </li>
            <li className="footer-spacer" aria-hidden="true" />
            <li>
              {portalConfigured ? (
                <a
                  href={site.clientPortalUrl}
                  className="footer-link footer-portal"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Já sou cliente <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="footer-link footer-muted">
                  Já sou cliente (em breve)
                </span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copy">
          © {year} {site.name}. Todos os direitos reservados.
        </p>
        <p className="footer-note">Feito com cuidado e identidade.</p>
      </div>
    </footer>
  );
}
