import BlogCard from "./blog-card";

function RelatedPosts({ posts }) {
  if (!posts || posts.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="ax-section bg-surface">
      <div className="ax-container">
        <h2 id="related-heading" className="ax-h2">
          Related articles
        </h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.id} blog={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default RelatedPosts;
