import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { buttonClass } from "@/components/button-link";
import FinalCta from "@/components/final-cta";
import Footer from "@/components/footer";
import JsonLd from "@/components/json-ld";
import Header from "@/components/header";
import { getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, projectNode } from "@/lib/structured-data";

// Projects are all known at build time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found | Austelix" };

  const title = `${project.name} Case Study: ${project.category.split(" · ").at(-1)} | Austelix`;
  const description = project.seoDescription ?? project.intro;
  const { src, width, height, alt } = project.cover;

  return pageMetadata({
    title,
    description,
    path: `/work/${project.slug}`,
    type: "article",
    image: { url: src, width, height, alt },
  });
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { name, category, intro, links, cover, mobile, detailImage, stats, problem, solution, details } =
    project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <JsonLd
        data={[
          projectNode(project),
          breadcrumbs([
            { name: "Work", path: "/work" },
            { name, path: `/work/${project.slug}` },
          ]),
        ]}
      />
      <Header active="work" />
      <main id="main" tabIndex={-1} className="font-manrope text-ink outline-none">
        <article>
          <div className="bg-canvas">
            <div className="ax-container pb-20 pt-8 sm:pt-12 lg:pb-24">
              <Link
                href="/work"
                className="ax-focus inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-ink-2 transition-colors hover:text-ink"
              >
                <ArrowLeft size={17} aria-hidden="true" /> All work
              </Link>

              <div className="mt-6 grid gap-8 lg:mt-10 lg:grid-cols-2 lg:items-end lg:gap-14">
                <div>
                  <h1 className="text-[clamp(2.75rem,6.6vw,5.75rem)] font-extrabold leading-none tracking-[-0.045em]">
                    {name}
                  </h1>
                  <p className="mt-4 text-lg font-semibold text-ink-2">{category}</p>
                </div>
                <div>
                  <p className="max-w-[56ch] text-lg leading-relaxed text-ink-2">{intro}</p>
                  {links?.length > 0 && (
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      {links.map(({ label, href }, index) => (
                        <a
                          key={href}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonClass({ variant: index === 0 ? "primary" : "secondary" })}
                        >
                          {label}
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className={`relative mt-12 lg:mt-16 ${mobile ? "lg:pb-14" : ""}`}>
                <Image
                  {...cover}
                  alt={cover.alt}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1360px) 100vw, 1296px"
                  className="w-full rounded-xl border border-line sm:rounded-2xl"
                />
                {mobile && (
                  <Image
                    {...mobile}
                    alt={mobile.alt}
                    sizes="260px"
                    className="absolute bottom-0 right-10 hidden w-[17%] rounded-3xl border-[6px] border-[#111111] shadow-panel lg:block"
                  />
                )}
              </div>

              {stats?.length > 0 && (
                <dl className="mt-10 grid grid-cols-2 gap-y-8 lg:mt-14 lg:grid-cols-4">
                  {stats.map(({ value, label }) => (
                    <div key={label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-1 text-ink-2">{label}</dt>
                      <dd className="text-4xl font-extrabold tracking-[-0.04em] lg:text-5xl">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>

          <div className="bg-surface">
            <div
              className={`ax-container ax-section grid gap-12 lg:items-center lg:gap-16 ${
                detailImage ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]" : ""
              }`}
            >
              <div className={detailImage ? "space-y-10" : "grid gap-10 lg:grid-cols-2 lg:gap-14"}>
                <div className="ax-reveal">
                  <h2 className="text-3xl font-extrabold tracking-[-0.03em]">The problem</h2>
                  <p className="mt-3 max-w-[50ch] text-[17px] leading-relaxed text-ink-2">{problem}</p>
                </div>
                <div className="ax-reveal">
                  <h2 className="text-3xl font-extrabold tracking-[-0.03em]">What we built</h2>
                  <p className="mt-3 max-w-[50ch] text-[17px] leading-relaxed text-ink-2">{solution}</p>
                </div>
              </div>
              {detailImage && (
                <Image
                  {...detailImage}
                  alt={detailImage.alt}
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="ax-reveal w-full rounded-xl border border-line sm:rounded-2xl"
                />
              )}
            </div>
          </div>

          {details?.length > 0 && (
            <div className="bg-canvas">
              <div className="ax-container ax-section">
                <h2 className="ax-h2 ax-reveal max-w-[18ch]">What went into it</h2>
                <ul className="mt-12 grid gap-x-14 md:grid-cols-2 lg:mt-16">
                  {details.map(({ icon: Icon, title, description }) => (
                    <li key={title} className="ax-reveal flex gap-5 border-t border-line py-8 lg:gap-7 lg:py-10">
                      <Icon size={30} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-brand" />
                      <div>
                        <h3 className="text-2xl font-extrabold leading-tight tracking-tight">{title}</h3>
                        <p className="mt-2.5 max-w-[52ch] leading-relaxed text-ink-2">{description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </article>

        {next !== project && (
          <nav aria-label="Next project" className="dark bg-canvas text-ink">
            <Link href={`/work/${next.slug}`} className="ax-focus group block">
              <span className="ax-container flex items-center justify-between gap-6 py-14 lg:py-20">
                <span>
                  <span className="block text-ink-2">Next project</span>
                  <span className="mt-1 block text-[clamp(2rem,4.6vw,4rem)] font-extrabold leading-tight tracking-[-0.04em]">
                    {next.name}
                  </span>
                </span>
                <ArrowRight
                  size={44}
                  aria-hidden="true"
                  className="shrink-0 text-brand transition-transform duration-200 group-hover:translate-x-2 motion-reduce:transition-none"
                />
              </span>
            </Link>
          </nav>
        )}

        <FinalCta
          title="Have an idea worth building?"
          text={`${name} started as one. Tell us what you're working on, and let's turn it into a product people use.`}
          label="Start a project"
        />
      </main>
      <Footer />
    </>
  );
}
