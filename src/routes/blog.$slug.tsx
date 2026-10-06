import { createFileRoute, notFound } from "@tanstack/react-router";
import { posts } from "@/data/blog";
import { DISCLAIMER } from "@/lib/site";
import { Breadcrumbs, breadcrumbLd, pageMeta } from "@/components/site/Breadcrumbs";
import { CtaBand } from "@/components/site/Cta";
import { nameFor } from "@/components/site/links";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {};
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta(`${loaderData.title} | Life Save Home Care`, loaderData.description, path, "article"),
      scripts: [
        breadcrumbLd([{ label: "Blog", to: "/blog" }, { label: loaderData.title }], path),
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: loaderData.title, datePublished: loaderData.date, publisher: { "@type": "Organization", name: "Life Save Home Care" } }) },
      ],
    };
  },
  component: PostPage,
});

function PostPage() {
  const p = Route.useLoaderData();
  return (
    <>
      <article className="container-site max-w-3xl py-12">
        <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: p.title }]} />
        <h1 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl">{p.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{p.description}</p>
        {p.sections.map((s) => (
          <section key={s.h}>
            <h2 className="mt-10 text-2xl font-bold">{s.h}</h2>
            {s.p.map((t) => <p key={t} className="mt-4 leading-relaxed text-foreground/85">{t}</p>)}
          </section>
        ))}
        <aside className="mt-10 rounded-2xl border bg-primary-soft p-6">
          <h2 className="font-bold">Related services</h2>
          <ul className="mt-3 flex flex-wrap gap-2">{p.related.map((r) => <li key={r}><a href={`/${r}`} className="inline-block rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary">{nameFor(r)}</a></li>)}</ul>
        </aside>
        <p className="mt-8 text-xs text-muted-foreground">This article is general information, not medical advice. {DISCLAIMER}</p>
      </article>
      <CtaBand />
    </>
  );
}
