import type { Metadata } from "next";
import Link from "next/link";
import path from "path";
import fs from "fs";
import Image from "next/image";
import { getPortfolioItems } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Posts",
  description:
    "Artes e posts desenvolvidos por Juninho Silva — conteúdo visual com identidade e estratégia.",
};

export const revalidate = 60;

const POSTS_DIR = path.join(process.cwd(), "public", "portfolio", "posts");
const ALLOWED = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif"]);

function getLocalPostFiles(): string[] {
  try {
    if (!fs.existsSync(POSTS_DIR)) return [];
    return fs
      .readdirSync(POSTS_DIR)
      .filter((f) => ALLOWED.has(path.extname(f).toLowerCase()))
      .filter((f) => !f.startsWith("."))
      .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));
  } catch {
    return [];
  }
}

function prettyName(filename: string): string {
  const base = filename.replace(/\.[^.]+$/, "");
  return base.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
}

export default async function PostsPage() {
  const items = await getPortfolioItems("posts");
  const localFiles = items.length === 0 ? getLocalPostFiles() : [];
  const hasItems = items.length > 0;
  const hasLocal = localFiles.length > 0;

  return (
    <>
      <section className="page-hero page-hero-compact" aria-labelledby="posts-title">
        <div className="container page-hero-inner">
          <p className="eyebrow reveal">
            <span>
              <Link href="/portfolio" className="breadcrumb-link">Portfólio</Link>
              <span className="breadcrumb-sep" aria-hidden="true"> / </span>
              Posts
            </span>
          </p>
          <h1 className="heading-lg reveal reveal-delay-1" id="posts-title">
            Posts.
          </h1>
          <p className="lead reveal reveal-delay-2 page-hero-lead">
            Artes e posts desenvolvidos para marcas que querem se comunicar
            com identidade, consistência e presença.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Galeria de posts">
        <div className="container">
          {hasItems ? (
            <div className="posts-grid">
              {items.map((item, i) => {
                const src = item.image_url || "";
                const href = item.external_url || src || "#";
                return (
                  <figure key={item.id} className={`post-card reveal reveal-delay-${(i % 4) + 1}`}>
                    <div className="post-card-media">
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="post-card-link"
                        aria-label={`Abrir ${item.title} em tamanho real`}
                      >
                        {src ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={src} alt={item.title} className="post-card-img post-card-img-el" loading="lazy" />
                        ) : (
                          <div className="post-card-empty" />
                        )}
                        <span className="post-card-overlay" aria-hidden="true">
                          <span className="post-card-overlay-text">Abrir</span>
                        </span>
                      </a>
                    </div>
                    <figcaption className="post-card-caption">
                      <span className="post-card-name">{item.title}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          ) : hasLocal ? (
            <div className="posts-grid">
              {localFiles.map((file, i) => (
                <figure key={file} className={`post-card reveal reveal-delay-${(i % 4) + 1}`}>
                  <div className="post-card-media">
                    <a
                      href={`/portfolio/posts/${encodeURIComponent(file)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="post-card-link"
                      aria-label={`Abrir ${prettyName(file)} em tamanho real`}
                    >
                      <Image
                        src={`/portfolio/posts/${encodeURIComponent(file)}`}
                        alt={prettyName(file)}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                        className="post-card-img"
                      />
                      <span className="post-card-overlay" aria-hidden="true">
                        <span className="post-card-overlay-text">Abrir</span>
                      </span>
                    </a>
                  </div>
                  <figcaption className="post-card-caption">
                    <span className="post-card-name">{prettyName(file)}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="empty-gallery reveal">
              <div className="empty-gallery-icon" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="8" height="8" rx="0.5" stroke="currentColor" strokeWidth="1" />
                  <rect x="13" y="3" width="8" height="8" rx="0.5" stroke="currentColor" strokeWidth="1" />
                  <rect x="3" y="13" width="8" height="8" rx="0.5" stroke="currentColor" strokeWidth="1" />
                  <rect x="13" y="13" width="8" height="8" rx="0.5" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>
              <p className="empty-gallery-title">Artes em breve</p>
              <p className="empty-gallery-text">
                Esta galeria está pronta para receber os posts e artes. Assim
                que os materiais forem adicionados, eles aparecerão aqui com
                visualização individual.
              </p>
              <p className="empty-gallery-hint">
                Para adicionar, cadastre no Supabase (tabela{" "}
                <code>portfolio_items</code>, categoria <code>posts</code>) com
                a URL da imagem (Storage ou externa), ou coloque os arquivos em{" "}
                <code>public/portfolio/posts</code>.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-alt" aria-label="Navegação">
        <div className="container category-nav">
          <span className="category-nav-label">Próximo passo</span>
          <Link href="/contato" className="category-nav-link">
            <span className="category-nav-title">Contato</span>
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
