import { projects } from "@/data/projects";
import { SITE_URL } from "@/data/site";
import { fetchAllBlogs } from "@/lib/blog-api";

const PAGES = [
  { path: "", changeFrequency: "monthly", priority: 1 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/work", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact-us", changeFrequency: "yearly", priority: 0.8 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.9 },
];

/** Pages, projects, and the articles that are actually published in the CMS. */
export default async function sitemap() {
  const blogs = await fetchAllBlogs();

  return [
    ...PAGES.map(({ path, ...rest }) => ({ url: `${SITE_URL}${path}`, ...rest })),
    ...projects.map(({ slug }) => ({
      url: `${SITE_URL}/work/${slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    ...blogs
      .filter(({ slug }) => slug)
      .map(({ slug, publishedAt, updatedAt }) => ({
        url: `${SITE_URL}/blogs/${slug}`,
        lastModified: updatedAt ?? publishedAt ?? undefined,
        changeFrequency: "monthly",
        priority: 0.7,
      })),
  ];
}
