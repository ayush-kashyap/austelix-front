import Link from "next/link";
import PostCover from "./post-cover";
import PostMeta from "./post-meta";

function BlogCard({ blog }) {
  return (
    <Link href={`/blogs/${blog.slug}`} className="ax-focus group block rounded-2xl">
      <PostCover
        post={blog}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
        className="aspect-[16/9]"
      />
      <PostMeta post={blog} className="mt-5" />
      <h3 className="mt-2 text-xl font-extrabold leading-snug tracking-tight transition-colors group-hover:text-brand-text">
        {blog.title}
      </h3>
      {blog.excerpt && (
        <p className="mt-2 line-clamp-2 leading-relaxed text-ink-2">{blog.excerpt}</p>
      )}
    </Link>
  );
}

export default BlogCard;
