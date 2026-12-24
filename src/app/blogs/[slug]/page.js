import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import Header from "@/components/header";
import Footer from "@/components/footer";
import PostCover from "@/components/blog/post-cover";
import PostMeta from "@/components/blog/post-meta";
import ContentRenderer from "@/components/blog/content-renderer";
import TableOfContents from "@/components/blog/table-of-contents";
import ShareButtons from "@/components/blog/share-buttons";
import RelatedPosts from "@/components/blog/related-posts";
import PostNavigation from "@/components/blog/post-navigation";
import FinalCta from "@/components/final-cta";
import { DEFAULT_AUTHOR, SITE_URL } from "@/data/site";

import {
  fetchBlogBySlug,
  fetchAllSlugs,
  fetchRelatedBlogs,
  fetchAdjacentBlogs,
} from "@/lib/blog-api";
import { DEFAULT_IMAGE } from "@/lib/metadata";

// ─── Hard data (not in DB schema) ────────────────────────────────────────────
const SITE = {
  url: SITE_URL,
  name: "Austelix",
  twitter: "@austelix",
};

// ─────────────────────────────────────────────────────────────────────────────

/** Extract h2 headings from raw HTML for the Table of Contents. */
function extractHeadings(html) {
  if (!html) return [];
  const matches = [
    ...html.matchAll(/<h2[^>]*id="([^"]+)"[^>]*>([^<]+)<\/h2>/gi),
  ];
  return matches.map(([, id, text]) => ({ id, text: text.trim() }));
}

export async function generateStaticParams() {
  const slugs = await fetchAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) return { title: "Article not found — Austelix" };

  const url = `${SITE.url}/blogs/${blog.slug}`;
  const ogImage = blog.coverImage;

  return {
    title: `${blog.title} — Austelix`,
    description: blog.excerpt,
    keywords: blog.tags,
    authors: [{ name: DEFAULT_AUTHOR.name }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: blog.title,
      description: blog.excerpt,
      siteName: SITE.name,
      publishedTime: blog.publishedAt,
      authors: [DEFAULT_AUTHOR.name],
      tags: blog.tags,
      images: [ogImage ? { url: ogImage, alt: blog.title } : DEFAULT_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: [ogImage || DEFAULT_IMAGE.url],
      creator: SITE.twitter,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  const [blog, related, { previous, next }] = await Promise.all([
    fetchBlogBySlug(slug),
    fetchRelatedBlogs(slug),
    fetchAdjacentBlogs(slug),
  ]);

  if (!blog) notFound();

  const url = `${SITE.url}/blogs/${blog.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.coverImage,
    datePublished: blog.publishedAt,
    dateModified: blog.publishedAt,
    author: { "@type": "Person", name: DEFAULT_AUTHOR.name },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo-transparent.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: (blog.tags || []).join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Header active="blog" />

      <main id="main" tabIndex={-1} className="font-manrope text-ink outline-none">
        <article className="ax-container pb-20 pt-8 sm:pt-12 lg:pb-28">
          <header>
            <Link
              href="/blogs"
              className="ax-focus inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-ink-2 transition-colors hover:text-ink"
            >
              <ArrowLeft size={17} aria-hidden="true" /> All articles
            </Link>

            <h1 className="mt-6 max-w-[24ch] text-[clamp(2.125rem,4.6vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
              {blog.title}
            </h1>
            {blog.excerpt && (
              <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink-2 lg:text-xl lg:leading-relaxed">
                {blog.excerpt}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
              <div>
                <p className="font-bold">
                  {DEFAULT_AUTHOR.name}
                  <span className="font-normal text-ink-2">, {DEFAULT_AUTHOR.role}</span>
                </p>
                <PostMeta post={blog} className="mt-0.5" />
              </div>
              <ShareButtons title={blog.title} url={url} />
            </div>
          </header>

          {blog.coverImage && (
            <PostCover
              post={blog}
              eager
              sizes="(max-width: 1360px) 100vw, 1296px"
              className="mt-10 aspect-[16/9] md:aspect-[2.2/1]"
            />
          )}

          <div className="mt-12 grid gap-12 border-t border-line pt-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-20">
            <div className="min-w-0 max-w-[44rem]">
              <ContentRenderer content={blog.content} />

              {blog.tags?.length > 0 && (
                <ul aria-label="Tags" className="mt-12 flex flex-wrap gap-x-5 gap-y-2 text-ink-2">
                  {blog.tags.map((tag) => (
                    <li key={tag}>#{tag}</li>
                  ))}
                </ul>
              )}
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <TableOfContents headings={extractHeadings(blog.content)} />
              </div>
            </aside>
          </div>

          <div className="mt-16">
            <PostNavigation previous={previous} next={next} />
          </div>
        </article>

        <RelatedPosts posts={related} />
        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
