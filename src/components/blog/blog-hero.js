import PageHero from "@/components/page-hero";

function BlogHero() {
  return (
    <PageHero
      title={
        <>
          Insights from <span className="text-brand">our journey</span>
        </>
      }
      intro={
        <p>
          Product updates, engineering notes, and lessons learned while building
          intelligent software that creates lasting impact.
        </p>
      }
      className="pb-10 sm:pb-12 lg:pb-14"
    />
  );
}

export default BlogHero;
