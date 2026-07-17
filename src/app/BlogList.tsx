import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ArrowRight, Menu, X, Clock, Calendar } from "lucide-react";
import { fetchBlogPosts, contentfulConfigured, type CmsBlogPost } from "../lib/contentful";

const CATEGORIES = ["All", "Strategy", "Paid Media", "SEO", "Creative", "Analytics"];

const defaultPosts: CmsBlogPost[] = [
  {
    slug: "why-your-roas-is-a-lie",
    title: "Why Your ROAS is a Lie (And What to Measure Instead)",
    excerpt:
      "Platform-reported ROAS flatters your media buyer and misleads your CFO. Here's the attribution framework we use with every new client to find the truth.",
    category: "Analytics",
    author: "Tomás Reyes",
    authorRole: "Head of Analytics",
    publishDate: "2025-06-12",
    readTime: "8 min",
    featuredImageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format",
    authorImageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=48&h=48&fit=crop&auto=format",
    featured: true,
  },
  {
    slug: "creative-brief-that-doubled-win-rate",
    title: "The Creative Brief That Doubled Our Win Rate",
    excerpt:
      "Most creative briefs are graveyards of vague objectives. We redesigned ours around a single forcing function: the 'one truth' about the customer.",
    category: "Creative",
    author: "Priya Chandra",
    authorRole: "Creative Director",
    publishDate: "2025-05-28",
    readTime: "6 min",
    featuredImageUrl:
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&h=340&fit=crop&auto=format",
    authorImageUrl:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=40&h=40&fit=crop&auto=format",
  },
  {
    slug: "scaled-dtc-brand-2m-to-18m-arr",
    title: "How We Scaled a DTC Brand from $2M to $18M ARR in 14 Months",
    excerpt:
      "A detailed breakdown of the paid media + email + CRO flywheel we built for Meridian Apparel — including what failed in months 3 and 4.",
    category: "Paid Media",
    author: "Marcus Veil",
    authorRole: "Head of Paid Media",
    publishDate: "2025-05-14",
    readTime: "12 min",
    featuredImageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=340&fit=crop&auto=format",
    authorImageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&auto=format",
  },
  {
    slug: "brand-positioning-is-not-your-tagline",
    title: "Brand Positioning is Not Your Tagline",
    excerpt:
      "Positioning is a strategic choice about who you will not serve. Most brands avoid that choice and pay for it with undifferentiated messaging and commoditized pricing.",
    category: "Strategy",
    author: "Nadia Osei",
    authorRole: "CEO & Strategy Director",
    publishDate: "2025-04-30",
    readTime: "9 min",
    featuredImageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=340&fit=crop&auto=format",
    authorImageUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=40&h=40&fit=crop&auto=format",
  },
  {
    slug: "content-velocity-vs-content-depth",
    title: "Content Velocity vs. Content Depth: The SEO Debate is Over",
    excerpt:
      "We ran a 12-month experiment across three client verticals. The results surprised us. Here's what actually moves organic rankings in 2025.",
    category: "SEO",
    author: "Nadia Osei",
    authorRole: "CEO & Strategy Director",
    publishDate: "2025-04-11",
    readTime: "7 min",
    featuredImageUrl:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=340&fit=crop&auto=format",
    authorImageUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=40&h=40&fit=crop&auto=format",
  },
  {
    slug: "meta-ad-creative-framework",
    title: "The Meta Ad Creative Framework That Consistently Beats Control",
    excerpt:
      "Static vs. UGC vs. motion — stop debating format and start building a creative testing system. Our three-phase framework for finding your breakthrough unit.",
    category: "Paid Media",
    author: "Marcus Veil",
    authorRole: "Head of Paid Media",
    publishDate: "2025-03-27",
    readTime: "10 min",
    featuredImageUrl:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&h=340&fit=crop&auto=format",
    authorImageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&auto=format",
  },
];

