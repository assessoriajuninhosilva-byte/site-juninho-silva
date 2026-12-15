import type { Metadata } from "next";
import Link from "next/link";
import path from "path";
import fs from "fs";
import Image from "next/image";
import { getPortfolioItems } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Logos",
  description:
    "Galeria de logos desenvolvidos por Juninho Silva — marcas criadas com intenção, personalidade e clareza.",
};

export const revalidate = 60;

const LOGOS_DIR = path.join(process.cwd(), "public", "portfolio", "logos");
const ALLOWED = new Set([".png", ".jpg", ".jpeg", ".webp", ".svg", ".avif"]);

function getLocalLogoFiles(): string[] {
  try {
    if (!fs.existsSync(LOGOS_DIR)) return [];
    return fs
      .readdirSync(LOGOS_DIR)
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

const logoNames: Record<string, string> = {
  "logo-01.png": "Logo 01",
  "logo-02.png": "Logo 02",
  "logo-03.png": "Logo 03",
  "logo-04.png": "Logo 04",
  "logo-05.png": "Logo 05",
  "logo-06.png": "Logo 06",
  "logo-07.png": "Logo 07",
};

export default async function LogosPage() {
  const localFiles = getLocalLogoFiles();
  const items = localFiles.length === 0 ? await getPortfolioItems("logos") : [];
  const hasItems = items.length > 0;
  const hasLocal = localFiles.length > 0;

  return (
    <>
      <section className="page-hero page-hero-compact" aria-labelledby="logos-title">
        <div className="container page-hero-inner">
          <p className="eyebrow reveal">
            <span>
              <Link href="/portfolio" className="breadcrumb-link">Portfólio</Link>
              <span className="breadcrumb-sep" aria-hidden="true"> / </span>
              Logos
            </span>
          </p>
          <h1 className="heading-lg reveal reveal-delay-1" id="logos-title">
            Logos.
          </h1>
          <p className="lead reveal reveal-delay-2 page-hero-lead">
            Marcas criadas com intenção, personalidade e clareza. Cada logo
            carrega a essência de quem está por trás dela.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Galeria de logos">
        <div className="container">
          {hasItems ? (
            <div className="logos-grid">
              {items.map((item, i) => (
                <figure key={item.id} className={`logo-card reveal reveal-delay-${(i % 4) + 1}`}>
                  <div className="logo-card-media">
                    {item.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="logo-card-img logo-card-img-el"
                        loading="lazy"
                      />
                    ) : (
                      <div className="logo-card-empty" aria-hidden="true">
                        <span>{item.title}</span>
                      </div>
                    )}
                  </div>
                  <figcaption className="logo-card-caption">
                    <span className="logo-card-name">{item.title}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : hasLocal ? (
            <div className="logos-grid">
              {localFiles.map((file, i) => (
                <figure key={file} className={`logo-card reveal reveal-delay-${(i % 4) + 1}`}>
                  <div className="logo-card-media">
                    <Image
                      src={`/portfolio/logos/${encodeURIComponent(file)}`}
                      alt={prettyName(file)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                      className="logo-card-img"
                    />
                  </div>
                  <figcaption className="logo-card-caption">
                    <span className="logo-card-name">{logoNames[file] || prettyName(file)}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="empty-gallery reveal">
              <div className="empty-gallery-icon" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3L13.8 8.2L19 10L13.8 11.8L12 17L10.2 11.8L5 10L10.2 8.2L12 3Z" stroke="currentColor" strokeWidth="1" />
                  <path d="M18.5 14L19.35 16.65L22 17.5L19.35 18.35L18.5 21L17.65 18.35L15 17.5L17.65 16.65L18.5 14Z" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>
              <p className="empty-gallery-title">Galeria em atualização</p>
              <p className="empty-gallery-text">
                As logos estão sendo preparadas para exibição individual com a
                qualidade original. Em breve você poderá vê-las aqui.
              </p>
              <p className="empty-gallery-hint">
                Para adicionar, cadastre os itens no Supabase (tabela{" "}
                <code>portfolio_items</code>, categoria <code>logos</code>) ou
                coloque os arquivos em <code>public/portfolio/logos</code>.
              </p>
            </div>
          )}

          <div className="legal-notice reveal">
            <p className="legal-notice-label">Aviso sobre marcas e direitos autorais</p>
            <div className="legal-notice-text">
              <p>
                Os nomes, marcas e elementos visuais apresentados neste
                portfólio podem ser semelhantes ou corresponder a marcas
                existentes. Sua exibição tem finalidade exclusivamente
                demonstrativa e integra o portfólio profissional de Juninho
                Silva, não implicando necessariamente vínculo comercial,
                parceria, representação ou associação com as respectivas
                empresas.
              </p>
              <p>
                Todos os direitos autorais relativos às criações e aos
                materiais de autoria de Juninho Silva são reservados,
                respeitados os direitos de terceiros e as condições contratuais
                aplicáveis.
              </p>
              <p>
                É proibida a reprodução, cópia, distribuição, modificação ou
                utilização indevida dos projetos e materiais apresentados sem a
                devida autorização, estando os responsáveis sujeitos às medidas
                legais cabíveis.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Navegação">
        <div className="container category-nav">
          <span className="category-nav-label">Próxima categoria</span>
          <Link href="/portfolio/videos" className="category-nav-link">
            <span className="category-nav-title">Vídeos</span>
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
