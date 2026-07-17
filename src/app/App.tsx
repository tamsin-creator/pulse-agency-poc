import { useState } from "react";
import { ArrowRight, Menu, X, ChevronDown, Clock, Calendar } from "lucide-react";

/* ─── Data ─────────────────────────────────────────── */

const services = [
  { num: "01", title: "Brand Strategy", desc: "We architect brand identities that cut through noise — positioning, voice, and visual systems built to scale." },
  { num: "02", title: "Paid Media", desc: "Meta, Google, TikTok, programmatic. Full-funnel media buying with creative that converts." },
  { num: "03", title: "SEO & Content", desc: "Organic authority through editorial content strategies and technical SEO that compounds over time." },
  { num: "04", title: "Creative Production", desc: "Motion, stills, copy. In-house creative studio that moves at the speed of performance." },
  { num: "05", title: "Analytics & CRO", desc: "Data infrastructure, attribution modeling, and conversion rate optimization that turns traffic into revenue." },
  { num: "06", title: "Email & CRM", desc: "Lifecycle marketing programs, segmentation, and automation that retain customers and drive LTV." },
];

const cases = [
  { client: "Meridian Apparel", category: "Paid Media / Creative", result: "+340% ROAS", year: "2024", img: "photo-1558618666-fcd25c85cd64" },
  { client: "Foxglove Health", category: "SEO / Content", result: "4.2M organic sessions", year: "2023", img: "photo-1576091160399-112ba8d25d1d" },
  { client: "Archway Capital", category: "Brand Strategy / CRO", result: "+68% lead conversion", year: "2024", img: "photo-1611532736597-de2d4265fba3" },
];

const team = [
  { name: "Nadia Osei", role: "CEO & Strategy Director", img: "photo-1580489944761-15a19d654956" },
  { name: "Marcus Veil", role: "Head of Paid Media", img: "photo-1507003211169-0a1dd7228f2d" },
  { name: "Priya Chandra", role: "Creative Director", img: "photo-1573497019940-1c28c88b4f3e" },
  { name: "Tomás Reyes", role: "Head of Analytics", img: "photo-1500648767791-00dcc994a43e" },
];

const stats = [
  { value: "$480M+", label: "Media managed" },
  { value: "120+", label: "Brands grown" },
  { value: "9.2x", label: "Average ROAS" },
  { value: "2015", label: "Founded" },
];

const CATEGORIES = ["All", "Strategy", "Paid Media", "SEO", "Creative", "Analytics"];

