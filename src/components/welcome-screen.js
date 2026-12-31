import { ArrowRight } from "lucide-react";
import ButtonLink from "./button-link";
import BarField from "./bar-field";

function WelcomeScreen() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="overflow-hidden bg-canvas font-manrope text-ink transition-colors duration-200"
    >
      <div className="ax-container flex flex-col justify-between gap-12 pb-12 pt-12 sm:pt-16 lg:min-h-[calc(100svh-76px)] lg:max-h-[1000px] lg:gap-10 lg:pb-12 lg:pt-[clamp(2.5rem,7vh,5rem)]">
        <div className="grid items-end gap-7 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:gap-14">
          <h1
            id="hero-heading"
            className="text-[clamp(1.625rem,8.4vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.04em] lg:text-[clamp(3.25rem,5.3vw,4.75rem)]"
          >
            <span className="block">We discover problems.</span>{" "}
            <span className="block">We build solutions.</span>{" "}
            <span className="block">
              We create <span className="text-brand">impact.</span>
            </span>
          </h1>

          <div className="lg:pb-2">
            <p className="max-w-[46ch] text-lg leading-relaxed text-ink-2">
              Austelix builds intelligent digital products that simplify challenges and
              create meaningful outcomes.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact-us" className="group">
                Let&apos;s Talk
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </ButtonLink>
              <ButtonLink href="/about-us" variant="secondary">
                About Austelix
              </ButtonLink>
            </div>
          </div>
        </div>

        <div>
          <BarField animate cols={40} rows={9} className="hidden sm:block" />
          <BarField animate cols={13} rows={8} className="sm:hidden" />
        </div>
      </div>
    </section>
  );
}

export default WelcomeScreen;
