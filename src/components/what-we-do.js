import { services, technologies } from "@/data/services";
import ArrowLink from "./arrow-link";

function WhatWeDo() {
  return (
    <section aria-labelledby="services-heading" className="ax-section bg-surface font-manrope text-ink">
      <div className="ax-container">
        <div className="ax-reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="services-heading" className="ax-h2 max-w-[16ch]">
            Powerful solutions for modern businesses
          </h2>
          <ArrowLink href="/services">See all services</ArrowLink>
        </div>

        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-14">
          {services.map(({ icon: Icon, title, description }) => (
            <li key={title} className="ax-reveal flex gap-5 border-t border-line py-5 sm:py-7 lg:py-9">
              <Icon
                size={26}
                strokeWidth={1.6}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-brand"
              />
              <div>
                <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-2">{description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="ax-reveal mt-8 rounded-2xl bg-surface-2 px-6 py-7 sm:px-9 lg:flex lg:items-baseline lg:gap-14 lg:py-8">
          <h3 className="shrink-0 font-bold">Technologies we work with</h3>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2.5 text-ink-2 lg:mt-0">
            {technologies.map((technology) => (
              <li key={technology} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-3.5 w-1 -skew-x-[28deg] bg-brand" />
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default WhatWeDo;
