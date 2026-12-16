export const site = {
  name: "Marketing by Juninho Silva",
  shortName: "Juninho Silva",
  title: "Marketing by Juninho Silva | Marketing, Design, Vídeo e Storymaker",
  description:
    "Marketing, identidade visual, vídeos e stories com personalidade. Portfólio de Juninho Silva — videomaker, storymaker e designer criativo. Seja bem-vindo ao meu espaço criativo!",
  url: "https://marketingbyjuninhosilva.com.br",
  locale: "pt_BR",
  tagline: "Welcome to creative by",
  heroWelcome:
    "Seja bem-vindo ao meu espaço criativo! Aqui é onde registro meus projetos, o seu pode ser o próximo!",
  whatsapp: {
    number: "5517996052871",
    display: "(17) 99605-2871",
    url: "https://wa.me/5517996052871",
    message:
      "https://wa.me/5517996052871?text=Ol%C3%A1%2C%20Juninho!%20Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20seu%20trabalho.",
  },
  // Endereço do sistema interno (portal do cliente). Centralizado aqui.
  // Pode ser sobrescrito pela variável de ambiente NEXT_PUBLIC_CLIENT_PORTAL_URL.
  clientPortalUrl:
    process.env.NEXT_PUBLIC_CLIENT_PORTAL_URL?.trim() ||
    "https://marketing-by-juninho-silva.vercel.app/login",
  socials: {
    instagram: "https://www.instagram.com/ojuninhoosilva",
    instagramHandle: "@ojuninhoosilva",
    email: "", // a definir
  },
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Quem sou eu", href: "/quem-sou-eu" },
  { label: "Portfólio", href: "/portfolio" },
  { label: "Contato", href: "/contato" },
];

export const portfolioCategories = [
  {
    slug: "identidades-visuais",
    label: "Identidades visuais",
    title: "Identidades Visuais",
    description:
      "Projetos completos de identidade visual — do conceito à apresentação.",
    href: "/portfolio/identidades-visuais",
  },
  {
    slug: "logos",
    label: "Logos",
    title: "Logos",
    description: "Marcas criadas com intenção, personalidade e clareza.",
    href: "/portfolio/logos",
  },
  {
    slug: "videos",
    label: "Vídeos",
    title: "Vídeos",
    description: "Reels e conteúdos em vídeo pensados para comunicar e engajar.",
    href: "/portfolio/videos",
  },
  {
    slug: "storymaker",
    label: "Storymaker",
    title: "Storymaker",
    description: "Stories com narrativa, identidade e presença para marcas.",
    href: "/portfolio/storymaker",
  },
  {
    slug: "posts",
    label: "Posts",
    title: "Posts",
    description: "Artes e posts desenvolvidos para marcas com identidade.",
    href: "/portfolio/posts",
  },
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export const identityProjects = [
  {
    id: "projeto-01",
    label: "Missionário Store",
    url: "https://canva.link/oi6oqjssg361nzz",
    pdf: "/portfolio/identidades/projeto-01-manual-missionario-store.pdf",
  },
  {
    id: "projeto-02",
    label: "ISM4 Basketball Coach",
    url: "https://canva.link/b2bm9guaiejq0sd",
    pdf: "/portfolio/identidades/projeto-02-manual-ism4-basketball-coach.pdf",
  },
  {
    id: "projeto-03",
    label: "JR Cobrança",
    url: "https://canva.link/pnxdtwm5gekvxi7",
    pdf: "/portfolio/identidades/projeto-03-manual-jr-cobranca.pdf",
  },
  {
    id: "projeto-04",
    label: "Vasconcelos Barbershop",
    url: "https://canva.link/v42fnlqcoro8u46",
    pdf: "/portfolio/identidades/projeto-04-manual-vasconcelos-barbershop.pdf",
  },
  {
    id: "projeto-05",
    label: "Dani Djes",
    url: "https://canva.link/4tc0rr8mgpblr5c",
    pdf: "/portfolio/identidades/projeto-05-manual-dani-djes.pdf",
  },
  {
    id: "projeto-06",
    label: "Nina Ribeiro",
    url: "https://canva.link/euf215fc6lpzy60",
    pdf: "/portfolio/identidades/projeto-06-manual-nina-ribeiro.pdf",
  },
  {
    id: "projeto-07",
    label: "Gene Genial",
    url: "https://canva.link/qe6p1zgxae0mpi3",
    pdf: "/portfolio/identidades/projeto-07-manual-gene-genial.pdf",
  },
] as const;

export const videoProjects = [
  { id: "reel-01", title: "Reel 01", url: "https://www.instagram.com/reel/Da8tQvrB9lA/" },
  { id: "reel-02", title: "Reel 02", url: "https://www.instagram.com/reel/DZlKK8eB3GY/" },
  { id: "reel-03", title: "Reel 03", url: "https://www.instagram.com/reel/DaKtbaHBjM1/" },
  { id: "reel-04", title: "Reel 04", url: "https://www.instagram.com/reel/DbB21i6Bwen/" },
  { id: "reel-05", title: "Reel 05", url: "https://www.instagram.com/reel/DadMQsmuOzP/" },
  { id: "reel-06", title: "Reel 06", url: "https://www.instagram.com/reel/DbJkJ1Tt6KC/" },
  { id: "reel-07", title: "Reel 07", url: "https://www.instagram.com/reel/Da-1hnVguGQ/" },
  { id: "reel-08", title: "Reel 08", url: "https://www.instagram.com/reel/DcMlVUbu-Xo/" },
  { id: "reel-09", title: "Reel 09", url: "https://www.instagram.com/reel/DcY6UNdtW6D/" },
  { id: "reel-10", title: "Reel 10", url: "https://www.instagram.com/reel/Dems2JpNvyW/" },
  { id: "reel-11", title: "Reel 11", url: "https://www.instagram.com/reel/DYe9-H4O2wM/" },
] as const;

export const storyProjects = [
  {
    id: "story-01",
    title: "Destaque 01",
    url: "https://www.instagram.com/stories/highlights/17883522987673105/",
  },
  {
    id: "story-02",
    title: "Destaque 02",
    url: "https://www.instagram.com/stories/highlights/18106047908592731/",
  },
  {
    id: "story-03",
    title: "Destaque 03",
    url: "https://www.instagram.com/stories/highlights/18107491325373005/",
  },
] as const;
