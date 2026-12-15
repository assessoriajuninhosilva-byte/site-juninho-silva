import type { Metadata } from "next";
import Link from "next/link";
import { portfolioCategories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfólio",
  description:
    "Portfólio de Juninho Silva: identidades visuais, logos, vídeos e posts criados com estratégia e personalidade.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="portfolio-title">
        <div className="container page-hero-inner">
          <p className="eyebrow reveal">
            <span>Portfólio</span>
          </p>
          <h1 className="display reveal reveal-delay-1" id="portfolio-title">
            Trabalhos que contam
            <br />
            <em>histórias.</em>
          </h1>
          <p className="lead reveal reveal-delay-2 page-hero-lead">
            Uma seleção de projetos criados com identidade, estratégia e
            atenção aos detalhes. Escolha uma categoria para explorar.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Categorias do portfólio">
        <div className="container">
          <div className="portfolio-grid">
            {portfolioCategories.map((cat, i) => (
              <Link
                key={cat.slug}
                href={cat.href}
                className={`portfolio-card reveal reveal-delay-${(i % 4) + 1}`}
              >
                <div className="portfolio-card-top">
                  <span className="portfolio-card-label">{cat.label}</span>
                  <span className="portfolio-card-arrow" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M7 17L17 7M17 7H8M17 7V16"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </span>
                </div>
                <div className="portfolio-card-body">
                  <h3 className="portfolio-card-title">{cat.title}</h3>
                  <p className="portfolio-card-desc">{cat.description}</p>
                </div>
                <span className="portfolio-card-cta">
                  Ver projetos
                  <span className="btn-arrow" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
