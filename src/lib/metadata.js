const SITE_NAME = "Austelix";

export const DEFAULT_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Austelix. We discover problems. We build solutions. We create impact.",
};

/**
 * Title, description, canonical link and social preview for a page.
 * `image` is { url, width, height, alt }; pages without one share the default.
 */
export function pageMetadata({ title, description, path, type = "website", image = DEFAULT_IMAGE }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
