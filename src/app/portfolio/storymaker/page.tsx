import type { Metadata } from "next";
import Link from "next/link";
import { storyProjects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Storymaker",
  description:
    "Stories com narrativa, identidade e presença para marcas — por Juninho Silva.",
};

function toEmbed(url: string): string {
  const clean = url.replace(/\/$/, "");
  return `${clean}/embed`;
}

export default function StorymakerPage() {
  return (
    <>
      <section className="page-hero page-hero-compact" aria-labelledby="story-title">
        <div className="container page-hero-inner">
          <p className="eyebrow reveal">
            <span>
              <Link href="/portfolio" className="breadcrumb-link">Portfólio</Link>
              <span className="breadcrumb-sep" aria-hidden="true"> / </span>
              Storymaker
            </span>
          </p>
          <h1 className="heading-lg reveal reveal-delay-1" id="story-title">
            Storymaker.
          </h1>
          <p className="lead reveal reveal-delay-2 page-hero-lead">
            Stories que contam histórias, prendem atenção e dão vida à presença
            digital da sua marca.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Destaques de stories">
        <div className="container">
          <div className="stories-grid">
            {storyProjects.map((item, i) => (
              <article
                key={item.id}
                className={`story-card reveal reveal-delay-${(i % 3) + 1}`}
                aria-labelledby={`${item.id}-title`}
              >
                <div className="story-embed">
                  <iframe
                    src={toEmbed(item.url)}
                    title={item.title}
                    loading="lazy"
                    className="story-embed-frame"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  />
                </div>
                <div className="story-card-foot">
                  <h2 className="video-title" id={`${item.id}-title`}>{item.title}</h2>
                  <a
                    href={item.url}
                    className="btn btn-ghost project-item-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver no Instagram
                    <span className="btn-arrow" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="projects-note reveal">
            Os destaques abrem direto no Instagram. Se o preview não carregar, use o botão “Ver no Instagram”.
          </p>
        </div>
      </section>

      <section className="section section-alt" aria-label="Navegação">
        <div className="container category-nav">
          <span className="category-nav-label">Próxima categoria</span>
          <Link href="/portfolio/posts" className="category-nav-link">
            <span className="category-nav-title">Posts</span>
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
