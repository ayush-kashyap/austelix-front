import { cn } from "@/lib/utils";

const CELL_W = 32;
const CELL_H = 38;
const REST_ANGLE = 28; // the slant of the AX mark

/** Small seeded generator, so server and client always draw the same field. */
function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function smoothstep(from, to, value) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

function buildBars(cols, rows, from, to) {
  const random = seededRandom(4217);
  const bars = [];
  for (let col = 0; col < cols; col++) {
    const t = from + ((to - from) * col) / (cols - 1);
    const chaos = 1 - smoothstep(0.12, 0.68, t);
    for (let row = 0; row < rows; row++) {
      const height = 15 + 13 * (1 - chaos) + random() * 8 * chaos;
      const jitterX = (random() - 0.5) * 20 * chaos;
      const jitterY = (random() - 0.5) * 20 * chaos;
      const angle = REST_ANGLE + (random() - 0.5) * 220 * chaos;
      const tone = random();
      const isRed = tone < smoothstep(0.52, 0.94, t);
      const isInk = tone < smoothstep(0.05, 0.6, t);
      bars.push({
        key: `${col}-${row}`,
        x: ((col + 0.5) * CELL_W + jitterX - 4).toFixed(1),
        y: ((row + 0.5) * CELL_H + jitterY - height / 2).toFixed(1),
        height: height.toFixed(1),
        angle: `${angle.toFixed(0)}deg`,
        delay: `${Math.round(t * 700 + random() * 120)}ms`,
        fill: isRed ? "fill-brand" : isInk ? "fill-ink" : "fill-ink-3/60",
      });
    }
  }
  return bars;
}

/**
 * The Austelix motif: scattered marks fall into line and resolve into red.
 * `from` and `to` (0-1) pick which stretch of that journey to draw. Decorative.
 */
export default function BarField({
  cols,
  rows,
  from = 0,
  to = 1,
  animate = false,
  mono = false,
  className,
}) {
  return (
    <svg
      viewBox={`0 0 ${cols * CELL_W} ${rows * CELL_H}`}
      className={cn("h-auto w-full overflow-visible", className)}
      aria-hidden="true"
      focusable="false"
    >
      {buildBars(cols, rows, from, to).map((bar) => (
        <rect
          key={bar.key}
          x={bar.x}
          y={bar.y}
          width="8"
          height={bar.height}
          rx="1"
          className={cn("ax-bar", animate && "ax-bar-in", mono ? "fill-current" : bar.fill)}
          style={{ "--r": bar.angle, "--d": animate ? bar.delay : undefined }}
        />
      ))}
    </svg>
  );
}
