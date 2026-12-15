import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  priority?: boolean;
  href?: string;
};

/**
 * Renderiza a logomarca oficial a partir dos arquivos originais.
 * NUNCA recriar a logo com texto ou alterar suas proporções.
 * - Modo claro: logo-original.png
 * - Modo escuro: logo-branca.png (mesmo desenho, tipografia em branco)
 * A alternância é feita por CSS para evitar flash.
 */
export function Logo({ className, priority = false, href = "/" }: LogoProps) {
  const img = (
    <span className={`logo-wrap ${className ?? ""}`.trim()}>
      <Image
        src="/images/logo-original.png"
        alt="Marketing by Juninho Silva"
        width={724}
        height={184}
        priority={priority}
        className="logo-img logo-img-light"
      />
      <Image
        src="/images/logo-branca.png"
        alt="Marketing by Juninho Silva"
        width={724}
        height={184}
        priority={priority}
        className="logo-img logo-img-dark"
        aria-hidden="true"
      />
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="logo-link" aria-label="Ir para a página inicial">
        {img}
      </Link>
    );
  }
  return img;
}
