// Minimal Contentful Content Delivery API client.
// Reads space/token from Vite env vars — see .env.example.
// Every function falls back to `null`/`[]` on any failure so the
// wireframe keeps working with its original hardcoded content if
// Contentful isn't configured yet or a fetch fails.

const SPACE_ID = import.meta.env.VITE_CONTENTFUL_SPACE_ID as string | undefined;
const ACCESS_TOKEN = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN as string | undefined;
const ENVIRONMENT = (import.meta.env.VITE_CONTENTFUL_ENVIRONMENT as string) || "master";

const isConfigured = Boolean(SPACE_ID && ACCESS_TOKEN);

function baseUrl() {
  return `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/${ENVIRONMENT}`;
}

async function getEntries(contentType: string) {
  if (!isConfigured) return [];
  try {
    const res = await fetch(
      `${baseUrl()}/entries?content_type=${contentType}&access_token=${ACCESS_TOKEN}&include=0`
    );
    if (!res.ok) {
      console.warn(`Contentful: ${contentType} returned ${res.status}, using fallback content`);
      return [];
    }
    const data = await res.json();
    return (data.items || []).map((item: any) => item.fields);
  } catch (err) {
    console.warn(`Contentful: failed to fetch ${contentType}, using fallback content`, err);
    return [];
  }
}

export type CmsHero = {
  eyebrow?: string;
  headline?: string;
  highlightWord?: string;
  description?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
};

export type CmsService = {
  number?: string;
  title?: string;
  description?: string;
};

export type CmsCaseStudy = {
  client?: string;
  category?: string;
  result?: string;
  year?: string;
  imageUrl?: string;
};

export async function fetchHero(): Promise<CmsHero | null> {
  const items = await getEntries("hero");
  return items[0] || null;
}

export async function fetchServices(): Promise<CmsService[]> {
  return getEntries("service");
}

export async function fetchCaseStudies(): Promise<CmsCaseStudy[]> {
  return getEntries("caseStudy");
}

export type CmsBlogPost = {
  title?: string;
  slug?: string;
  excerpt?: string;
  body?: any; // Contentful rich text document (JSON)
  featuredImageUrl?: string;
  publishDate?: string;
  author?: string;
  authorRole?: string;
  authorImageUrl?: string;
  category?: string;
  readTime?: string;
  featured?: boolean;
};

export async function fetchBlogPosts(): Promise<CmsBlogPost[]> {
  const posts = await getEntries("blogPost");
  // Newest first, based on publishDate
  return posts.sort((a: CmsBlogPost, b: CmsBlogPost) => {
    const dateA = a.publishDate ? new Date(a.publishDate).getTime() : 0;
    const dateB = b.publishDate ? new Date(b.publishDate).getTime() : 0;
    return dateB - dateA;
  });
}

export const contentfulConfigured = isConfigured;
