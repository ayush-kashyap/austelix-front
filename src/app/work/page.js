import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BarField from "@/components/bar-field";
import FinalCta from "@/components/final-cta";
import Footer from "@/components/footer";
import Header from "@/components/header";
import JsonLd from "@/components/json-ld";
import PageHero from "@/components/page-hero";
import { projects, upcomingProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Our Work | Products Designed & Built by Austelix",
  description:
    "Products we've designed and built. Featuring Vittarthi, a suite of 11+ free financial calculators helping every Indian plan, invest, and grow with confidence.",
  path: "/work",
});

function ProjectText({ project, linked }) {
  return (
    <>
      <p className="mt-6 text-sm text-ink-2">{project.category}</p>
      <h2
        className={`mt-1.5 text-[clamp(1.875rem,3.2vw,2.75rem)] font-extrabold leading-tight tracking-[-0.035em] ${
          linked ? "transition-colors group-hover:text-brand-text" : ""
        }`}
      >
        {project.name}
      </h2>
      <p className="mt-2.5 max-w-[50ch] text-[17px] leading-relaxed text-ink-2">{project.intro}</p>
    </>
  );
}

export default function Work() {
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "Work", path: "/work" }])]} />
      <Header active="work" />
      <main id="main" tabIndex={-1} className="font-manrope text-ink outline-none">
        <PageHero
          title={
            <>
              Products we build, <span className="text-brand">brands</span> we power.
            </>
          }
          intro={
            <p>
              We don&apos;t just ship features. We build complete products that people
              actually use.
            </p>
          }
          className="lg:pb-20"
        />

        <section aria-label="Projects" className="bg-surface">
          <ul className="ax-container ax-section grid gap-x-10 gap-y-16 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-24">
            {projects.map((project, index) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`} className="ax-focus group block rounded-2xl">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface-2">
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      fill
                      loading={index < 2 ? "eager" : "lazy"}
                      fetchPriority={index < 2 ? "high" : undefined}
                      sizes="(max-width: 1024px) 100vw, 1100px"
                      className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <ProjectText project={project} linked />
                  <span className="mt-5 inline-flex items-center gap-2 font-bold">
                    View project
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="text-brand transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </span>
                </Link>
              </li>
            ))}
            {upcomingProjects.map((project) => (
              <li key={project.category + project.name}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-canvas">
                  <BarField
                    cols={12}
                    rows={7}
                    from={0}
                    to={0.62}
                    className="absolute left-1/2 top-1/2 w-[82%] -translate-x-1/2 -translate-y-1/2"
                  />
                </div>
                <ProjectText project={project} />
              </li>
            ))}
          </ul>
        </section>

        <FinalCta
          title="Have an idea worth building?"
          text="Tell us what you're working on, and let's turn it into a product people use."
          label="Start a project"
        />
      </main>
      <Footer />
    </>
  );
}
