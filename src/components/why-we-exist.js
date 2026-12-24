import ArrowLink from "./arrow-link";

function WhyWeExist() {
  return (
    <section aria-labelledby="why-heading" className="ax-section bg-surface font-manrope text-ink">
      <div className="ax-container">
        <h2
          id="why-heading"
          className="ax-reveal max-w-[17ch] text-[clamp(2.25rem,5.6vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.04em]"
        >
          Technology should <span className="text-brand">simplify</span> life, not
          complicate it.
        </h2>

        <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-2 lg:gap-14">
          <p className="ax-reveal max-w-[26ch] text-2xl font-bold leading-snug tracking-tight sm:text-[1.75rem]">
            Our mission is to build products that people trust, rely on, and return to
            every day.
          </p>
          <div className="ax-reveal max-w-[60ch] space-y-5 text-[17px] leading-relaxed text-ink-2">
            <p>
              Too many products are built around trends rather than real needs. We believe
              great products begin with understanding people, identifying genuine
              challenges, and creating solutions that deliver lasting value.
            </p>
            <p>
              Austelix is a product-focused company. Our approach combines thoughtful
              strategy, practical innovation, and a deep commitment to solving real-world
              problems. As we grow, our purpose remains unchanged: build products that make
              a difference.
            </p>
            <ArrowLink href="/about-us">More about Austelix</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyWeExist;
