import { consulting, services } from "@/data/services";
import { ABOUT, ADDRESS, DEFAULT_AUTHOR, EMAIL, PHONE, SITE_URL, SOCIAL_LINKS } from "@/data/site";
import { TEAM } from "@/data/team";

// schema.org nodes for <JsonLd>. Only state what the pages themselves say.

const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };
const WEBSITE = { "@id": `${SITE_URL}/#website` };
const absolute = (path) => new URL(path, SITE_URL).href;
const personId = (name) => `${SITE_URL}/about-us#${name.toLowerCase().replace(/\s+/g, "-")}`;

const person = ({ name, role }) => ({
  "@type": "Person",
  "@id": personId(name),
  name,
  jobTitle: role,
  url: absolute("/about-us"),
  worksFor: ORGANIZATION,
});

/** Who runs the site. Rendered on every page; other nodes point here by @id. */
export const siteNodes = [
  {
    "@type": "Organization",
    ...ORGANIZATION,
    name: "Austelix",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: absolute("/logo-transparent.png"), width: 1003, height: 578 },
    image: absolute("/og.png"),
    slogan: "Intelligent Core, Powerful Brands",
    description: ABOUT,
    email: EMAIL,
    telephone: PHONE,
    address: { "@type": "PostalAddress", ...ADDRESS },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: EMAIL,
      telephone: PHONE,
      url: absolute("/contact-us"),
    },
    founder: TEAM.map(person),
    knowsAbout: services.map(({ title }) => title),
    sameAs: Object.values(SOCIAL_LINKS),
  },
  {
    "@type": "WebSite",
    ...WEBSITE,
    name: "Austelix",
    url: SITE_URL,
    inLanguage: "en",
    publisher: ORGANIZATION,
  },
];

/** `trail` is [{ name, path }], from the page below Home to the current one. */
export function breadcrumbs(trail) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absolute(path),
    })),
  };
}

export function webPage({ type = "WebPage", name, path }) {
  return {
    "@type": type,
    "@id": absolute(path),
    url: absolute(path),
    name,
    isPartOf: WEBSITE,
    about: ORGANIZATION,
  };
}

export function faqPage(items) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(({ title, description }) => ({
      "@type": "Question",
      name: title,
      acceptedAnswer: { "@type": "Answer", text: description },
    })),
  };
}

export function serviceNodes() {
  return [...consulting, ...services].map(({ title, description }) => ({
    "@type": "Service",
    name: title,
    serviceType: title,
    description,
    provider: ORGANIZATION,
    url: absolute("/services"),
  }));
}

export function projectNode({ name, slug, seoDescription, intro, cover, links }) {
  return {
    "@type": "CreativeWork",
    name,
    url: links?.[0]?.href ?? absolute(`/work/${slug}`),
    mainEntityOfPage: absolute(`/work/${slug}`),
    description: seoDescription ?? intro,
    image: absolute(cover.src),
    creator: ORGANIZATION,
  };
}

export function articleNode(blog) {
  const url = absolute(`/blogs/${blog.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: blog.title,
    description: blog.excerpt,
    image: blog.coverImage || absolute("/og.png"),
    datePublished: blog.publishedAt ?? undefined,
    dateModified: blog.updatedAt ?? blog.publishedAt ?? undefined,
    author: {
      "@type": "Person",
      "@id": personId(DEFAULT_AUTHOR.name),
      name: DEFAULT_AUTHOR.name,
      jobTitle: DEFAULT_AUTHOR.role,
      url: absolute("/about-us"),
    },
    publisher: ORGANIZATION,
    isPartOf: WEBSITE,
    mainEntityOfPage: url,
    articleSection: blog.category,
    keywords: blog.tags?.length ? blog.tags.join(", ") : undefined,
    inLanguage: "en",
  };
}
