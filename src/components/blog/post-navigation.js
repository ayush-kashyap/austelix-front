import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

function PostLink({ post, label, icon: Icon, end = false }) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className={cn("ax-focus group block rounded-sm py-7", end && "md:col-start-2 md:text-right")}
    >
      <span className={cn("flex items-center gap-2 text-sm text-ink-2", end && "md:justify-end")}>
        {!end && <Icon size={16} aria-hidden="true" />}
        {label}
        {end && <Icon size={16} aria-hidden="true" />}
      </span>
      <span className="mt-1.5 line-clamp-2 text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-brand-text">
        {post.title}
      </span>
    </Link>
  );
}

function PostNavigation({ previous, next }) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Article navigation"
      className="grid divide-y divide-line border-y border-line md:grid-cols-2 md:gap-14 md:divide-y-0"
    >
      {previous && <PostLink post={previous} label="Previous" icon={ArrowLeft} />}
      {next && <PostLink post={next} label="Next" icon={ArrowRight} end />}
    </nav>
  );
}

export default PostNavigation;
