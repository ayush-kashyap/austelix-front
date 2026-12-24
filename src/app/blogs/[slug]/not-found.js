import ErrorPage from "@/components/error-page";

export default function BlogNotFound() {
  return (
    <ErrorPage
      active="blog"
      title="This article could not be found"
      text="The post you are looking for may have been moved or no longer exists."
      primary={{ href: "/blogs", label: "Back to all articles" }}
    />
  );
}
