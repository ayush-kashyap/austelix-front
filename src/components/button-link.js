import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "bg-brand text-white hover:bg-brand-hover",
  secondary: "border border-ink/25 text-ink hover:border-ink hover:bg-surface",
};

const SIZES = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-6 text-base",
};

/** Button styling, for the cases that need a real <button> or <a>. */
export function buttonClass({ variant = "primary", size = "lg", className } = {}) {
  return cn(
    "ax-focus inline-flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-[10px] font-manrope font-bold transition-colors duration-200",
    VARIANTS[variant],
    SIZES[size],
    className
  );
}

/** Site-wide call-to-action link. */
export default function ButtonLink({ variant, size, className, ...props }) {
  return <Link className={buttonClass({ variant, size, className })} {...props} />;
}
