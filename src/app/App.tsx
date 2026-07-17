import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ArrowRight, Menu, X, ChevronDown } from "lucide-react";
import {
  fetchHero,
  fetchServices,
  fetchCaseStudies,
  fetchBlogPosts,
  contentfulConfigured,
  type CmsHero,
  type CmsBlogPost,
} from "../lib/contentful";

const defaultHero = {
  eyebrow: "Digital Marketing Agency — Est. 2015",
  headline: "We make",
  highlightWord: "brands",
  description:
    "Performance-obsessed creative shop driving measurable growth for DTC, fintech, and healthcare brands. Strategy, media, creative — fully integrated.",
  primaryCtaLabel: "View our work",
  secondaryCtaLabel: "Our services",
};

const defaultServices = [
  {
    num: "01",
    title: "Brand Strategy",
    desc: "We architect brand identities that cut through noise — positioning, voice, and visual systems built to scale.",
  },
  {
    num: "02",
    title: "Paid Media",
    desc: "Meta, Google, TikTok, programmatic. Full-funnel media buying with creative that converts.",
  },
  {
    num: "03",
    title: "SEO & Content",
    desc: "Organic authority through editorial content strategies and technical SEO that compounds over time.",
  },
  {
    num: "04",
    title: "Creative Production",
    desc: "Motion, stills, copy. In-house creative studio that moves at the speed of performance.",
  },
  {
    num: "05",
    title: "Analytics & CRO",
    desc: "Data infrastructure, attribution modeling, and conversion rate optimization that turns traffic into revenue.",
  },
  {
    num: "06",
    title: "Email & CRM",
    desc: "Lifecycle marketing programs, segmentation, and automation that retain customers and drive LTV.",
  },
];

