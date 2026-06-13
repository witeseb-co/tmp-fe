/**
 * Strapi REST client for the news content that used to live in
 * features/news/constants.ts. Articles are served by the `be` Strapi app and
 * fetched server-side from the App Router page wrappers.
 */

// Fetches run server-side, so prefer a runtime-only var (STRAPI_URL) that is
// NOT inlined at build time — lets the backend URL be set after the FE build,
// avoiding a build-order dependency between the two App Platform apps.
export const STRAPI_URL =
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  "http://localhost:1337";

export type NewsCategory = "event" | "press-release";

export type NewsImage = {
  url: string;
  width: number;
  height: number;
};

export type NewsItem = {
  slug: string;
  heading: string;
  description: string | null;
  image: NewsImage | null;
};

// Strapi v5 flattens attributes onto the entity (no nested `attributes`).
type StrapiArticle = {
  slug: string;
  title: string;
  description: string | null;
  image: { url: string; width: number; height: number } | null;
};

const toAbsolute = (url: string) =>
  url.startsWith("http") ? url : `${STRAPI_URL}${url}`;

const mapArticle = (a: StrapiArticle): NewsItem => ({
  slug: a.slug,
  heading: a.title,
  description: a.description,
  image: a.image
    ? { url: toAbsolute(a.image.url), width: a.image.width, height: a.image.height }
    : null,
});

const buildUrl = (params: Record<string, string>) => {
  const search = new URLSearchParams({
    "populate": "image",
    "sort": "order:asc",
    "pagination[pageSize]": "100",
    ...params,
  });
  return `${STRAPI_URL}/api/articles?${search.toString()}`;
};

/** All articles in a category, ordered, mapped to the legacy NewsItem shape. */
export async function getArticles(category: NewsCategory): Promise<NewsItem[]> {
  const res = await fetch(buildUrl({ "filters[category][$eq]": category }), {
    next: { revalidate: 60 },
  }).catch(() => null);
  // Degrade gracefully: if Strapi is unreachable (e.g. during a deploy before
  // the backend is up), render an empty list rather than crashing the page.
  if (!res || !res.ok) return [];
  const json = await res.json();
  return (json.data as StrapiArticle[]).map(mapArticle);
}

/** A single article by category + slug, or null if not found. */
export async function getArticle(
  category: NewsCategory,
  slug: string
): Promise<NewsItem | null> {
  const res = await fetch(
    buildUrl({
      "filters[category][$eq]": category,
      "filters[slug][$eq]": slug,
      "pagination[pageSize]": "1",
    }),
    { next: { revalidate: 60 } }
  ).catch(() => null);
  if (!res || !res.ok) return null;
  const json = await res.json();
  const first = (json.data as StrapiArticle[])[0];
  return first ? mapArticle(first) : null;
}

export type HeroBanner = {
  alt: string;
  image: NewsImage | null;
};

type StrapiHeroBanner = {
  alt: string | null;
  image: { url: string; width: number; height: number } | null;
};

/** Home hero slider images, ordered. Empty array if Strapi is unreachable. */
export async function getHeroBanners(): Promise<HeroBanner[]> {
  const res = await fetch(
    `${STRAPI_URL}/api/hero-banners?populate=image&sort=order:asc&pagination[pageSize]=100`,
    { next: { revalidate: 60 } }
  ).catch(() => null);
  if (!res || !res.ok) return [];
  const json = await res.json();
  return (json.data as StrapiHeroBanner[]).map((b) => ({
    alt: b.alt ?? "",
    image: b.image
      ? { url: toAbsolute(b.image.url), width: b.image.width, height: b.image.height }
      : null,
  }));
}
