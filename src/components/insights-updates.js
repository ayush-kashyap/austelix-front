import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fetchAllBlogs } from "@/lib/blog-api";
import ArrowLink from "./arrow-link";
import PostMeta from "./blog/post-meta";

const TOPICS = [
  "Latest Product Launches",
  "Company Announcements",
  "Research & Insights",
  "Behind-the-Scenes Stories",
];

function LeadPost({ post }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="ax-focus ax-reveal group block rounded-2xl">
      {post.coverImage && (
        <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-2xl bg-surface-2">
          <Image
            src={post.coverImage}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 660px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        </div>
      )}
      <PostMeta post={post} />
      <h3 className="mt-2 text-[1.625rem] font-extrabold leading-tight tracking-tight transition-colors group-hover:text-brand-text lg:text-3xl">
        {post.title}
      </h3>
      {post.excerpt && (
        <p className="mt-3 line-clamp-3 max-w-[62ch] leading-relaxed text-ink-2">{post.excerpt}</p>
      )}
    </Link>
  );
}

/** Latest posts from the CMS, or the blog's topics when there are none to show. */
async function InsightsUpdates() {
  const posts = (await fetchAllBlogs()).filter((post) => post.slug && post.title).slice(0, 4);
  const [lead, ...rest] = posts;

  return (
    <section aria-labelledby="insights-heading" className="ax-section bg-surface font-manrope text-ink">
      <div className="ax-container">
        <div className="ax-reveal grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-14">
          <h2 id="insights-heading" className="ax-h2">
            Stories from our journey
          </h2>
          <div>
            <p className="max-w-[52ch] text-[17px] leading-relaxed text-ink-2">
              Company news, industry observations, and lessons learned while building
              products that matter.
            </p>
            <ArrowLink href="/blogs" className="mt-2">
              Visit our blog
            </ArrowLink>
          </div>
        </div>

        {lead ? (
          <div
            className={`mt-12 grid gap-12 lg:mt-16 lg:gap-14 ${rest.length ? "lg:grid-cols-2" : "max-w-3xl"}`}
          >
            <LeadPost post={lead} />
            {rest.length > 0 && (
              <ul>
                {rest.map((post) => (
                  <li key={post.slug} className="ax-reveal border-t border-line last:border-b">
                    <Link href={`/blogs/${post.slug}`} className="ax-focus group block py-7">
                      <PostMeta post={post} />
                      <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-brand-text">
                        {post.title}
                      </h3>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <ul className="mt-12 grid gap-x-14 sm:grid-cols-2 lg:mt-16">
            {TOPICS.map((topic) => (
              <li key={topic} className="ax-reveal border-t border-line">
                <Link
                  href="/blogs"
                  className="ax-focus group flex items-center justify-between gap-4 py-7 text-xl font-bold tracking-tight transition-colors hover:text-brand-text lg:text-2xl"
                >
                  {topic}
                  <ArrowRight
                    size={22}
                    aria-hidden="true"
                    className="shrink-0 text-brand transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default InsightsUpdates;
