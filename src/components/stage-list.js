import BarField from "./bar-field";

/** The stretch of the bar motif that belongs to Discover, Build and Impact. */
const FIELDS = [
  { from: 0, to: 0.3 },
  { from: 0.4, to: 0.68 },
  { from: 0.86, to: 1 },
];

/**
 * The three Austelix stages, each with its state of the bar motif.
 * Always dark: the `dark` class re-scopes the theme tokens for this section.
 */
export default function StageList({ id, title, stages }) {
  return (
    <section aria-labelledby={id} className="dark ax-section bg-canvas font-manrope text-ink">
      <div className="ax-container">
        <h2 id={id} className="ax-h2 ax-reveal max-w-[22ch]">
          {title}
        </h2>

        <ol className="mt-12 lg:mt-20">
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              className="ax-reveal grid grid-cols-[auto_minmax(0,8rem)] items-center justify-between gap-6 border-t border-line py-9 md:items-start md:py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_minmax(0,0.8fr)] lg:items-center lg:gap-14 lg:py-14"
            >
              <h3 className="text-[clamp(2.75rem,6vw,5.25rem)] font-extrabold leading-none tracking-[-0.045em]">
                {stage.title}
              </h3>
              <BarField
                cols={9}
                rows={4}
                {...FIELDS[index]}
                className="md:hidden lg:order-last lg:block"
              />
              <div className="col-span-2 md:col-span-1">
                <p className="text-xl font-bold leading-snug tracking-tight">{stage.lead}</p>
                {[stage.description].flat().map((paragraph) => (
                  <p key={paragraph} className="mt-3 max-w-[58ch] leading-relaxed text-ink-2">
                    {paragraph}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