const posts = [
  {
    id: 1,
    title: "Why Your ROAS is a Lie (And What to Measure Instead)",
    excerpt: "Platform-reported ROAS flatters your media buyer and misleads your CFO. Here's the attribution framework we use with every new client to find the truth.",
    category: "Analytics",
    author: "Tomás Reyes",
    authorRole: "Head of Analytics",
    date: "Jun 12, 2025",
    readTime: "8 min",
    img: "photo-1551288049-bebda4e38f71",
    featured: true,
    authorImg: "photo-1500648767791-00dcc994a43e",
  },
  {
    id: 2,
    title: "The Creative Brief That Doubled Our Win Rate",
    excerpt: "Most creative briefs are graveyards of vague objectives. We redesigned ours around a single forcing function: the 'one truth' about the customer.",
    category: "Creative",
    author: "Priya Chandra",
    authorRole: "Creative Director",
    date: "May 28, 2025",
    readTime: "6 min",
    img: "photo-1542744094-3a31f272c490",
    featured: false,
    authorImg: "photo-1573497019940-1c28c88b4f3e",
  },
  {
    id: 3,
    title: "How We Scaled a DTC Brand from $2M to $18M ARR in 14 Months",
    excerpt: "A detailed breakdown of the paid media + email + CRO flywheel we built for Meridian Apparel — including what failed in months 3 and 4.",
    category: "Paid Media",
    author: "Marcus Veil",
    authorRole: "Head of Paid Media",
    date: "May 14, 2025",
    readTime: "12 min",
    img: "photo-1558618666-fcd25c85cd64",
    featured: false,
    authorImg: "photo-1507003211169-0a1dd7228f2d",
  },
  {
    id: 4,
    title: "Brand Positioning is Not Your Tagline",
    excerpt: "Positioning is a strategic choice about who you will not serve. Most brands avoid that choice and pay for it with undifferentiated messaging and commoditized pricing.",
    category: "Strategy",
    author: "Nadia Osei",
    authorRole: "CEO & Strategy Director",
    date: "Apr 30, 2025",
    readTime: "9 min",
    img: "photo-1497366216548-37526070297c",
    featured: false,
    authorImg: "photo-1580489944761-15a19d654956",
  },
  {
    id: 5,
    title: "Content Velocity vs. Content Depth: The SEO Debate is Over",
    excerpt: "We ran a 12-month experiment across three client verticals. The results surprised us. Here's what actually moves organic rankings in 2025.",
    category: "SEO",
    author: "Nadia Osei",
    authorRole: "CEO & Strategy Director",
    date: "Apr 11, 2025",
    readTime: "7 min",
    img: "photo-1432888498266-38ffec3eaf0a",
    featured: false,
    authorImg: "photo-1580489944761-15a19d654956",
  },
  {
    id: 6,
    title: "The Meta Ad Creative Framework That Consistently Beats Control",
    excerpt: "Static vs. UGC vs. motion — stop debating format and start building a creative testing system. Our three-phase framework for finding your breakthrough unit.",
    category: "Paid Media",
    author: "Marcus Veil",
    authorRole: "Head of Paid Media",
    date: "Mar 27, 2025",
    readTime: "10 min",
    img: "photo-1611162617213-7d7a39e9b1d7",
    featured: false,
    authorImg: "photo-1507003211169-0a1dd7228f2d",
  },
  {
    id: 7,
    title: "CRO Is Not Button Color. Here's What It Actually Is.",
    excerpt: "Conversion rate optimization done right is customer research operationalized into design decisions. A framework for teams who want results, not Dribbble shots.",
    category: "Analytics",
    author: "Tomás Reyes",
    authorRole: "Head of Analytics",
    date: "Mar 10, 2025",
    readTime: "11 min",
    img: "photo-1460925895917-afdab827c52f",
    featured: false,
    authorImg: "photo-1500648767791-00dcc994a43e",
  },
];

/* ─── Nav ───────────────────────────────────────────── */

