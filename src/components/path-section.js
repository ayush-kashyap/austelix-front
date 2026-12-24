import ScrollPath from "./scroll-path";
import { cn } from "@/lib/utils";

/**
 * A section with its heading pinned beside a scroll-triggered vertical path.
 * Each step is { title, description, icon }, where icon is a Lucide component.
 */
export default function PathSection({ id, title, intro, steps, surface = false }) {
  const background = surface ? "bg-surface" : "bg-canvas";

  return (
    <section aria-labelledby={id} className={cn("ax-section font-manrope text-ink", background)}>
      <div className="ax-container grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="self-start lg:sticky lg:top-36">
          <h2 id={id} className="ax-h2 max-w-[13ch]">
            {title}
          </h2>
          {intro && (
            <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-ink-2">{intro}</p>
          )}
        </div>
        <ScrollPath
          markerBackground={background}
          steps={steps.map(({ icon: Icon, ...step }) => ({
            ...step,
            icon: <Icon size={26} strokeWidth={1.7} aria-hidden="true" />,
          }))}
        />
      </div>
    </section>
  );
}
