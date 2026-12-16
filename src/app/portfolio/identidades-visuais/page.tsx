import type { Metadata } from "next";
import Link from "next/link";
import { identityProjects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Identidades Visuais",
  description:
    "Projetos de identidade visual desenvolvidos por Juninho Silva — do conceito à apresentação completa.",
};

type Project = (typeof identityProjects)[number] & { pdf?: string };

export default function IdentidadesVisuaisPage() {
  const projects = identityProjects as readonly Project[];

  return (
    <>
      <section className="page-hero page-hero-compact" aria-labelledby="iv-title">
        <div className="container page-hero-inner">
          <p className="eyebrow reveal">
            <span>
              <Link href="/portfolio" className="breadcrumb-link">Portfólio</Link>
              <span className="breadcrumb-sep" aria-hidden="true"> / </span>
              Identidades visuais
            </span>
          </p>
          <h1 className="heading-lg reveal reveal-delay-1" id="iv-title">
            Identidades
            <br />
            Visuais.
          </h1>
          <p className="lead reveal reveal-delay-2 page-hero-lead">
            Projetos completos de identidade visual — do conceito à
            apresentação. Cada marca construída com estratégia e personalidade.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Projetos de identidade visual">
        <div className="container">
          <div className="projects-list">
            {projects.map((project) => {
              const pdf = (project as any).pdf as string | undefined;
              const openUrl = pdf || project.url;
              return (
                <article
                  key={project.id}
                  className="project-item reveal"
                  aria-labelledby={`${project.id}-title`}
                >
                  <div className="project-item-head">
                    <div className="project-item-meta">
                      <div>
                        <h2 className="project-item-title" id={`${project.id}-title`}>
                          {project.label}
                        </h2>
                        <p className="project-item-desc">Manual de identidade visual</p>
                      </div>
                    </div>
                    <div className="project-item-actions">
                      {pdf ? (
                        <a
                          href={pdf}
                          className="btn btn-primary project-item-link-btn"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Abrir PDF
                          <span className="btn-arrow" aria-hidden="true" />
                        </a>
                      ) : (
                        <a
                          href={openUrl}
                          className="btn btn-ghost project-item-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Abrir apresentação
                          <span className="btn-arrow" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-embed project-embed-pdf">
                    {pdf ? (
                      <object
                        data={`${pdf}#view=FitH`}
                        type="application/pdf"
                        className="project-embed-frame"
                        aria-label={`Manual ${project.label}`}
                      >
                        <div className="project-embed-fallback">
                          <p>Não foi possível carregar o visualizador aqui.</p>
                          <a
                            href={pdf}
                            className="btn btn-outline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Abrir PDF
                            <span className="btn-arrow" aria-hidden="true" />
                          </a>
                        </div>
                      </object>
                    ) : (
                      <div className="project-embed-fallback">
                        <p>Apresentação disponível pelo link.</p>
                        <a href={openUrl} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                          Abrir projeto
                          <span className="btn-arrow" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                  {pdf ? (
                    <p className="embed-fallback-note">
                      Prefere ver em tela cheia?{" "}
                      <a href={pdf} target="_blank" rel="noopener noreferrer">Abrir o PDF</a>.
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Navegação">
        <div className="container category-nav">
          <span className="category-nav-label">Próxima categoria</span>
          <Link href="/portfolio/logos" className="category-nav-link">
            <span className="category-nav-title">Logos</span>
            <span className="category-nav-arrow" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
