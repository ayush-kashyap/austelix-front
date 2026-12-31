import { HOME_FAQS, SERVICE_FAQS } from "@/data/faqs";
import { projects } from "@/data/projects";
import { consulting, services } from "@/data/services";
import { ABOUT, EMAIL, LOCATION, PHONE, SITE_URL } from "@/data/site";
import { fetchAllBlogs } from "@/lib/blog-api";

export const dynamic = "force-static";
export const revalidate = 3600;

const list = (items) => items.map(({ title, description }) => `- ${title}: ${description}`).join("\n");
const link = (title, path, text) => `- [${title}](${SITE_URL}${path})${text ? `: ${text}` : ""}`;

/** Plain-text summary of the site for AI assistants (https://llmstxt.org). */
export async function GET() {
  const blogs = (await fetchAllBlogs()).filter(({ slug, title }) => slug && title);

  const sections = [
    `# Austelix\n\n> ${ABOUT}`,
    `## Pages\n\n${[
      link("Services", "/services", "What Austelix does and how to work with it"),
      link("Work", "/work", "Products Austelix has designed and built"),
      link("About", "/about-us", "Mission, approach, and founding team"),
      link("Blog", "/blogs", "Product updates and engineering notes"),
      link("Contact", "/contact-us", "Start a project"),
    ].join("\n")}`,
    `## Services\n\n${list([...consulting, ...services])}`,
    `## Work\n\n${projects.map((p) => link(p.name, `/work/${p.slug}`, p.intro)).join("\n")}`,
    blogs.length &&
      `## Articles\n\n${blogs.map((b) => link(b.title, `/blogs/${b.slug}`, b.excerpt)).join("\n")}`,
    `## Questions\n\n${[...HOME_FAQS, ...SERVICE_FAQS]
      .map(({ title, description }) => `### ${title}\n\n${description}`)
      .join("\n\n")}`,
    `## Contact\n\n- Email: ${EMAIL}\n- Phone: ${PHONE}\n- Location: ${LOCATION}`,
  ];

  return new Response(`${sections.filter(Boolean).join("\n\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