const defaultCases = [
  {
    client: "Meridian Apparel",
    category: "Paid Media / Creative",
    result: "+340% ROAS",
    year: "2024",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=700&fit=crop&auto=format",
  },
  {
    client: "Foxglove Health",
    category: "SEO / Content",
    result: "4.2M organic sessions",
    year: "2023",
    imageUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&h=700&fit=crop&auto=format",
  },
  {
    client: "Archway Capital",
    category: "Brand Strategy / CRO",
    result: "+68% lead conversion",
    year: "2024",
    imageUrl:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&h=700&fit=crop&auto=format",
  },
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

const defaultPreviewPosts: CmsBlogPost[] = [
  {
    slug: "why-your-roas-is-a-lie",
    title: "Why Your ROAS is a Lie (And What to Measure Instead)",
    excerpt:
      "Platform-reported ROAS flatters your media buyer and misleads your CFO. Here's the attribution framework we use with every new client.",
    category: "Analytics",
    featuredImageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop&auto=format",
  },
  {
    slug: "creative-brief-that-doubled-win-rate",
    title: "The Creative Brief That Doubled Our Win Rate",
    excerpt:
      "Most creative briefs are graveyards of vague objectives. We redesigned ours around a single forcing function.",
    category: "Creative",
    featuredImageUrl:
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&h=340&fit=crop&auto=format",
  },
  {
    slug: "scaled-dtc-brand-2m-to-18m-arr",
    title: "How We Scaled a DTC Brand from $2M to $18M ARR in 14 Months",
    excerpt:
      "A detailed breakdown of the paid media + email + CRO flywheel we built for Meridian Apparel.",
    category: "Paid Media",
    featuredImageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=340&fit=crop&auto=format",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(null);

  const [hero, setHero] = useState<CmsHero>(defaultHero);
  const [services, setServices] = useState(defaultServices);
  const [cases, setCases] = useState(defaultCases);
  const [previewPosts, setPreviewPosts] = useState<CmsBlogPost[]>(defaultPreviewPosts);
  const [cmsSource, setCmsSource] = useState<"contentful" | "fallback">(
    "fallback"
  );

  useEffect(() => {
    if (!contentfulConfigured) return;

    let cancelled = false;

    (async () => {
      const [heroData, serviceData, caseData, blogData] = await Promise.all([
        fetchHero(),
        fetchServices(),
        fetchCaseStudies(),
        fetchBlogPosts(),
      ]);
      if (cancelled) return;

      if (heroData) setHero({ ...defaultHero, ...heroData });
      if (serviceData.length) {
        setServices(
          serviceData.map((s) => ({
            num: s.number || "",
            title: s.title || "",
            desc: s.description || "",
          }))
        );
      }
      if (caseData.length) {
        setCases(
          caseData.map((c) => ({
            client: c.client || "",
            category: c.category || "",
            result: c.result || "",
            year: c.year || "",
            imageUrl: c.imageUrl || "",
          }))
        );
      }
      if (blogData.length) {
        setPreviewPosts(blogData.slice(0, 3));
      }
      if (heroData || serviceData.length || caseData.length || blogData.length) {
        setCmsSource("contentful");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <a
            href="#"
            className="text-foreground tracking-widest text-xs uppercase"
            style={{ fontFamily: "'DM Mono', monospace", fontWeight: 500 }}
          >
            PULSE&nbsp;<span className="text-primary">AGENCY</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase text-muted-foreground">
            {["Services", "Work", "Studio", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-foreground transition-colors duration-200"
              >
                {item}
              </a>
            ))}
            <Link to="/blog" className="hover:text-foreground transition-colors duration-200">
              Blog
            </Link>
          </div>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors"
          >
            Start a project <ArrowRight size={12} />
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-foreground"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-background border-t border-border px-6 py-8 flex flex-col gap-6">
            {["Services", "Work", "Studio", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
            <Link
              to="/blog"
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Blog
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-3 text-xs tracking-widest uppercase font-medium w-fit"
            >
              Start a project <ArrowRight size={12} />
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-16 min-h-screen flex flex-col">
        <div className="flex-1 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-0 w-full">
          {/* Left column */}
          <div className="lg:col-span-8 border-r border-border flex flex-col justify-end py-20 pr-0 lg:pr-16">
            <div
              className="text-xs tracking-widest uppercase text-primary mb-8"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {hero.eyebrow}
            </div>
            <h1
              className="text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-black text-foreground mb-10 tracking-tight"
              style={{ fontFamily: "'Archivo Black', sans-serif" }}
            >
              {hero.headline}
              <br />
              <span className="text-primary">{hero.highlightWord}</span>
              <br />
              impossible
              <br />
              to ignore.
            </h1>
            <p className="text-muted-foreground max-w-md leading-relaxed mb-12 text-base">
              {hero.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-4 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-all duration-200"
              >
                {hero.primaryCtaLabel} <ArrowRight size={14} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-3 border border-border text-foreground px-6 py-4 text-xs tracking-widest uppercase hover:border-primary transition-all duration-200"
              >
                {hero.secondaryCtaLabel} <ChevronDown size={14} />
              </a>
            </div>
          </div>

          {/* Right column — hero image */}
          <div className="lg:col-span-4 relative overflow-hidden min-h-[400px] lg:min-h-0">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=900&fit=crop&auto=format"
              alt="Team collaboration in a modern studio"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-8 left-6 right-6">
              <div
                className="text-xs tracking-widest uppercase text-muted-foreground mb-2"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                Currently accepting
              </div>
              <div className="text-foreground text-sm">
                Q3 2025 engagements
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="border-t border-border">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={i}
                className={`py-8 px-6 ${i < stats.length - 1 ? "border-r border-border" : ""}`}
              >
                <div
                  className="text-2xl font-black text-primary mb-1"
                  style={{ fontFamily: "'Archivo Black', sans-serif" }}
                >
                  {s.value}
                </div>
                <div className="text-xs tracking-widest uppercase text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">
            <div className="lg:col-span-4">
              <div
                className="text-xs tracking-widest uppercase text-primary mb-4"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                What we do
              </div>
              <h2
                className="text-4xl lg:text-5xl font-black text-foreground leading-tight"
                style={{ fontFamily: "'Archivo Black', sans-serif" }}
              >
                Full-stack
                <br />
                growth
                <br />
                services.
              </h2>
            </div>
            <div className="lg:col-span-8 flex items-end">
              <p className="text-muted-foreground leading-relaxed max-w-xl">
                We don&apos;t do half-measures. From brand architecture to
                performance creative to attribution infrastructure — we build
                the systems that compound.
              </p>
            </div>
          </div>

          <div className="border-t border-border">
            {services.map((s, i) => (
              <div
                key={i}
                className="border-b border-border group cursor-pointer"
                onMouseEnter={() => setActiveService(i)}
                onMouseLeave={() => setActiveService(null)}
              >
                <div className="grid grid-cols-12 items-center py-6 gap-4 transition-all duration-200">
                  <div
                    className="col-span-1 text-xs text-muted-foreground"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {s.num}
                  </div>
                  <div
                    className={`col-span-4 text-xl font-black transition-colors duration-200 ${activeService === i ? "text-primary" : "text-foreground"}`}
                    style={{ fontFamily: "'Archivo Black', sans-serif" }}
                  >
                    {s.title}
                  </div>
                  <div className="col-span-6 text-muted-foreground text-sm leading-relaxed hidden md:block">
                    {activeService === i ? s.desc : ""}
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <ArrowRight
                      size={16}
                      className={`transition-all duration-200 ${activeService === i ? "text-primary translate-x-1" : "text-muted-foreground"}`}
                    />
                  </div>
                </div>
                {/* Mobile desc */}
                <div
                  className={`md:hidden text-muted-foreground text-sm leading-relaxed overflow-hidden transition-all duration-300 ${activeService === i ? "max-h-24 pb-4" : "max-h-0"}`}
                >
                  {s.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="work" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div
                className="text-xs tracking-widest uppercase text-primary mb-4"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                Selected work
              </div>
              <h2
                className="text-4xl lg:text-5xl font-black text-foreground leading-tight"
                style={{ fontFamily: "'Archivo Black', sans-serif" }}
              >
                Results that
                <br />
                speak for
                <br />
                themselves.
              </h2>
            </div>
            <a
              href="#"
              className="hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
            >
              All case studies <ArrowRight size={12} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border">
            {cases.map((c, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden ${i < cases.length - 1 ? "border-r-0 md:border-r border-b md:border-b-0 border-border" : ""}`}
              >
                <div className="aspect-[3/4] relative overflow-hidden bg-secondary">
                  <img
                    src={c.imageUrl}
                    alt={c.client}
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div
                      className="text-xs tracking-widest uppercase text-muted-foreground mb-2"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      {c.category} — {c.year}
                    </div>
                    <div
                      className="text-lg font-black text-foreground mb-3"
                      style={{ fontFamily: "'Archivo Black', sans-serif" }}
                    >
                      {c.client}
                    </div>
                    <div className="text-primary text-2xl font-black" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
                      {c.result}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="studio" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">
            <div className="lg:col-span-5">
              <div
                className="text-xs tracking-widest uppercase text-primary mb-4"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                The studio
              </div>
              <h2
                className="text-4xl lg:text-5xl font-black text-foreground leading-tight"
                style={{ fontFamily: "'Archivo Black', sans-serif" }}
              >
                A team of
                <br />
                obsessives.
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-muted-foreground leading-relaxed">
                Thirty-two specialists across strategy, creative, media, and
                tech. Ex-agency, ex-brand, ex-startup. We think like founders
                because half of us were founders.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-border">
            {team.map((member, i) => (
              <div
                key={i}
                className={`group overflow-hidden ${i < team.length - 1 ? "border-r border-border" : ""}`}
              >
                <div className="aspect-square relative overflow-hidden bg-secondary">
                  <img
                    src={`https://images.unsplash.com/photo-${member.img}?w=400&h=400&fit=crop&auto=format`}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                </div>
                <div className="p-4 border-t border-border">
                  <div
                    className="text-sm font-black text-foreground"
                    style={{ fontFamily: "'Archivo Black', sans-serif" }}
                  >
                    {member.name}
                  </div>
                  <div
                    className="text-xs text-muted-foreground mt-1"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {member.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section id="contact" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <div
              className="text-xs tracking-widest uppercase text-primary mb-6"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Start a project
            </div>
            <h2
              className="text-5xl lg:text-6xl font-black text-foreground leading-[0.9] mb-8"
              style={{ fontFamily: "'Archivo Black', sans-serif" }}
            >
              Ready to grow?
              <br />
              <span className="text-primary">Let&apos;s talk.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              We take on 4–6 new clients per quarter. Tell us about your brand
              and what growth looks like for you.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    placeholder="Brand name"
                    className="w-full bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@brand.com"
                  className="w-full bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">
                  Budget range
                </label>
                <select className="w-full bg-secondary border border-border px-4 py-3 text-sm text-muted-foreground focus:outline-none focus:border-primary transition-colors appearance-none">
                  <option value="">Select range</option>
                  <option>$10k – $25k / mo</option>
                  <option>$25k – $75k / mo</option>
                  <option>$75k+ / mo</option>
                </select>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">
                  Tell us about your goals
                </label>
                <textarea
                  rows={4}
                  placeholder="What are you trying to achieve in the next 12 months?"
                  className="w-full bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-6 py-4 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors w-full mt-2"
              >
                Submit inquiry <ArrowRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div
                className="text-xs tracking-widest uppercase text-primary mb-4"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                The Pulse Journal
              </div>
              <h2
                className="text-4xl lg:text-5xl font-black text-foreground leading-tight"
                style={{ fontFamily: "'Archivo Black', sans-serif" }}
              >
                Latest
                <br />
                thinking.
              </h2>
            </div>
            <Link
              to="/blog"
              className="hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
            >
              All articles <ArrowRight size={12} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-l border-t border-border">
            {previewPosts.map((post) => (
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
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <Link
            to="/blog"
            className="md:hidden inline-flex items-center gap-2 text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors mt-8"
          >
            All articles <ArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* CMS source indicator — for demo purposes, safe to remove */}
      <div
        className="fixed bottom-4 right-4 z-50 text-[10px] tracking-widest uppercase px-3 py-2 border rounded"
        style={{
          fontFamily: "'DM Mono', monospace",
          background: cmsSource === "contentful" ? "#052e1a" : "#2a1a05",
          borderColor: cmsSource === "contentful" ? "#1a7a4a" : "#a3691a",
          color: cmsSource === "contentful" ? "#5fd88a" : "#e0a94a",
        }}
      >
        {cmsSource === "contentful"
          ? "Content: live from Contentful"
          : "Content: fallback (Contentful not connected)"}
      </div>

      {/* FOOTER */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div
            className="text-xs tracking-widest uppercase text-foreground"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            PULSE&nbsp;<span className="text-primary">AGENCY</span>
          </div>
          <div className="flex flex-wrap gap-8 text-xs tracking-widest uppercase text-muted-foreground">
            {["Services", "Work", "Studio", "Contact", "Privacy"].map((item) => (
              <a key={item} href="#" className="hover:text-foreground transition-colors">
                {item}
              </a>
            ))}
            <Link to="/blog" className="hover:text-foreground transition-colors">
              Blog
            </Link>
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
