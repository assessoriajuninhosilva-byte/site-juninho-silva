import { getSupabase } from "./supabase";
import { identityProjects as fallbackIdentities } from "./site";

export type PortfolioCategory =
  | "identidades-visuais"
  | "logos"
  | "videos"
  | "posts";

export type PortfolioItem = {
  id: string;
  category: PortfolioCategory;
  title: string;
  description: string | null;
  image_url: string | null;
  video_url: string | null;
  embed_url: string | null;
  external_url: string | null;
  sort_order: number | null;
  published: boolean;
  created_at: string;
};

function sortItems(items: PortfolioItem[]) {
  return [...items].sort((a, b) => {
    const ao = a.sort_order ?? 0;
    const bo = b.sort_order ?? 0;
    if (ao !== bo) return ao - bo;
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
  });
}

export async function getPortfolioItems(
  category: PortfolioCategory
): Promise<PortfolioItem[]> {
  const supabase = getSupabase();
  if (!supabase) return fallbackFor(category);
  try {
    const { data, error } = await supabase
      .from("portfolio_items")
      .select(
        "id,category,title,description,image_url,video_url,embed_url,external_url,sort_order,published,created_at"
      )
      .eq("category", category)
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error || !data) return fallbackFor(category);
    return sortItems(data as PortfolioItem[]);
  } catch {
    return fallbackFor(category);
  }
}

function fallbackFor(category: PortfolioCategory): PortfolioItem[] {
  if (category !== "identidades-visuais") return [];
  const now = new Date().toISOString();
  return fallbackIdentities.map((p, i) => ({
    id: p.id,
    category: "identidades-visuais",
    title: p.label,
    description: null,
    image_url: null,
    video_url: null,
    embed_url: p.url,
    external_url: p.url,
    sort_order: i + 1,
    published: true,
    created_at: now,
  }));
}

export function safeEmbedUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    // Canva: canva.com/design/.../view -> allow embed param
    if (host === "canva.com") {
      if (!u.searchParams.has("embed")) u.searchParams.set("embed", "");
      return u.toString();
    }
    // canva.link short links: try adding embed (may redirect; still useful as iframe src attempt)
    if (host === "canva.link") {
      if (!u.searchParams.has("embed")) u.searchParams.set("embed", "");
      return u.toString();
    }
    // YouTube watch -> embed
    if (host === "youtube.com" || host === "m.youtube.com") {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.pathname.startsWith("/embed/")) return u.toString();
      return null;
    }
    if (host === "youtu.be") {
      const id = u.pathname.replace("/", "");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    // Vimeo
    if (host === "vimeo.com") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
    if (host === "player.vimeo.com") return u.toString();
    return null;
  } catch {
    return null;
  }
}
