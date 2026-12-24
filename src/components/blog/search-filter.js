"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

function SearchFilter({ query, onQueryChange, category, onCategoryChange, categories }) {
  return (
    <div className="flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map(({ name, count }) => {
          const active = name === category;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => onCategoryChange(name)}
              className={cn(
                "ax-focus h-11 cursor-pointer rounded-[10px] px-4 text-[15px] font-semibold transition-colors",
                active ? "bg-ink text-canvas" : "text-ink-2 hover:bg-surface-2 hover:text-ink"
              )}
            >
              {name} <span className="ml-1 text-sm font-normal opacity-80">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="relative w-full lg:max-w-sm">
        <Search
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-2"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search articles"
          aria-label="Search articles"
          className="block h-12 w-full rounded-[10px] border border-line bg-surface pl-11 pr-12 text-base outline-none transition-colors placeholder:text-ink-2 focus:border-ink focus:ring-1 focus:ring-ink"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange("")}
            aria-label="Clear search"
            className="ax-focus absolute right-0.5 top-0.5 grid h-11 w-11 cursor-pointer place-items-center rounded-[10px] text-ink-2 transition-colors hover:text-ink"
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchFilter;
