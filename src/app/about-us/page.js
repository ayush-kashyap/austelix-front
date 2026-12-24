import { Check } from "lucide-react";
import FinalCta from "@/components/final-cta";
import Footer from "@/components/footer";
import Header from "@/components/header";
import PageHero from "@/components/page-hero";
import SplitList from "@/components/split-list";
import StageList from "@/components/stage-list";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us — Austelix",
  description:
    "Austelix is a product company building around real problems. Meet the founding team and see how we discover challenges, build solutions, and measure impact.",
  path: "/about-us",
});

const APPROACH = [
  {
    title: "Discover",
    lead: "We begin by understanding.",
    description: [
      "Research is at the core of everything we do. We continuously explore industries, emerging trends, market gaps, and user experiences to identify challenges that are often overlooked or underserved.",
      "Rather than chasing ideas, we focus on discovering problems worth solving.",
    ],
  },
  {
    title: "Build",
    lead: "Once a challenge is validated, we create solutions that are practical, intuitive, and scalable.",
    description: [
      "Our process combines research, experimentation, design, and technology to transform insights into products that people can rely on.",
      "Every feature, workflow, and decision is guided by the needs of the users we serve.",
    ],
  },
  {
    title: "Impact",
    lead: "A successful product is defined by the value it creates.",
    description: [
      "We measure success through the outcomes our products help achieve, whether that means saving time, improving productivity, simplifying decisions, or creating new opportunities.",
      "Our goal is not simply to launch products. Our goal is to create meaningful impact through them.",
    ],
  },
];

const BELIEFS = [
  {
    title: "Problems deserve understanding",
    description:
      "The strongest solutions come from a deep understanding of the problem, not from assumptions.",
  },
  {
    title: "Simplicity creates adoption",
    description:
      "Technology should reduce complexity, not add to it. We create products that are easy to understand and easy to use.",
  },
  {
    title: "Value comes before growth",
    description:
      "Growth is a result of creating genuine value. We prioritize usefulness over trends and long-term trust over short-term gains.",
  },
  {
    title: "Continuous improvement matters",
    description:
      "Every product can become better. We listen, learn, iterate, and improve continuously.",
  },
];

const QUESTIONS = [
  "Is this solving a real problem?",
  "Does the solution create meaningful value?",
  "Can it improve the lives or work of the people who use it?",
  "Will it remain useful over time?",
];

const TEAM = [
  {
    name: "Jayesh Chaubey",
    role: "Founding Member & CEO",
    quote:
      "The challenges people face continue to evolve, and so do the opportunities to solve them.",
  },
  {
    name: "Ayush Kashyap",
    role: "Founding Member & CTO",
    quote:
      "Every challenge is a chance to innovate, every failure a lesson, and every launch a new beginning.",
  },
  {
    name: "Snehil Singh",
    role: "Founding Member & CPO",
    quote: "Every product we launch is another step toward that mission.",
  },
];

export default function AboutUs() {
  return (
    <>
      <Header active="about" />
      <main id="main" tabIndex={-1} className="font-manrope text-ink outline-none">
        <PageHero
          field={{ from: 0, to: 0.75 }}
          title={
            <>
              Building products around <span className="text-brand">real problems</span>
            </>
          }
          intro={
            <>
              <p>
                We are a product company focused on identifying meaningful challenges and
                creating solutions that make a measurable difference.
              </p>
              <p>
                Our journey begins long before a product is launched. Great products are not
                created from assumptions. They emerge from understanding people, studying
                their challenges, and finding better ways to help them move forward.
              </p>
            </>
          }
        />

        <section aria-labelledby="mission-heading" className="ax-section bg-surface">
          <div className="ax-container grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="ax-reveal">
              <h2 id="mission-heading" className="font-bold text-brand-text">
                Our mission
              </h2>
              <p className="mt-4 text-[clamp(1.625rem,2.9vw,2.5rem)] font-extrabold leading-[1.2] tracking-[-0.03em]">
                To discover meaningful challenges, build practical solutions, and create
                positive impact through products that improve everyday experiences.
              </p>
              <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-ink-2">
                We aim to develop products that help individuals and organizations make
                better decisions, work more effectively, and achieve their goals with
                confidence.
              </p>
            </div>
            <div className="ax-reveal">
              <h2 className="font-bold text-brand-text">Our vision</h2>
              <p className="mt-4 text-[clamp(1.625rem,2.9vw,2.5rem)] font-extrabold leading-[1.2] tracking-[-0.03em]">
                An ecosystem of trusted products.
              </p>
              <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-ink-2">
                We want to empower people to overcome challenges, unlock opportunities, and
                create better outcomes in their personal and professional lives.
              </p>
            </div>
          </div>
        </section>

        <StageList
          id="approach-heading"
          title="How we think, how we work, and how we measure success."
          stages={APPROACH}
        />

        <SplitList id="beliefs-heading" title="Principles we stand by" items={BELIEFS} />

        <section aria-labelledby="questions-heading" className="ax-section bg-surface">
          <div className="ax-container grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="ax-reveal">
              <h2 id="questions-heading" className="ax-h2 max-w-[14ch]">
                Products are long‑term commitments
              </h2>
              <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-ink-2">
                Before building anything, we ask a set of questions. Only when the answer is
                clear do we move forward.
              </p>
            </div>
            <ul className="ax-reveal rounded-2xl border border-line bg-canvas px-6 py-3 sm:px-9 sm:py-5">
              {QUESTIONS.map((question) => (
                <li
                  key={question}
                  className="flex gap-4 border-b border-line py-5 text-lg font-bold leading-snug last:border-b-0 lg:text-xl"
                >
                  <Check size={22} strokeWidth={2.4} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                  {question}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="team-heading" className="ax-section bg-canvas">
          <div className="ax-container">
            <div className="ax-reveal grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-14">
              <h2 id="team-heading" className="ax-h2 max-w-[16ch]">
                The people behind Austelix
              </h2>
              <p className="max-w-[54ch] text-[17px] leading-relaxed text-ink-2">
                As we grow, our commitment remains the same: to discover meaningful
                challenges, build purposeful products, and create lasting impact.
              </p>
            </div>
            <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16 lg:gap-14">
              {TEAM.map(({ name, role, quote }) => (
                <li key={name} className="ax-reveal flex flex-col border-t-[3px] border-ink pt-6">
                  <h3 className="text-[1.75rem] font-extrabold leading-tight tracking-tight">{name}</h3>
                  <p className="mt-1 font-semibold text-brand-text">{role}</p>
                  <blockquote className="mt-6 text-lg leading-relaxed text-ink-2">
                    “{quote}”
                  </blockquote>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
