import Image from "next/image";
import BarField from "@/components/bar-field";
import { cn } from "@/lib/utils";

/** Cover image, or the Austelix bar motif when a post has none. */
export default function PostCover({ post, sizes, eager = false, className }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-surface-2", className)}>
      {post.coverImage ? (
        <Image
          src={post.coverImage}
          alt=""
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      ) : (
        <BarField
          cols={14}
          rows={7}
          className="absolute left-1/2 top-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2"
        />
      )}
    </div>
  );
}
