import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com Juninho Silva. Vamos conversar sobre a sua marca e construir algo com identidade.",
};

export default function ContatoPage() {
  const hasInstagram = Boolean(site.socials.instagram);
  const hasEmail = Boolean(site.socials.email);

  return (
    <>
      <section className="page-hero" aria-labelledby="contact-title">
        <div className="container page-hero-inner">
          <p className="eyebrow reveal">
            <span>Contato</span>
          </p>
          <h1 className="display reveal reveal-delay-1" id="contact-title">
            Vamos dar vida
            <br />
            <em>à sua marca?</em>
          </h1>
          <p className="lead reveal reveal-delay-2 page-hero-lead">
            Me conta sobre o seu projeto. Vou adorar ouvir a sua ideia e pensar
            em como apresentar a sua marca da melhor forma.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Canais de contato">
        <div className="container contact-layout">
          <div className="contact-primary reveal">
            <p className="contact-label">WhatsApp</p>
            <p className="contact-big">
              A forma mais rápida
              <br />
              de falar comigo.
            </p>
            <p className="contact-number">{site.whatsapp.display}</p>
            <a
              href={site.whatsapp.message}
              className="btn btn-primary contact-whats-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Iniciar conversa
              <span className="btn-arrow" aria-hidden="true" />
            </a>
            <p className="contact-hint">
              Clique no botão para abrir o WhatsApp com uma mensagem inicial.
            </p>

            <div className="contact-form-wrap">
              <p className="contact-label">Ou envie uma mensagem</p>
              <ContactForm />
            </div>
          </div>

          <div className="contact-secondary reveal reveal-delay-2">
            <div className="contact-block">
              <p className="contact-label">Instagram</p>
              {hasInstagram ? (
                <a
                  href={site.socials.instagram}
                  className="contact-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.socials.instagramHandle || "Instagram"}
                </a>
              ) : (
                <p className="contact-placeholder">Em breve</p>
              )}
            </div>

            <div className="contact-block">
              <p className="contact-label">E-mail</p>
              {hasEmail ? (
                <a href={`mailto:${site.socials.email}`} className="contact-link">
                  {site.socials.email}
                </a>
              ) : (
                <p className="contact-placeholder">Em breve</p>
              )}
            </div>

            <div className="contact-block">
              <p className="contact-label">Atendimento</p>
              <p className="contact-value">Pelo WhatsApp</p>
              <p className="contact-muted">Com horário combinado.</p>
            </div>

            <div className="contact-block">
              <p className="contact-label">Área do cliente</p>
              {site.clientPortalUrl ? (
                <a
                  href={site.clientPortalUrl}
                  className="contact-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Acessar portal <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <p className="contact-placeholder">Em breve</p>
              )}
              <p className="contact-muted">Acesso exclusivo para clientes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Mensagem final">
        <div className="container contact-closing reveal">
          <p className="contact-closing-text">
            Cada projeto começa com uma boa conversa.
            <span className="contact-closing-accent"> O próximo pode ser o seu.</span>
          </p>
        </div>
      </section>
    </>
  );
}
