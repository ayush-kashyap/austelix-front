import Link from "next/link";
import ErrorPage from "@/components/error-page";

export const metadata = { title: "Page not found — Austelix" };

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/about-us", label: "About Us" },
  { href: "/work", label: "Work" },
  { href: "/blogs", label: "Blog" },
];

export default function NotFound() {
  return (
    <ErrorPage
      title={
        <>
          This page <span className="text-brand">doesn&apos;t exist</span>
        </>
      }
      text="The page you're looking for may have been moved or removed, or the URL might be incorrect."
      primary={{ href: "/", label: "Back to home" }}
    >
      <nav aria-label="Suggested pages" className="mt-10">
        <ul className="flex flex-wrap gap-x-7 gap-y-1">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="ax-focus inline-flex min-h-11 items-center rounded-sm font-bold underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-brand-text hover:decoration-brand"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </ErrorPage>
  );
}
