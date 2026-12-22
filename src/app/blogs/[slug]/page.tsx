import SiloNav from "@/components/sections/SiloNav";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Calendar, Clock, User, Tag, ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { blogs, getBlogBySlug, type BlogSection } from "../data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

const BRAND_SUFFIX = " | MaxGreen Energy";

// Keep SERP titles under ~60 chars: drop the brand suffix when the post title is long.
function seoTitle(title: string): string {
  const withBrand = `${title}${BRAND_SUFFIX}`;
  return withBrand.length <= 60 ? withBrand : title;
}

// Trim descriptions to <=155 chars, preferring a sentence boundary, else a word boundary.
function seoDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 155) return clean;
  const cut = clean.slice(0, 155);
  const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (sentenceEnd >= 90) return cut.slice(0, sentenceEnd + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:\-–—]+$/, "") + "…";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return {};
  return {
    title: seoTitle(blog.title),
    description: seoDescription(blog.metaDescription),
    alternates: { canonical: `/blogs/${blog.slug}` },
    openGraph: {
      title: seoTitle(blog.title),
      description: seoDescription(blog.metaDescription),
      url: `https://www.maxgreenenergy.com.pk/blogs/${blog.slug}`,
      images: [{ url: `https://www.maxgreenenergy.com.pk${blog.featuredImage}`, alt: blog.title }],
      type: "article",
    },
  };
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const CATEGORY_COLORS: Record<string, string> = {
  Commercial: "bg-blue-100 text-blue-700",
  Residential: "bg-green-100 text-green-700",
  Industrial: "bg-orange-100 text-orange-700",
};

