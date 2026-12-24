import BarField from "./bar-field";
import { cn } from "@/lib/utils";

/**
 * Opening section for inner pages. `field` picks the stretch of the bar motif
 * to show beside the heading ({ from, to }); leave it out for a text-only hero.
 */
export default function PageHero({ title, intro, field, children, className }) {
  return (
    <section
      aria-labelledby="page-heading"
      className="overflow-hidden bg-canvas font-manrope text-ink"
    >
      <div
        className={cn(
          "ax-container grid gap-12 py-14 sm:py-20 lg:py-24",
          field && "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-16",
          className
        )}
      >
        <div>
          <h1 id="page-heading" className="ax-h1">
            {title}
          </h1>
          <div className="mt-7 max-w-[58ch] space-y-4 text-pretty text-lg leading-relaxed text-ink-2">
            {intro}
          </div>
          {children && <div className="mt-9">{children}</div>}
        </div>
        {field && (
          <BarField
            animate
            cols={14}
            rows={9}
            from={field.from}
            to={field.to}
            className="hidden lg:block"
          />
        )}
      </div>
    </section>
  );
}
