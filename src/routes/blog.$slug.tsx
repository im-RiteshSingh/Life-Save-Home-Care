
import { createFileRoute, notFound } from "@tanstack/react-router";
import { posts } from "@/data/blog";
import { DISCLAIMER } from "@/lib/site";
import {
  Breadcrumbs,
  breadcrumbLd,
  pageMeta,
} from "@/components/site/Breadcrumbs";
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
      ...pageMeta(
        `${loaderData.title} | Life Save Home Care`,
        loaderData.description,
        path,
        "article"
      ),
      scripts: [
        breadcrumbLd(
          [
            { label: "Blog", to: "/blog" },
            { label: loaderData.title },
          ],
          path
        ),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: loaderData.title,
            datePublished: loaderData.date,
            publisher: {
              "@type": "Organization",
              name: "Life Save Home Care",
            },
          }),
        },
      ],
    };
  },

  component: PostPage,
});

function PostPage() {
  const p = Route.useLoaderData();

  const bannerColor =
    p.slug === "icu-setup-at-home-what-families-should-know"
      ? "bg-gradient-to-r from-teal-800 via-teal-600 to-emerald-500"
      : p.slug === "road-vs-train-vs-air-ambulance"
        ? "bg-gradient-to-r from-orange-700 via-red-600 to-orange-400"
        : "bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-500";

  return (
    <>
      <article className="container-site max-w-5xl py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: "Blog", to: "/blog" },
            { label: p.title },
          ]}
        />

        {/* Coloured title banner */}
        <header
          className={`relative mt-6 overflow-hidden rounded-3xl p-6 text-white shadow-lg sm:p-10 ${bannerColor}`}
        >
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
              Life Save Home Care · Healthcare Blog
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {p.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {p.description}
            </p>

            <p className="mt-5 text-sm font-medium text-white/80">
              Published: {p.date}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 size-56 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 right-24 size-48 rounded-full bg-white/10 blur-3xl"
          />
        </header>

       {/* Blog cover image */}
{/* Blog cover image or ambulance video */}
<div className="mt-8 overflow-hidden rounded-2xl border bg-black shadow-md">
  {p.slug === "road-vs-train-vs-air-ambulance" ? (
    <video
      className="aspect-video w-full object-contain"
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
    >
      <source
        src="/blog/ambulance-transfer.mp4"
        type="video/mp4"
      />
      Your browser does not support video playback.
    </video>
  ) : (
    <img
      src={p.image}
      alt={p.title}
      className="h-64 w-full object-cover sm:h-80 lg:h-[420px]"
      width={1200}
      height={800}
      fetchPriority="high"
    />
  )}
</div>

        {/* Blog article content */}
        <div className="mx-auto mt-10 max-w-3xl">
          {p.sections.map((s) => (
            <section
              key={s.h}
              className="mt-8 rounded-2xl border bg-card p-5 shadow-sm sm:p-7"
            >
              <div
                className={`mb-4 h-1.5 w-16 rounded-full ${
                  p.slug === "icu-setup-at-home-what-families-should-know"
                    ? "bg-gradient-to-r from-teal-600 to-emerald-400"
                    : p.slug === "road-vs-train-vs-air-ambulance"
                      ? "bg-gradient-to-r from-orange-600 to-red-400"
                      : "bg-gradient-to-r from-blue-600 to-cyan-400"
                }`}
              />

              <h2 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                {s.h}
              </h2>

              {s.p.map((t) => (
                <p
                  key={t}
                  className="mt-4 leading-7 text-foreground/80"
                >
                  {t}
                </p>
              ))}
            </section>
          ))}

          {/* Related services */}
          <aside className="mt-10 rounded-2xl border bg-primary-soft p-6 sm:p-8">
            <h2 className="text-xl font-bold">Related services</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Explore related healthcare services from Life Save Home Care.
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {p.related.map((r) => (
                <li key={r}>
                  <a
                    href={`/${r}`}
                    className="inline-block rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {nameFor(r)}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
            This article is general information, not medical advice.{" "}
            {DISCLAIMER}
          </p>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
