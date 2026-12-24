import { BookOpen, Calculator, Gauge, LineChart } from "lucide-react";

/**
 * Every project on the Work page. Add an entry here and it appears in the
 * listing, gets its own page at /work/<slug>, and joins the sitemap.
 * Images live in public/work. `mobile`, `stats` and `details` are optional.
 */
export const projects = [
  {
    slug: "vittarthi",
    name: "Vittarthi",
    category: "Fintech · Financial Tools",
    intro:
      "A free, no-sign-up platform of financial calculators that helps every Indian plan, invest, and grow with confidence.",
    seoDescription:
      "How Austelix designed and built Vittarthi, a suite of 11+ free financial calculators helping every Indian plan, invest, and grow with confidence.",
    links: [
      { label: "Visit vittarthi.com", href: "https://vittarthi.com" },
      { label: "Explore calculators", href: "https://vittarthi.com/calculators" },
    ],
    cover: {
      src: "/work/vittarthi-home.webp",
      width: 1800,
      height: 780,
      alt: "Vittarthi home page: “Make smarter financial decisions”, beside a working SIP calculator",
    },
    mobile: {
      src: "/work/vittarthi-mobile.webp",
      width: 780,
      height: 1688,
      alt: "Vittarthi on a phone",
    },
    detailImage: {
      src: "/work/vittarthi-sip.webp",
      width: 1800,
      height: 1263,
      alt: "Vittarthi SIP calculator with sliders, a yearly growth chart and a list of other calculators",
    },
    stats: [
      { value: "11+", label: "Free calculators" },
      { value: "363+", label: "Monthly users" },
      { value: "56+", label: "Articles & guides" },
      { value: "100%", label: "Free, no sign-up" },
    ],
    problem:
      "Loans, investments, and retirement all depend on formulas most people never see. It's hard to compare interest rates, tenures, and returns before committing to one.",
    solution:
      "Instant calculators with live sliders and charts, scenario planning, and side-by-side comparison. Complex formulas become clear answers, designed around India's real financial planning needs.",
    details: [
      {
        icon: Calculator,
        title: "Financial calculators",
        description:
          "SIP, EMI, home, car and personal loans, PPF, NPS, PF, salary, retirement and loan eligibility, each with live inputs and instant results.",
      },
      {
        icon: LineChart,
        title: "Live markets & scenarios",
        description:
          "Real-time market context and scenario planning, so users can compare interest rates, tenures, and returns before committing.",
      },
      {
        icon: BookOpen,
        title: "Knowledge Hub",
        description:
          "A growing library of blogs, news, and data-driven case studies that turn complex finance into clear, actionable guidance.",
      },
      {
        icon: Gauge,
        title: "Performance & SEO",
        description:
          "Built for speed and discoverability: fast loads, clean markup, and search-optimized, mobile-first pages.",
      },
    ],
  },
];

/** Announced but not public yet: listed without a page of its own. */
export const upcomingProjects = [
  {
    name: "In development",
    category: "Fintech",
    intro: "A new product is taking shape. We'll share it here when it's ready.",
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}