function Nav({ activePage, setActivePage }: { activePage: string; setActivePage: (p: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <button
          onClick={() => setActivePage("home")}
          className="text-foreground tracking-widest text-xs uppercase"
          style={{ fontFamily: "'DM Mono', monospace", fontWeight: 500 }}
        >
          PULSE&nbsp;<span className="text-primary">AGENCY</span>
        </button>
        <div className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase text-muted-foreground">
          {["Services", "Work", "Studio", "Blog", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => item === "Blog" ? setActivePage("blog") : setActivePage("home")}
              className={`hover:text-foreground transition-colors duration-200 ${activePage === "blog" && item === "Blog" ? "text-primary" : ""}`}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          onClick={() => setActivePage("home")}
          className="hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors"
        >
          Start a project <ArrowRight size={12} />
        </button>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-foreground">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-8 flex flex-col gap-6">
          {["Services", "Work", "Studio", "Blog", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => { item === "Blog" ? setActivePage("blog") : setActivePage("home"); setMenuOpen(false); }}
              className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors text-left"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ─── Blog Page ─────────────────────────────────────── */

function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = posts.find((p) => p.featured)!;
  const filtered = posts
    .filter((p) => !p.featured)
    .filter((p) => activeCategory === "All" || p.category === activeCategory);

  return (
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
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
            {/* Image */}
            <div className="relative overflow-hidden bg-secondary order-2 lg:order-1 min-h-[300px] lg:min-h-0 border-r border-border">
              <img
                src={`https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format`}
                alt={featured.title}
                className="w-full h-full object-cover opacity-50 hover:opacity-70 transition-opacity duration-500 absolute inset-0"
              />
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
            {/* Content */}
            <div className="order-1 lg:order-2 flex flex-col justify-center p-8 lg:p-12">
              <span
                className="text-xs tracking-widest uppercase text-primary mb-4 inline-block"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {featured.category}
              </span>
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
                <img
                  src={`https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=48&h=48&fit=crop&auto=format`}
                  alt={featured.author}
                  className="w-10 h-10 object-cover grayscale"
                />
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
                <div className="flex items-center gap-2 text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
                  <Calendar size={12} />
                  {featured.date}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
                  <Clock size={12} />
                  {featured.readTime} read
                </div>
              </div>
              <button className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-3 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors w-fit">
                Read article <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="border-b border-border sticky top-16 z-40 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide">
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
              <article
                key={post.id}
                className="border-r border-b border-border group cursor-pointer flex flex-col"
              >
                {/* Image */}
                <div className="aspect-video overflow-hidden bg-secondary relative">
                  <img
                    src={`https://images.unsplash.com/photo-${post.img}?w=600&h=340&fit=crop&auto=format`}
                    alt={post.title}
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                  <span
                    className="absolute top-4 left-4 text-xs tracking-widest uppercase text-primary"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {post.category}
                  </span>
                </div>

                {/* Content */}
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
                      <img
                        src={`https://images.unsplash.com/photo-${post.authorImg}?w=40&h=40&fit=crop&auto=format`}
                        alt={post.author}
                        className="w-8 h-8 object-cover grayscale"
                      />
                      <div>
                        <div className="text-xs font-medium text-foreground">{post.author}</div>
                        <div
                          className="text-xs text-muted-foreground"
                          style={{ fontFamily: "'DM Mono', monospace" }}
                        >
                          {post.date}
                        </div>
                      </div>
                    </div>
                    <div
                      className="flex items-center gap-1.5 text-xs text-muted-foreground"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      <Clock size={11} />
                      {post.readTime}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load more */}
        {filtered.length > 0 && (
          <div className="flex justify-center mt-12">
            <button className="inline-flex items-center gap-3 border border-border text-muted-foreground px-8 py-4 text-xs tracking-widest uppercase hover:border-primary hover:text-foreground transition-all duration-200">
              Load more articles <ChevronDown size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Newsletter CTA */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div
              className="text-xs tracking-widest uppercase text-primary mb-4"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              The Pulse Brief
            </div>
            <h2
              className="text-4xl lg:text-5xl font-black text-foreground leading-[0.9] mb-4"
              style={{ fontFamily: "'Archivo Black', sans-serif" }}
            >
              Get the ideas
              <br />
              before the
              <br />
              <span className="text-primary">competition.</span>
            </h2>
          </div>
          <div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Every two weeks: one strategy framework, one case study breakdown, one
              tool worth your time. No filler. 4,200 marketers already read it.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-0"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-secondary border border-border px-4 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-6 py-4 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors whitespace-nowrap inline-flex items-center gap-2 border border-primary"
              >
                Subscribe <ArrowRight size={12} />
              </button>
            </form>
            <p
              className="text-xs text-muted-foreground mt-3"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="text-xs tracking-widest uppercase text-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
            PULSE&nbsp;<span className="text-primary">AGENCY</span>
          </div>
          <div className="flex flex-wrap gap-8 text-xs tracking-widest uppercase text-muted-foreground">
            {["Services", "Work", "Studio", "Blog", "Contact"].map((item) => (
              <a key={item} href="#" className="hover:text-foreground transition-colors">{item}</a>
            ))}
          </div>
          <div className="text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
            © 2025 Pulse Agency
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ─── Home Page ─────────────────────────────────────── */

function HomePage({ setActivePage }: { setActivePage: (p: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(null);

  return (
    <div className="pt-16">
      {/* HERO */}
      <section className="min-h-[calc(100vh-4rem)] flex flex-col">
        <div className="flex-1 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-0 w-full">
          <div className="lg:col-span-8 border-r border-border flex flex-col justify-end py-20 pr-0 lg:pr-16">
            <div className="text-xs tracking-widest uppercase text-primary mb-8" style={{ fontFamily: "'DM Mono', monospace" }}>
              Digital Marketing Agency — Est. 2015
            </div>
            <h1
              className="text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-black text-foreground mb-10 tracking-tight"
              style={{ fontFamily: "'Archivo Black', sans-serif" }}
            >
              We make<br />
              <span className="text-primary">brands</span><br />
              impossible<br />
              to ignore.
            </h1>
            <p className="text-muted-foreground max-w-md leading-relaxed mb-12 text-base">
              Performance-obsessed creative shop driving measurable growth for DTC, fintech, and healthcare brands.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-4 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-all duration-200">
                View our work <ArrowRight size={14} />
              </button>
              <button
                onClick={() => setActivePage("blog")}
                className="inline-flex items-center gap-3 border border-border text-foreground px-6 py-4 text-xs tracking-widest uppercase hover:border-primary transition-all duration-200"
              >
                Read our journal <ArrowRight size={14} />
              </button>
            </div>
          </div>
          <div className="lg:col-span-4 relative overflow-hidden min-h-[400px] lg:min-h-0">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=900&fit=crop&auto=format"
              alt="Team collaboration"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-8 left-6 right-6">
              <div className="text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'DM Mono', monospace" }}>
                Currently accepting
              </div>
              <div className="text-foreground text-sm">Q3 2025 engagements</div>
            </div>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={i} className={`py-8 px-6 ${i < stats.length - 1 ? "border-r border-border" : ""}`}>
                <div className="text-2xl font-black text-primary mb-1" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{s.value}</div>
                <div className="text-xs tracking-widest uppercase text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">
            <div className="lg:col-span-4">
              <div className="text-xs tracking-widest uppercase text-primary mb-4" style={{ fontFamily: "'DM Mono', monospace" }}>What we do</div>
              <h2 className="text-4xl lg:text-5xl font-black text-foreground leading-tight" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
                Full-stack<br />growth<br />services.
              </h2>
            </div>
            <div className="lg:col-span-8 flex items-end">
              <p className="text-muted-foreground leading-relaxed max-w-xl">
                We don&apos;t do half-measures. From brand architecture to performance creative to attribution infrastructure.
              </p>
            </div>
          </div>
          <div className="border-t border-border">
            {services.map((s, i) => (
              <div key={i} className="border-b border-border group cursor-pointer" onMouseEnter={() => setActiveService(i)} onMouseLeave={() => setActiveService(null)}>
                <div className="grid grid-cols-12 items-center py-6 gap-4 transition-all duration-200">
                  <div className="col-span-1 text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>{s.num}</div>
                  <div className={`col-span-4 text-xl font-black transition-colors duration-200 ${activeService === i ? "text-primary" : "text-foreground"}`} style={{ fontFamily: "'Archivo Black', sans-serif" }}>{s.title}</div>
                  <div className="col-span-6 text-muted-foreground text-sm leading-relaxed hidden md:block">{activeService === i ? s.desc : ""}</div>
                  <div className="col-span-1 flex justify-end">
                    <ArrowRight size={16} className={`transition-all duration-200 ${activeService === i ? "text-primary translate-x-1" : "text-muted-foreground"}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="text-xs tracking-widest uppercase text-primary mb-4" style={{ fontFamily: "'DM Mono', monospace" }}>Selected work</div>
              <h2 className="text-4xl lg:text-5xl font-black text-foreground leading-tight" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
                Results that<br />speak for<br />themselves.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border">
            {cases.map((c, i) => (
              <div key={i} className={`group relative overflow-hidden ${i < cases.length - 1 ? "border-r-0 md:border-r border-b md:border-b-0 border-border" : ""}`}>
                <div className="aspect-[3/4] relative overflow-hidden bg-secondary">
                  <img
                    src={`https://images.unsplash.com/photo-${c.img}?w=500&h=700&fit=crop&auto=format`}
                    alt={c.client}
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="text-xs tracking-widest uppercase text-muted-foreground mb-2" style={{ fontFamily: "'DM Mono', monospace" }}>{c.category} — {c.year}</div>
                    <div className="text-lg font-black text-foreground mb-3" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{c.client}</div>
                    <div className="text-primary text-2xl font-black" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{c.result}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="text-xs tracking-widest uppercase text-primary mb-4" style={{ fontFamily: "'DM Mono', monospace" }}>The Pulse Journal</div>
              <h2 className="text-4xl lg:text-5xl font-black text-foreground leading-tight" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
                Latest<br />thinking.
              </h2>
            </div>
            <button
              onClick={() => setActivePage("blog")}
              className="hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
            >
              All articles <ArrowRight size={12} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-l border-t border-border">
            {posts.slice(0, 3).map((post) => (
              <article
                key={post.id}
                onClick={() => setActivePage("blog")}
                className="border-r border-b border-border group cursor-pointer flex flex-col"
              >
                <div className="aspect-video overflow-hidden bg-secondary relative">
                  <img
                    src={`https://images.unsplash.com/photo-${post.img}?w=600&h=340&fit=crop&auto=format`}
                    alt={post.title}
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                  />
                  <span className="absolute top-4 left-4 text-xs tracking-widest uppercase text-primary" style={{ fontFamily: "'DM Mono', monospace" }}>{post.category}</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-black text-foreground leading-tight mb-3 group-hover:text-primary transition-colors duration-200" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground pt-4 border-t border-border" style={{ fontFamily: "'DM Mono', monospace" }}>
                    <Clock size={11} /> {post.readTime} · {post.date}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">
            <div className="lg:col-span-5">
              <div className="text-xs tracking-widets uppercase text-primary mb-4" style={{ fontFamily: "'DM Mono', monospace" }}>The studio</div>
              <h2 className="text-4xl lg:text-5xl font-black text-foreground leading-tight" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
                A team of<br />obsessives.
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-muted-foreground leading-relaxed">
                Thirty-two specialists across strategy, creative, media, and tech. Ex-agency, ex-brand, ex-startup. We think like founders because half of us were founders.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-border">
            {team.map((member, i) => (
              <div key={i} className={`group overflow-hidden ${i < team.length - 1 ? "border-r border-border" : ""}`}>
                <div className="aspect-square relative overflow-hidden bg-secondary">
                  <img
                    src={`https://images.unsplash.com/photo-${member.img}?w=400&h=400&fit=crop&auto=format`}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                </div>
                <div className="p-4 border-t border-border">
                  <div className="text-sm font-black text-foreground" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{member.name}</div>
                  <div className="text-xs text-muted-foreground mt-1" style={{ fontFamily: "'DM Mono', monospace" }}>{member.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <div className="text-xs tracking-widest uppercase text-primary mb-6" style={{ fontFamily: "'DM Mono', monospace" }}>Start a project</div>
            <h2 className="text-5xl lg:text-6xl font-black text-foreground leading-[0.9] mb-8" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
              Ready to grow?<br /><span className="text-primary">Let&apos;s talk.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              We take on 4–6 new clients per quarter. Tell us about your brand and what growth looks like for you.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Name</label>
                  <input type="text" placeholder="Your name" className="w-full bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Company</label>
                  <input type="text" placeholder="Brand name" className="w-full bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Email</label>
                <input type="email" placeholder="you@brand.com" className="w-full bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Budget range</label>
                <select className="w-full bg-secondary border border-border px-4 py-3 text-sm text-muted-foreground focus:outline-none focus:border-primary transition-colors appearance-none">
                  <option value="">Select range</option>
                  <option>$10k – $25k / mo</option>
                  <option>$25k – $75k / mo</option>
                  <option>$75k+ / mo</option>
                </select>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Tell us about your goals</label>
                <textarea rows={4} placeholder="What are you trying to achieve in the next 12 months?" className="w-full bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none" />
              </div>
              <button type="submit" className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-6 py-4 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors w-full mt-2">
                Submit inquiry <ArrowRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="text-xs tracking-widest uppercase text-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
            PULSE&nbsp;<span className="text-primary">AGENCY</span>
          </div>
          <div className="flex flex-wrap gap-8 text-xs tracking-widest uppercase text-muted-foreground">
            {["Services", "Work", "Studio", "Blog", "Privacy"].map((item) => (
              <button key={item} onClick={() => item === "Blog" ? setActivePage("blog") : null} className="hover:text-foreground transition-colors">{item}</button>
            ))}
          </div>
          <div className="text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>© 2025 Pulse Agency</div>
        </div>
      </footer>
    </div>
  );
}

/* ─── App Shell ─────────────────────────────────────── */

export default function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Nav activePage={activePage} setActivePage={setActivePage} />
      {activePage === "blog" ? (
        <BlogPage />
      ) : (
        <HomePage setActivePage={setActivePage} />
      )}
    </div>
  );
}
