import Link from "next/link";
import Image from "next/image";
import { portfolioCategories, site } from "@/lib/site";

const services = [
  { title: "Identidade visual", desc: "Marcas completas, do conceito ao manual de uso." },
  { title: "Logotipos", desc: "Logos com personalidade, clareza e intenção." },
  { title: "Vídeos", desc: "Captação e edição com ritmo, narrativa e impacto." },
  { title: "Storymaker", desc: "Stories que prendem atenção e fortalecem sua marca." },
  { title: "Posts & social", desc: "Artes e conteúdos para uma presença consistente." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero" aria-label="Apresentação">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-line hero-line-v" />
          <span className="hero-line hero-line-h" />
          <span className="hero-glow" />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow reveal">
              <span>Marketing &bull; Design &bull; Videomaker &bull; Storymaker</span>
            </p>
            <p className="hero-welcome reveal reveal-delay-1">{site.tagline}</p>
            <h1 className="display hero-title reveal reveal-delay-1">
              Juninho
              <br />
              <em>Silva.</em>
            </h1>
            <p className="lead hero-lead reveal reveal-delay-2">
              {site.heroWelcome}
            </p>
            <div className="hero-actions reveal reveal-delay-3">
              <Link href="/portfolio" className="btn btn-primary">
                Conhecer o portfólio
                <span className="btn-arrow" aria-hidden="true" />
              </Link>
              <a
                href={site.whatsapp.message}
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
              </a>
            </div>
            <div className="hero-trust reveal reveal-delay-4">
              <span className="hero-trust-item">Identidade visual</span>
              <span className="hero-trust-dot" aria-hidden="true" />
              <span className="hero-trust-item">Vídeos &amp; Reels</span>
              <span className="hero-trust-dot" aria-hidden="true" />
              <span className="hero-trust-item">Stories</span>
            </div>
          </div>

          <div className="hero-visual reveal reveal-delay-2">
            <div className="hero-photo-frame">
              <div className="hero-photo-media">
                <Image
                  src="/images/juninho-silva.png"
                  alt="Juninho Silva"
                  fill
                  priority
                  sizes="(max-width: 980px) 90vw, 40vw"
                  className="hero-photo-img"
                />
              </div>
              <div className="hero-photo-badge">
                <span className="hero-photo-badge-name">Juninho Silva</span>
                <span className="hero-photo-badge-role">Marketing &bull; Vídeo &bull; Storymaker</span>
              </div>
            </div>
            {site.clientPortalUrl ? (
              <a
                href={site.clientPortalUrl}
                className="btn btn-ghost hero-portal-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Já sou cliente
                <span className="btn-arrow" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <a className="hero-scroll" href="#servicos" aria-label="Rolar para baixo">
          <span className="hero-scroll-line" aria-hidden="true" />
          <span className="hero-scroll-text">Rolar</span>
        </a>
      </section>

      {/* SERVIÇOS */}
      <section className="section section-surface" id="servicos" aria-labelledby="home-servicos-title">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow"><span>O que eu faço</span></p>
              <h2 className="heading" id="home-servicos-title">
                Tudo o que sua marca
                <br />
                precisa para se destacar.
              </h2>
            </div>
            <p className="section-head-lead">
              Do visual ao conteúdo em vídeo: soluções criativas pensadas para
              posicionar sua marca com clareza e personalidade.
            </p>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <div className={`service-card reveal reveal-delay-${(i % 4) + 1}`} key={s.title}>
                <p className="service-title">{s.title}</p>
                <p className="service-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFÓLIO */}
      <section className="section" id="portfolio" aria-labelledby="home-portfolio-title">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">
                <span>Portfólio</span>
              </p>
              <h2 className="heading-lg" id="home-portfolio-title">
                Trabalhos que carregam
                <br />
                identidade.
              </h2>
            </div>
            <p className="section-head-lead">
              Cada projeto é pensado para comunicar com clareza, beleza e
              propósito — do conceito ao detalhe final.
            </p>
          </div>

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
                      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.2" />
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

      {/* QUEM SOU EU - TEASER */}
      <section className="section section-alt" aria-labelledby="home-about-title">
        <div className="container about-teaser">
          <div className="about-teaser-media reveal">
            <figure className="about-portrait">
              <div className="about-portrait-media">
                <Image
                  src="/images/juninho-silva.png"
                  alt="Juninho Silva"
                  fill
                  sizes="(max-width: 900px) 90vw, 40vw"
                  className="about-portrait-img"
                />
              </div>
            </figure>
          </div>
          <div className="about-teaser-copy reveal reveal-delay-2">
            <p className="eyebrow">
              <span>Quem sou eu</span>
            </p>
            <h2 className="heading" id="home-about-title">
              Prazer, eu sou
              <br />
              Juninho Silva.
            </h2>
            <p className="lead about-teaser-lead">
              Acadêmico de direito e teologia, apaixonado pelo mundo criativo.
              Videomaker, storymaker e designer — cuidar da sua marca é fazer
              o que eu amo.
            </p>
            <Link href="/quem-sou-eu" className="btn btn-ghost">
              Conhecer minha história
              <span className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA CONTATO */}
      <section className="section cta-section" aria-labelledby="home-cta-title">
        <div className="container cta-inner">
          <div className="cta-copy reveal">
            <p className="eyebrow">
              <span>Vamos conversar</span>
            </p>
            <h2 className="heading-lg" id="home-cta-title">
              Sua marca merece
              <br />
              ser bem apresentada.
            </h2>
            <p className="lead cta-lead">
              Se você quer uma identidade que represente de verdade o seu
              negócio, vamos construir isso juntos.
            </p>
          </div>
          <div className="cta-actions reveal reveal-delay-2">
            <a
              href={site.whatsapp.message}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp
              <span className="btn-arrow" aria-hidden="true" />
            </a>
            <p className="cta-note">{site.whatsapp.display}</p>
          </div>
        </div>
      </section>
    </>
  );
}
