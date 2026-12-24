import { formatDate } from "@/lib/blog";
import { cn } from "@/lib/utils";

/** "Category · Date · Read time", skipping whatever the post does not have. */
export default function PostMeta({ post, className }) {
  const parts = [
    post.category,
    post.publishedAt && formatDate(post.publishedAt),
    post.readTime,
  ].filter(Boolean);
  if (!parts.length) return null;

  return <p className={cn("text-sm text-ink-2", className)}>{parts.join(" · ")}</p>;
}
