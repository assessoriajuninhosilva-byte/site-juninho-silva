import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quem sou eu",
  description:
    "Conheça Juninho Silva — acadêmico de direito e teologia, apaixonado pelo mundo criativo, videomaker, storymaker e designer.",
};

export default function QuemSouEuPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="about-title">
        <div className="container page-hero-inner">
          <p className="eyebrow reveal">
            <span>Quem sou eu</span>
          </p>
          <h1 className="display reveal reveal-delay-1" id="about-title">
            Muito prazer,
            <br />
            <em>Juninho Silva.</em>
          </h1>
          <p className="lead reveal reveal-delay-2 page-hero-lead">
            Acadêmico de direito e teologia, apaixonado pelo mundo criativo —
            videomaker, storymaker e designer à frente da Marketing by Juninho Silva.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Minha história">
        <div className="container about-layout">
          <div className="about-media reveal">
            <figure className="about-portrait">
              <div className="about-portrait-media">
                <Image
                  src="/images/juninho-silva.png"
                  alt="Juninho Silva"
                  fill
                  sizes="(max-width: 980px) 90vw, 42vw"
                  className="about-portrait-img"
                  priority
                />
              </div>
              <figcaption className="about-portrait-caption">
                Juninho Silva
              </figcaption>
            </figure>
          </div>

          <div className="about-content reveal reveal-delay-2">
            <p className="about-kicker">A história por trás da marca</p>
            <div className="about-text body-text">
              <p>
                Muito prazer, meu nome é Juninho Silva, sou acadêmico de
                direito e teologia e apaixonado pelo mundo criativo! Um dos meus
                primeiros empregos foi em uma gráfica aos 17 anos, então desde
                novo o mundo digital sempre foi algo que achei incrível.
              </p>
              <p>
                No decorrer da história tentei me encaixar no mundo
                corporativo, mas aos 20 anos após entrar pra mídia da minha
                igreja local e ser treinado de perto por uma profissional de
                marketing, tudo mudou! Desde então, tenho buscado me posicionar
                dentro do mercado digital. Cuidar da sua marca será não apenas
                um privilégio, mas um prazer, pois estará nas mãos de quem ama
                o que faz!
              </p>
            </div>

            <div className="about-signature" aria-hidden="true">
              <span className="about-signature-line" />
              <span className="about-signature-name">Juninho Silva</span>
            </div>

            <div className="about-actions">
              <Link href="/portfolio" className="btn btn-primary">
                Ver portfólio
                <span className="btn-arrow" aria-hidden="true" />
              </Link>
              <a
                href={site.whatsapp.message}
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar comigo
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">
                <span>O que guia meu trabalho</span>
              </p>
              <h2 className="heading" id="values-title">
                Cuidado em cada
                <br />
                detalhe.
              </h2>
            </div>
          </div>

          <div className="values-grid">
            <div className="value-item reveal reveal-delay-1">
              <span className="value-number">Identidade</span>
              <h3 className="value-title">Sua essência, em forma visual.</h3>
              <p className="value-text">
                Cada marca tem uma história. Meu trabalho é traduzir essa
                essência de forma visual, clara e memorável.
              </p>
            </div>
            <div className="value-item reveal reveal-delay-2">
              <span className="value-number">Propósito</span>
              <h3 className="value-title">Beleza com intenção.</h3>
              <p className="value-text">
                Design bonito é importante — mas design com intenção é o que
                faz uma marca ser reconhecida e lembrada.
              </p>
            </div>
            <div className="value-item reveal reveal-delay-3">
              <span className="value-number">Proximidade</span>
              <h3 className="value-title">Perto de você, do início ao fim.</h3>
              <p className="value-text">
                Cuidar da sua marca é um trabalho feito de perto, com escuta,
                atenção e comprometimento real com o resultado.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
