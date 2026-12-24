"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Vertical steps joined by a line that fills as the reader scrolls. Each step
 * lights up when the line reaches it. `icon` is a rendered element, because
 * this is a Client Component and cannot receive component functions as props.
 */
export default function ScrollPath({ steps, markerBackground = "bg-canvas", className }) {
  const listRef = useRef(null);
  const lineRef = useRef(null);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    let frame = 0;

    function measure() {
      frame = 0;
      const markers = [...list.querySelectorAll("[data-marker]")].map((marker) => {
        const box = marker.getBoundingClientRect();
        return box.top + box.height / 2;
      });
      const start = markers[0];
      const end = markers[markers.length - 1];
      // The line's tip follows a point 60% of the way down the screen.
      const tip = window.innerHeight * 0.6;
      const progress = Math.min(1, Math.max(0, (tip - start) / (end - start)));
      lineRef.current.style.transform = `scaleY(${progress})`;
      setReached(markers.filter((y) => y <= tip + 1).length);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={listRef} className={cn("relative", className)}>
      <ol>
      {steps.map(({ title, description, icon }, index) => {
        const active = index < reached;
        const isLast = index === steps.length - 1;
        return (
          <li
            key={title}
            className={cn(
              "relative flex gap-6 sm:gap-9 lg:gap-12",
              !isLast && "pb-20 sm:pb-28 lg:pb-44"
            )}
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute -bottom-7 left-7 top-7 w-[3px] -translate-x-1/2 bg-line lg:-bottom-8 lg:left-8 lg:top-8"
              />
            )}
            <span
              data-marker
              className={cn(
                "relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-[14px] border-2 transition-colors duration-300 motion-reduce:transition-none lg:h-16 lg:w-16",
                active
                  ? "border-brand bg-brand text-white"
                  : cn("border-line text-ink-2", markerBackground)
              )}
            >
              {icon}
            </span>
            <div className="pt-1.5">
              <h3
                className={cn(
                  "text-[clamp(1.875rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.035em] transition-colors duration-300 motion-reduce:transition-none",
                  active ? "text-ink" : "text-ink-2"
                )}
              >
                {title}
              </h3>
              <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-ink-2 lg:text-lg lg:leading-relaxed">
                {description}
              </p>
            </div>
          </li>
        );
      })}
      </ol>
      <FillLine lineRef={lineRef} listRef={listRef} />
    </div>
  );
}

/** The red line, sized to run from the first marker to the last. */
function FillLine({ lineRef, listRef }) {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    function resize() {
      const markers = list.querySelectorAll("[data-marker]");
      const first = markers[0].getBoundingClientRect();
      const last = markers[markers.length - 1].getBoundingClientRect();
      setHeight(last.top - first.top);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(list);
    return () => observer.disconnect();
  }, [listRef]);

  return (
    <div
      ref={lineRef}
      aria-hidden="true"
      style={{ height, transform: "scaleY(0)" }}
      className="absolute left-7 top-7 ml-[-1.5px] w-[3px] origin-top bg-brand lg:left-8 lg:top-8"
    />
  );
}