function formatDate(d?: string) {
  if (!d) return "";
  return new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogList() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [posts, setPosts] = useState<CmsBlogPost[]>(defaultPosts);
  const [cmsSource, setCmsSource] = useState<"contentful" | "fallback">("fallback");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    if (!contentfulConfigured) return;
    let cancelled = false;
    (async () => {
      const data = await fetchBlogPosts();
      if (cancelled) return;
      if (data.length) {
        setPosts(data);
        setCmsSource("contentful");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const featured = posts.find((p) => p.featured) || posts[0];
  const filtered = posts
    .filter((p) => p.slug !== featured?.slug)
    .filter((p) => activeCategory === "All" || p.category === activeCategory);

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Link
            to="/"
            className="text-foreground tracking-widest text-xs uppercase"
            style={{ fontFamily: "'DM Mono', monospace", fontWeight: 500 }}
          >
            PULSE&nbsp;<span className="text-primary">AGENCY</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase text-muted-foreground">
            {["Services", "Work", "Studio", "Contact"].map((item) => (
              <Link
                key={item}
                to={`/#${item.toLowerCase()}`}
                className="hover:text-foreground transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
            <Link to="/blog" className="text-primary">
              Blog
            </Link>
          </div>
          <Link
            to="/#contact"
            className="hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors"
          >
            Start a project <ArrowRight size={12} />
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-foreground">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-background border-t border-border px-6 py-8 flex flex-col gap-6">
            {["Services", "Work", "Studio", "Contact"].map((item) => (
              <Link
                key={item}
                to={`/#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </Link>
            ))}
            <Link
              to="/blog"
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-widest uppercase text-foreground"
            >
              Blog
            </Link>
          </div>
        )}
      </nav>

      <div className="pt-16">
        {/* Header */}
        <div className="border-b border-border">
          <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div
                className="text-xs tracking-widest uppercase text-primary mb-5"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                The Pulse Journal
              </div>
              <h1
                className="text-5xl lg:text-7xl font-black text-foreground leading-[0.9] tracking-tight"
                style={{ fontFamily: "'Archivo Black', sans-serif" }}
              >
                Ideas that
                <br />
                move the
                <br />
                <span className="text-primary">needle.</span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-muted-foreground leading-relaxed text-base max-w-sm">
                Strategy, media, creative, and analytics — written by the practitioners
                who do the work, not content marketers who write about it.
              </p>
            </div>
          </div>
        </div>

        {/* Featured Post */}
        {featured && (
          <Link to={`/blog/${featured.slug}`} className="border-b border-border block">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
                <div className="relative overflow-hidden bg-secondary order-2 lg:order-1 min-h-[300px] lg:min-h-0 border-r border-border">
                  {featured.featuredImageUrl && (
                    <img
                      src={featured.featuredImageUrl}
                      alt={featured.title}
                      className="w-full h-full object-cover opacity-50 hover:opacity-70 transition-opacity duration-500 absolute inset-0"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/20" />
                  <div className="absolute top-6 left-6">
                    <span
                      className="bg-primary text-primary-foreground text-xs tracking-widest uppercase px-3 py-1"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      Featured
                    </span>
                  </div>
                </div>
                <div className="order-1 lg:order-2 flex flex-col justify-center p-8 lg:p-12">
                  {featured.category && (
                    <span
                      className="text-xs tracking-widest uppercase text-primary mb-4 inline-block"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {featured.category}
                    </span>
                  )}
                  <h2
                    className="text-2xl lg:text-3xl font-black text-foreground leading-tight mb-4"
                    style={{ fontFamily: "'Archivo Black', sans-serif" }}
                  >
                    {featured.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4 mb-8">
                    {featured.authorImageUrl && (
                      <img
                        src={featured.authorImageUrl}
                        alt={featured.author}
                        className="w-10 h-10 object-cover grayscale"
                      />
                    )}
                    <div>
                      <div className="text-sm font-medium text-foreground">{featured.author}</div>
                      <div
                        className="text-xs text-muted-foreground"
                        style={{ fontFamily: "'DM Mono', monospace" }}
                      >
                        {featured.authorRole}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 mb-8">
                    {featured.publishDate && (
                      <div
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                        style={{ fontFamily: "'DM Mono', monospace" }}
                      >
                        <Calendar size={12} />
                        {formatDate(featured.publishDate)}
                      </div>
                    )}
                    {featured.readTime && (
                      <div
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                        style={{ fontFamily: "'DM Mono', monospace" }}
                      >
                        <Clock size={12} />
                        {featured.readTime} read
                      </div>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-3 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors w-fit">
                    Read article <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Category Filter */}
        <div className="border-b border-border sticky top-16 z-40 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-0 overflow-x-auto">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs tracking-widest uppercase px-5 py-4 border-r border-border whitespace-nowrap transition-all duration-200 ${
                    activeCategory === cat
                      ? "text-primary bg-secondary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Post Grid */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground text-sm">
              No articles in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-border">
              {filtered.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="border-r border-b border-border group cursor-pointer flex flex-col"
                >
                  <div className="aspect-video overflow-hidden bg-secondary relative">
                    {post.featuredImageUrl && (
                      <img
                        src={post.featuredImageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                    {post.category && (
                      <span
                        className="absolute top-4 left-4 text-xs tracking-widest uppercase text-primary"
                        style={{ fontFamily: "'DM Mono', monospace" }}
                      >
                        {post.category}
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3
                      className="text-lg font-black text-foreground leading-tight mb-3 group-hover:text-primary transition-colors duration-200"
                      style={{ fontFamily: "'Archivo Black', sans-serif" }}
                    >
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                      <div className="flex items-center gap-3">
                        {post.authorImageUrl && (
                          <img
                            src={post.authorImageUrl}
                            alt={post.author}
                            className="w-8 h-8 object-cover grayscale"
                          />
                        )}
                        <div>
                          <div className="text-xs font-medium text-foreground">{post.author}</div>
                          <div
                            className="text-xs text-muted-foreground"
                            style={{ fontFamily: "'DM Mono', monospace" }}
                          >
                            {formatDate(post.publishDate)}
                          </div>
                        </div>
                      </div>
                      {post.readTime && (
                        <div
                          className="flex items-center gap-1.5 text-xs text-muted-foreground"
                          style={{ fontFamily: "'DM Mono', monospace" }}
                        >
                          <Clock size={11} />
                          {post.readTime}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* CMS status badge (matches the pattern used on the homepage) */}
        <div className="max-w-7xl mx-auto px-6 pb-6">
          <span
            className="text-xs text-muted-foreground"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {cmsSource === "contentful"
              ? "Content: live from Contentful"
              : "Content: fallback (Contentful not connected)"}
          </span>
        </div>

        {/* Footer */}
        <footer className="border-t border-border">
          <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div
              className="text-xs tracking-widest uppercase text-foreground"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              PULSE&nbsp;<span className="text-primary">AGENCY</span>
            </div>
            <div
              className="text-xs text-muted-foreground"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              © 2025 Pulse Agency
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
