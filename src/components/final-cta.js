import { ArrowRight } from "lucide-react";
import BarField from "./bar-field";
import ButtonLink from "./button-link";

function FinalCta({
  title = "Have a problem worth solving?",
  text = "Tell us what you're working on. We reply within one to two business days.",
  label = "Start a Conversation",
}) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden bg-[#c70a0e] font-manrope text-white"
    >
      <div className="ax-container ax-section">
        <h2
          id="cta-heading"
          className="ax-reveal max-w-[12ch] text-balance text-[clamp(2.5rem,6.6vw,5.75rem)] font-extrabold leading-[1.02] tracking-[-0.045em]"
        >
          {title}
        </h2>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white">
          {text}
        </p>
        <ButtonLink
          href="/contact-us"
          className="group mt-9 bg-white text-[#111111] hover:bg-[#111111] hover:text-white focus-visible:outline-white"
        >
          {label}
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </ButtonLink>
      </div>
      <BarField
        mono
        cols={16}
        rows={12}
        from={0.1}
        to={0.85}
        className="absolute -right-8 top-1/2 -z-10 hidden w-[46%] -translate-y-1/2 text-[#8f0709] lg:block"
      />
    </section>
  );
}

export default FinalCta;
