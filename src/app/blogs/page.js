import Header from "@/components/header";
import Footer from "@/components/footer";
import BlogHero from "@/components/blog/blog-hero";
import BlogsListing from "./blogs-listing";
import {
  fetchAllBlogs,
  fetchAllCategories,
  fetchFeaturedBlog,
} from "@/lib/blog-api";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog — Austelix",
  description:
    "Product updates, engineering notes, and lessons learned while building intelligent software that creates lasting impact.",
  path: "/blogs",
});

export default async function BlogsPage() {
  const [blogs, categories, featured] = await Promise.all([
    fetchAllBlogs(),
    fetchAllCategories(),
    fetchFeaturedBlog(),
  ]);

  return (
    <>
      <Header active="blog" />
      <main id="main" tabIndex={-1} className="font-manrope text-ink outline-none">
        <BlogHero />
        <BlogsListing blogs={blogs} categories={categories} featured={featured} />
      </main>
      <Footer />
    </>
  );
}
