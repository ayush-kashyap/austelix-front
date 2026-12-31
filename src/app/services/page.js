import { ArrowRight, Check, Code2, PenLine, Rocket, Search } from "lucide-react";
import ArrowLink from "@/components/arrow-link";
import ButtonLink from "@/components/button-link";
import FinalCta from "@/components/final-cta";
import Footer from "@/components/footer";
import Header from "@/components/header";
import JsonLd from "@/components/json-ld";
import PageHero from "@/components/page-hero";
import PathSection from "@/components/path-section";
import SplitList from "@/components/split-list";
import { consulting, engagements, services, technologies } from "@/data/services";
import { SERVICE_FAQS } from "@/data/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, faqPage, serviceNodes } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Software Development & Consulting Services | Austelix",
  description:
    "Web and mobile app development, AI solutions, MVPs, APIs, and cloud engineering. Austelix takes you from strategy to shipped, production-grade code.",
  path: "/services",
});

const PARTNER_FEATURES = [
  "Technical strategy, scoping, and architecture you can defend",
  "Full-stack delivery: web, mobile, APIs, and infrastructure",
  "Production-grade code: tested, documented, and peer-reviewed",
  "Cloud, CI/CD, and monitoring set up from day one",
  "A clean handover: you own the code, always",
];

const STEPS = [
  {
    icon: Search,
    title: "Discover",
    description:
      "We pin down the problem, the users, and what success looks like before a single line of code is written.",
  },
  {
    icon: PenLine,
    title: "Architect",
    description:
      "We design the system, choose the stack, and de-risk the hard parts early, so there are no nasty surprises later.",
  },
  {
    icon: Code2,
    title: "Build",
    description:
      "We ship in short, reviewable cycles you can see and steer, with working software at the end of every sprint.",
  },
  {
    icon: Rocket,
    title: "Ship & scale",
    description:
      "We launch, monitor, and harden the product in the real world, then hand you the keys and the documentation.",
  },
];

export default function Services() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([{ name: "Services", path: "/services" }]),
          ...serviceNodes(),
          faqPage(SERVICE_FAQS),
        ]}
      />
      <Header active="services" />
      <main id="main" tabIndex={-1} className="font-manrope text-ink outline-none">
        <PageHero
          field={{ from: 0.25, to: 1 }}
          title={
            <>
              Strategy that ends in <span className="text-brand">shipped</span> code.
            </>
          }
          intro={
            <p>
              Austelix is a software development consultancy. We take you from the first
              whiteboard sketch through architecture, build, and launch, and stay on
              through scaling. You get senior engineering judgment and a product that
              actually ships.
            </p>
          }
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact-us" className="group">
              Book a consultation
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </ButtonLink>
            <ButtonLink href="/work" variant="secondary">
              See what we&apos;ve built
            </ButtonLink>
          </div>
        </PageHero>

        <section aria-labelledby="consulting-heading" className="ax-section bg-surface">
          <div className="ax-container">
            <h2 id="consulting-heading" className="ax-h2 ax-reveal max-w-[18ch]">
              Consulting across the whole stack
            </h2>
            <ul className="mt-12 grid gap-x-14 md:grid-cols-2 lg:mt-16">
              {consulting.map(({ icon: Icon, title, description }) => (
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
        </section>

        <section aria-labelledby="partner-heading" className="dark ax-section bg-canvas text-ink">
          <div className="ax-container grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="ax-reveal">
              <h2 id="partner-heading" className="ax-h2 max-w-[14ch]">
                Full-cycle product engineering
              </h2>
              <p className="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-ink-2">
                We embed with your team, or act as your team, to turn a rough idea into a
                maintainable, scalable product. We own the strategy, the architecture, the
                delivery, and the long tail of scaling and support. No hand-waving, no
                throwaway prototypes: real software you can run.
              </p>
            </div>
            <ul>
              {PARTNER_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="ax-reveal flex gap-4 border-t border-line py-5 text-lg font-semibold leading-snug last:border-b"
                >
                  <Check size={22} strokeWidth={2.4} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PathSection
          id="path-heading"
          title="A clear path from idea to production"
          steps={STEPS}
        />

        <SplitList
          id="engagements-heading"
          title="Pick the engagement that fits"
          items={engagements}
        />

        <section aria-labelledby="offer-heading" className="ax-section bg-surface">
          <div className="ax-container">
            <h2 id="offer-heading" className="ax-h2 ax-reveal max-w-[18ch]">
              Everything we can help with
            </h2>
            <ul className="mt-10 grid gap-x-14 gap-y-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
              {services.map(({ title, description }) => (
                <li key={title} className="ax-reveal">
                  <h3 className="text-lg font-bold tracking-tight">{title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-2">{description}</p>
                </li>
              ))}
            </ul>

            <div className="ax-reveal mt-14 grid gap-10 border-t border-line pt-12 lg:grid-cols-2 lg:gap-14">
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight">Technologies we work with</h3>
                <ul className="mt-5 flex max-w-[34rem] flex-wrap gap-x-7 gap-y-2.5 text-ink-2">
                  {technologies.map((technology) => (
                    <li key={technology} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="h-3.5 w-1 -skew-x-[28deg] bg-brand" />
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight">
                  We build our own products, too
                </h3>
                <p className="mt-4 max-w-[54ch] leading-relaxed text-ink-2">
                  Vittarthi, a platform of free financial calculators, is one we designed,
                  built, and launched ourselves. The same hands build for our clients.
                </p>
                <ArrowLink href="/work" className="mt-3">
                  See our work
                </ArrowLink>
              </div>
            </div>
          </div>
        </section>

        <SplitList id="faq-heading" title="Working with us" items={SERVICE_FAQS} />

        <FinalCta
          title="Let's build something worth shipping."
          text="Tell us where you are: an idea, a stalled build, or a product that needs to scale. We'll tell you the honest path to production."
          label="Start a project"
        />
      </main>
      <Footer />
    </>
  );
}
