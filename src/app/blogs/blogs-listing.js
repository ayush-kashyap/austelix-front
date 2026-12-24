"use client";

import { useMemo, useRef, useState } from "react";
import { searchAndFilterBlogs, paginate } from "@/lib/blog";
import SearchFilter from "@/components/blog/search-filter";
import FeaturedBlog from "@/components/blog/featured-blog";
import BlogCard from "@/components/blog/blog-card";
import Pagination from "@/components/blog/pagination";
import ArrowLink from "@/components/arrow-link";
import { buttonClass } from "@/components/button-link";

const PER_PAGE = 6;

function BlogsListing({ blogs, categories, featured }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const topRef = useRef(null);

  const isBrowsing = query.trim() === "" && category === "All";

  const filtered = useMemo(
    () => searchAndFilterBlogs(blogs, { query, category }),
    [blogs, query, category]
  );

  // When browsing the default view, the featured post is shown separately,
  // so it is excluded from the paginated grid to avoid duplication.
  const gridSource = isBrowsing
    ? filtered.filter((blog) => blog.slug !== featured?.slug)
    : filtered;

  const result = useMemo(
    () => paginate(gridSource, page, PER_PAGE),
    [gridSource, page]
  );

  const showFeatured = isBrowsing && page === 1 && Boolean(featured);

  const resetPage = () => setPage(1);

  // Nothing published yet, or the CMS is unreachable: filters would be useless.
  if (blogs.length === 0) {
    return (
      <section className="ax-container pb-24 lg:pb-32">
        <div className="border-t border-line pt-10">
          <h2 className="text-[1.75rem] font-extrabold tracking-tight">New articles are on the way</h2>
          <p className="mt-2 max-w-[52ch] text-[17px] leading-relaxed text-ink-2">
            There&apos;s nothing to read here right now. In the meantime, see what
            we&apos;ve been building.
          </p>
          <ArrowLink href="/work" className="mt-4">
            See our work
          </ArrowLink>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={topRef}
      aria-label="Articles"
      className="ax-container flex scroll-mt-20 flex-col gap-12 pb-24 lg:gap-16 lg:pb-32"
    >
      <SearchFilter
        query={query}
        onQueryChange={(value) => {
          setQuery(value);
          resetPage();
        }}
        category={category}
        onCategoryChange={(value) => {
          setCategory(value);
          resetPage();
        }}
        categories={categories}
      />

      {showFeatured && <FeaturedBlog blog={featured} />}

      {result.items.length > 0 && (
        <>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {result.items.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            onPageChange={(next) => {
              setPage(next);
              const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              topRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
            }}
          />
        </>
      )}

      {result.items.length === 0 && !showFeatured && (
        <div className="rounded-2xl bg-surface-2 px-6 py-16 text-center">
          <p className="text-2xl font-extrabold tracking-tight">No articles found</p>
          <p className="mt-2 text-ink-2">Try a different keyword or category.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
              resetPage();
            }}
            className={buttonClass({ variant: "secondary", size: "md", className: "mt-6" })}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}

export default BlogsListing;
