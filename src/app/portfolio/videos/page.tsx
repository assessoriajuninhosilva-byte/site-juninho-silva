import type { Metadata } from "next";
import Link from "next/link";
import { videoProjects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vídeos",
  description:
    "Vídeos e reels desenvolvidos por Juninho Silva — conteúdos pensados para comunicar e engajar.",
};

function toInstagramEmbed(url: string): string {
  const clean = url.replace(/\/$/, "");
  // /reel/ID/ -> /reel/ID/embed
  return `${clean}/embed`;
}

export default function VideosPage() {
  return (
    <>
      <section className="page-hero page-hero-compact" aria-labelledby="videos-title">
        <div className="container page-hero-inner">
          <p className="eyebrow reveal">
            <span>
              <Link href="/portfolio" className="breadcrumb-link">Portfólio</Link>
              <span className="breadcrumb-sep" aria-hidden="true"> / </span>
              Vídeos
            </span>
          </p>
          <h1 className="heading-lg reveal reveal-delay-1" id="videos-title">
            Vídeos.
          </h1>
          <p className="lead reveal reveal-delay-2 page-hero-lead">
            Reels e conteúdos em vídeo com ritmo, narrativa e identidade —
            pensados para prender atenção e valorizar a marca.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Galeria de vídeos">
        <div className="container">
          <div className="reels-grid">
            {videoProjects.map((item, i) => (
              <article
                key={item.id}
                className={`reel-card reveal reveal-delay-${(i % 4) + 1}`}
                aria-labelledby={`${item.id}-title`}
              >
                <div className="reel-embed">
                  <iframe
                    src={toInstagramEmbed(item.url)}
                    title={item.title}
                    loading="lazy"
                    className="reel-embed-frame"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  />
                </div>
                <div className="reel-card-foot">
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
            Os vídeos são exibidos diretamente do Instagram. Ao clicar em “Ver no Instagram”, você abre o post original.
          </p>
        </div>
      </section>

      <section className="section section-alt" aria-label="Navegação">
        <div className="container category-nav">
          <span className="category-nav-label">Próxima categoria</span>
          <Link href="/portfolio/storymaker" className="category-nav-link">
            <span className="category-nav-title">Storymaker</span>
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
