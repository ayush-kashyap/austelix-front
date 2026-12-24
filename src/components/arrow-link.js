import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Inline text link with a trailing arrow. */
export default function ArrowLink({ children, className, ...props }) {
  return (
    <Link
      className={cn(
        "ax-focus group inline-flex min-h-11 items-center gap-2 rounded-sm font-bold text-ink transition-colors hover:text-brand-text",
        className
      )}
      {...props}
    >
      {children}
      <ArrowRight
        size={18}
        aria-hidden="true"
        className="text-brand transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
      />
    </Link>
  );
}
