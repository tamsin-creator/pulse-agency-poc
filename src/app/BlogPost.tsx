import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { fetchBlogPosts, contentfulConfigured, type CmsBlogPost } from "../lib/contentful";

function formatDate(d?: string) {
  if (!d) return "";
  return new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState<CmsBlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!contentfulConfigured) {
        setLoading(false);
        setNotFound(true);
        return;
      }
      const posts = await fetchBlogPosts();
      if (cancelled) return;
      const match = posts.find((p) => p.slug === slug);
      if (match) {
        setPost(match);
      } else {
        setNotFound(true);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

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
          <Link
            to="/blog"
            className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            <ArrowLeft size={12} /> All articles
          </Link>
        </div>
      </nav>

      <article className="pt-16">
        {loading && (
          <div className="max-w-3xl mx-auto px-6 py-24">
            <p className="text-muted-foreground text-sm">Loading…</p>
          </div>
        )}

        {!loading && notFound && (
          <div className="max-w-3xl mx-auto px-6 py-24">
            <p className="text-muted-foreground text-sm mb-4">
              {!contentfulConfigured
                ? "Contentful isn't configured yet — add your .env values to see live posts."
                : "That article couldn't be found."}
            </p>
            <Link to="/blog" className="text-primary text-sm underline">
              Back to all articles
            </Link>
          </div>
        )}

        {!loading && post && (
          <>
            {/* Header */}
            <div className="border-b border-border">
              <div className="max-w-3xl mx-auto px-6 py-16">
                {post.category && (
                  <span
                    className="text-xs tracking-widest uppercase text-primary mb-5 inline-block"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {post.category}
                  </span>
                )}
                <h1
                  className="text-3xl lg:text-5xl font-black text-foreground leading-tight tracking-tight mb-8"
                  style={{ fontFamily: "'Archivo Black', sans-serif" }}
                >
                  {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-6">
                  {post.author && (
                    <div className="flex items-center gap-3">
                      {post.authorImageUrl && (
                        <img
                          src={post.authorImageUrl}
                          alt={post.author}
                          className="w-10 h-10 object-cover grayscale"
                        />
                      )}
                      <div>
                        <div className="text-sm font-medium text-foreground">{post.author}</div>
                        {post.authorRole && (
                          <div
                            className="text-xs text-muted-foreground"
                            style={{ fontFamily: "'DM Mono', monospace" }}
                          >
                            {post.authorRole}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {post.publishDate && (
                    <div
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      <Calendar size={12} />
                      {formatDate(post.publishDate)}
                    </div>
                  )}
                  {post.readTime && (
                    <div
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      <Clock size={12} />
                      {post.readTime} read
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Featured image */}
            {post.featuredImageUrl && (
              <div className="max-w-5xl mx-auto px-6 mt-12">
                <div className="aspect-[16/9] overflow-hidden bg-secondary">
                  <img
                    src={post.featuredImageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="max-w-3xl mx-auto px-6 py-16">
              <div className="prose prose-neutral max-w-none text-foreground leading-relaxed">
                {post.body ? (
                  documentToReactComponents(post.body)
                ) : (
                  <p className="text-muted-foreground">{post.excerpt}</p>
                )}
              </div>
            </div>
          </>
        )}
      </article>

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
  );
}
