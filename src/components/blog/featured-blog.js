import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PostCover from "./post-cover";
import PostMeta from "./post-meta";

function FeaturedBlog({ blog }) {
  if (!blog) return null;

  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="ax-focus group grid gap-7 rounded-2xl lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-14"
    >
      <PostCover
        post={blog}
        eager
        sizes="(max-width: 1024px) 100vw, 720px"
        className="aspect-[16/9]"
      />
      <div>
        <PostMeta post={blog} />
        <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.625rem)] font-extrabold leading-[1.12] tracking-[-0.03em] transition-colors group-hover:text-brand-text">
          {blog.title}
        </h2>
        {blog.excerpt && (
          <p className="mt-4 line-clamp-3 text-[17px] leading-relaxed text-ink-2">{blog.excerpt}</p>
        )}
        <span className="mt-6 inline-flex items-center gap-2 font-bold">
          Read article
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="text-brand transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </span>
      </div>
    </Link>
  );
}

export default FeaturedBlog;
