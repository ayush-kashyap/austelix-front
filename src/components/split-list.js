import { cn } from "@/lib/utils";

/** Heading on one side, a ruled list of titles and descriptions on the other. */
export default function SplitList({ id, title, intro, items, className }) {
  return (
    <section
      aria-labelledby={id}
      className={cn("ax-section bg-surface-2 font-manrope text-ink", className)}
    >
      <div className="ax-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
        <div className="self-start lg:sticky lg:top-32">
          <h2 id={id} className="ax-h2 max-w-[14ch]">
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-ink-2">{intro}</p>}
        </div>
        <ul>
          {items.map((item) => (
            <li
              key={item.title}
              className="ax-reveal grid gap-2 border-t border-ink/15 py-7 last:border-b sm:grid-cols-2 sm:items-baseline sm:gap-8 lg:py-9"
            >
              <h3 className="text-2xl font-extrabold leading-tight tracking-tight lg:text-[1.625rem]">
                {item.title}
              </h3>
              <p className="leading-relaxed text-ink-2">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