function renderSection(section: BlogSection, index: number) {
  const { type, content } = section;

  switch (type) {
    case "h2":
      return (
        <h2 key={index} className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-10 mb-4">
          {content}
        </h2>
      );
    case "h3":
      return (
        <h3 key={index} className="text-xl font-extrabold text-gray-900 mt-8 mb-3">
          {content}
        </h3>
      );
    case "h4":
      return (
        <h4 key={index} className="text-lg font-bold text-gray-900 mt-6 mb-2">
          {content}
        </h4>
      );
    case "p":
      return (
        <p key={index} className="text-gray-600 text-base leading-relaxed mb-4">
          {content}
        </p>
      );
    case "ul": {
      const items = content.split(" || ").filter(Boolean);
      return (
        <ul key={index} className="space-y-2 mb-5 ml-2">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-gray-600 text-base">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
              {item.trim()}
            </li>
          ))}
        </ul>
      );
    }
    case "ol": {
      const items = content.split(" || ").filter(Boolean);
      return (
        <ol key={index} className="space-y-2 mb-5 ml-2">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-600 text-base">
              <span className="w-6 h-6 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {i + 1}
              </span>
              {item.trim()}
            </li>
          ))}
        </ol>
      );
    }
    case "table": {
      const rows = content.split(" || ").filter(Boolean);
      const headers = rows[0].split(" | ").map((h) => h.trim());
      const dataRows = rows.slice(1).map((row) => row.split(" | ").map((c) => c.trim()));
      return (
        <div key={index} className="overflow-x-auto mb-6 rounded-xl border border-gray-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-green-950 text-white">
              <tr>
                {headers.map((h, i) => (
                  <th key={i} className="px-5 py-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dataRows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  {row.map((cell, ci) => (
                    <td key={ci} className={`px-5 py-3 ${ci === 0 ? "font-semibold text-gray-800" : "text-gray-600"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "link": {
      const [label, href] = content.split(" | ").map((x) => x.trim());
      return (
        <p key={index} className="mb-4">
          <Link href={href} className="inline-flex items-center gap-1 font-bold text-green-600 hover:text-green-700 underline underline-offset-4">
            {label} &rarr;
          </Link>
        </p>
      );
    }
    default:
      return null;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  const currentIndex = blogs.findIndex((b) => b.slug === slug);
  const prev = currentIndex < blogs.length - 1 ? blogs[currentIndex + 1] : null;
  const next = currentIndex > 0 ? blogs[currentIndex - 1] : null;

  const postUrl = `https://www.maxgreenenergy.com.pk/blogs/${blog.slug}`;
  const wordCount = blog.sections.reduce(
    (n, s) => n + s.content.split(/\s+/).filter(Boolean).length,
    0
  );

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.maxgreenenergy.com.pk/" },
      { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.maxgreenenergy.com.pk/blogs/" },
      { "@type": "ListItem", position: 3, name: blog.title, item: postUrl },
    ],
  };

  const isGeyser = /geyser/i.test(blog.slug);
  const h2Idx = blog.sections.map((x, i) => (x.type === "h2" ? i : -1)).filter((i) => i > 0);
  const midCtaIndex = h2Idx.length >= 3 ? h2Idx[Math.floor(h2Idx.length / 2)] : -1;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
    inLanguage: "en",
    wordCount,
    headline: blog.title,
    description: blog.metaDescription,
    datePublished: blog.date,
    author:
      blog.author === "Taha Alam"
        ? { "@type": "Person", name: blog.author, url: "https://www.maxgreenenergy.com.pk/author/taha-alam" }
        : { "@type": "Organization", name: blog.author, url: "https://www.maxgreenenergy.com.pk" },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.maxgreenenergy.com.pk/#organization",
      name: "MaxGreen Energy",
      url: "https://www.maxgreenenergy.com.pk",
      logo: {
        "@type": "ImageObject",
        url: "https://www.maxgreenenergy.com.pk/images/MaxGreen-logo.png",
      },
    },
    image: `https://www.maxgreenenergy.com.pk${blog.featuredImage}`,
    url: `https://www.maxgreenenergy.com.pk/blogs/${blog.slug}`,
    articleSection: blog.category,
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      {/* Hero */}
      <section className="bg-green-950 pt-32 pb-16 sm:pt-40 sm:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle, #92c31e 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-green-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-green-700">/</span>
            <Link href="/blogs/" className="hover:text-white transition-colors">
              Blogs
            </Link>
            <span className="text-green-700">/</span>
            <span className="text-green-200 line-clamp-1">{blog.title}</span>
          </nav>

          {/* Category */}
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full mb-5 ${CATEGORY_COLORS[blog.category]}`}
          >
            <Tag className="w-3 h-3" />
            {blog.category}
          </span>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
            {blog.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-green-300">
            {blog.author === "Taha Alam" ? (
              <Link href="/author/taha-alam" className="flex items-center gap-1.5 hover:text-green-400 transition-colors">
                <User className="w-4 h-4" />
                {blog.author}
              </Link>
            ) : (
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {blog.author}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(blog.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {blog.readTime} min read
            </span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-2">
        <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
          <Image
            src={blog.featuredImage}
            alt={blog.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>
      </div>

      {/* Article body */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose-like">
          {blog.sections.map((section, i) => (
            <Fragment key={i}>
              {i === midCtaIndex && (
                <aside className="my-10 rounded-2xl border border-green-200 bg-green-50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 not-prose">
                  <div className="flex-1">
                    <p className="text-green-700 font-bold text-xs tracking-widest uppercase mb-1">
                      {isGeyser ? "Solar Geyser" : "Free Quote"}
                    </p>
                    <p className="text-gray-900 font-extrabold text-lg leading-snug">
                      {isGeyser
                        ? "Ready to order a solar geyser? 150L, 200L and 300L models in stock."
                        : "Want to know what this costs for your home or business?"}
                    </p>
                  </div>
                  <Link
                    href={isGeyser ? "/solar-geyser/#place-order" : "/cost-estimator/#get-quote"}
                    className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-full transition-colors whitespace-nowrap"
                  >
                    {isGeyser ? "Place Your Order" : "Get a Free Quote"}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </aside>
              )}
              {renderSection(section, i)}
            </Fragment>
          ))}
        </div>
        <SiloNav slug={blog.slug} />

        {/* CTA */}
        <div className="mt-16 rounded-3xl bg-green-950 p-8 sm:p-12 text-center">
          <span className="inline-block text-green-400 font-bold text-sm tracking-widest uppercase mb-3">
            Ready to Go Solar?
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
            {isGeyser ? "Order Your Solar Geyser Today" : "Get Your Free Solar Survey Today"}
          </h3>
          <p className="text-green-300 mb-7 max-w-xl mx-auto">
            Our team will visit your site, assess your energy needs, and provide
            a custom NEPRA-compliant proposal — absolutely free.
          </p>
          <Link
            href={isGeyser ? "/solar-geyser/#place-order" : "/cost-estimator/#get-quote"}
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-4 rounded-full transition-all duration-200 hover:shadow-2xl hover:shadow-green-500/30 hover:-translate-y-0.5"
          >
            {isGeyser ? "Place Your Order" : "Get a Free Quote"}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Prev / Next */}
        {(prev || next) && (
          <div className="mt-12 grid sm:grid-cols-2 gap-4">
            {prev && (
              <Link
                href={`/blogs/${prev.slug}`}
                className="group flex items-center gap-3 p-5 rounded-2xl border border-gray-200 hover:border-green-300 hover:bg-green-50/50 transition-all"
              >
                <ArrowLeft className="w-5 h-5 text-green-600 flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
                <div className="min-w-0">
                  <div className="text-xs text-gray-400 mb-0.5">Previous</div>
                  <div className="text-sm font-bold text-gray-800 line-clamp-2 leading-snug">
                    {prev.title}
                  </div>
                </div>
              </Link>
            )}
            {next && (
              <Link
                href={`/blogs/${next.slug}`}
                className={`group flex items-center gap-3 p-5 rounded-2xl border border-gray-200 hover:border-green-300 hover:bg-green-50/50 transition-all ${!prev ? "sm:col-start-2" : ""}`}
              >
                <div className="min-w-0 flex-1 text-right">
                  <div className="text-xs text-gray-400 mb-0.5">Next</div>
                  <div className="text-sm font-bold text-gray-800 line-clamp-2 leading-snug">
                    {next.title}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-green-600 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        )}

        {/* Back to blogs */}
        <div className="mt-8 text-center">
          <Link
            href="/blogs/"
            className="inline-flex items-center gap-2 text-sm font-bold text-green-600 hover:text-green-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all blogs
          </Link>
        </div>
      </article>

      <Footer />
    </main>
  );
}
