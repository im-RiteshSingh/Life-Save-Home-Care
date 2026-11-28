
import { createFileRoute, Link } from "@tanstack/react-router";
import { getBlogPosts } from "@/lib/blog";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";

export const Route = createFileRoute("/blog/")({
  loader: async () => getBlogPosts(),
  head: () =>
    pageMeta(
      "Home Healthcare Guides for Patna Families | Life Save Blog",
      "Practical guides on home nursing, ICU care at home, elderly care and ambulance transport for families in Patna.",
      "/blog"
    ),
  component: Blog,
});

function Blog() {
  const posts = Route.useLoaderData();

  return (
    <>
      <PageHeader
        crumb="Blog"
        title="Guides for families"
        intro="Clear, practical information to help you plan care at home."
      />

      <section className="py-14">
        <div className="container-site grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="flex flex-col rounded-2xl border bg-card p-6 shadow-card hover:border-primary/40 hover:shadow-lift"
            >
              <time
                dateTime={p.date}
                className="text-xs font-semibold text-teal"
              >
                {new Date(p.date).toLocaleDateString("en-IN", {
                  dateStyle: "medium",
                })}
              </time>

              <h2 className="mt-3 text-lg font-bold">{p.title}</h2>

              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {p.description}
              </p>

              <span className="mt-4 text-sm font-semibold text-primary">
                Read guide →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
