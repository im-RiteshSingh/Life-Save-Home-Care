
import { createFileRoute, notFound } from "@tanstack/react-router";

import { getBlogPosts } from "@/lib/blog";

import { DISCLAIMER } from "@/lib/site";

import {
  Breadcrumbs,
  breadcrumbLd,
  pageMeta,
} from "@/components/site/Breadcrumbs";

import { CtaBand } from "@/components/site/Cta";

import { nameFor } from "@/components/site/links";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) throw notFound();

  return post;
},

 head: ({ loaderData, params }) => {
  if (!loaderData) return {};

  const path = `/blog/${params.slug}`;

  return {
    ...pageMeta(
      loaderData.meta_title || `${loaderData.title} | Life Save Home Care`,
      loaderData.meta_description || loaderData.description,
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

  const isTechnologyBlog =
    p.slug === "future-of-home-healthcare-technology-patient-care";

  const isDoctorBlog =
    p.slug === "doctor-consultation-at-home-patna";

  const isPostSurgeryBlog =
  p.slug === "post-surgery-care-at-home-patna";

  const isHomeCareBlog =
  p.slug === "home-care-services";

  const isNursingSupportBlog =
  p.slug === "how-home-nursing-supports-patients-and-families";

  const isPatnaDelhiTrainBlog =
  p.slug === "train-ambulance-patna-to-delhi";

  const isPatnaKolkataTrainBlog =
  p.slug === "train-ambulance-patna-to-kolkata";

  const isPatnaMumbaiTrainBlog =
  p.slug === "train-ambulance-patna-to-mumbai";

  const isEmergencyPreparednessBlog =
  p.slug === "medical-emergency-preparedness-guide-for-families";

  // Service links used in the technology blog
  const serviceLinks = [
    {
      label: "Doctor Consultation at Home",
      url: "/doctor-visit-at-home-patna",
    },
    {
      label: "doctor consultation",
      url: "/doctor-visit-at-home-patna",
    },
    {
      label: "nursing care",
      url: "/nursing-care-at-home-patna",
    },
    {
      label: "ICU setup",
      url: "/icu-setup-critical-care-at-home",
    },
    {
      label: "physiotherapy",
      url: "/physiotherapy-at-home-patna",
    },
    {
      label: "train ambulance ",
      url: "/train-ambulance-patna",
    },
    {
      label: "road, train and air ambulance services",
      url: "/ambulance-services-patna",
    },
    {
      label: "road, train and air ambulance",
      url: "/ambulance-services-patna",
    },
    {
      label:"www.lifesavehomecare.com",
      url: "/",
    },
  ];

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

        {/* Title banner */}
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

        {/* Request a Callback CTA */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-black sm:text-xl">
              Need Medical Assistance?
            </h2>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Share your requirements with our team. We will help you
              with the available healthcare services.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-md transition-all hover:opacity-90 sm:w-auto"
          >
            Request a Callback
          </a>
        </div>

       {/* Blog cover image or ambulance video */}
<div className="mt-8 mb-8 w-full overflow-hidden rounded-2xl border bg-white shadow-md">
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
      className="block h-auto w-full object-contain"
      width={1200}
      height={800}
      fetchPriority="high"
    />
  )}
</div>

        {/* Blog article content */}
        <div className="mx-auto mt-10 max-w-3xl">
          {p.sections.map((s) => {
          
          const isFaq =
  (
    isDoctorBlog ||
    isTechnologyBlog ||
    isPostSurgeryBlog ||
    isPatnaDelhiTrainBlog ||
    isPatnaKolkataTrainBlog ||
     isPatnaMumbaiTrainBlog ||
     isEmergencyPreparednessBlog
  ) &&
  (
    s.h.toLowerCase().includes("frequently asked questions") ||
    s.h.toLowerCase().includes("faqs")
  );

const shouldFormatBlog =
  isDoctorBlog ||
  isTechnologyBlog ||
  isPostSurgeryBlog ||
  isHomeCareBlog ||
  isNursingSupportBlog ||
  isPatnaDelhiTrainBlog ||
  isPatnaKolkataTrainBlog ||
  isPatnaMumbaiTrainBlog ||
  isEmergencyPreparednessBlog;

            return (
              <section
                key={s.h}
                className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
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

                <h2 className="text-xl font-extrabold leading-snug text-black sm:text-2xl">
                  {s.h}
                </h2>

                <div className="mt-5 space-y-4">
                  {s.p.map((t, index) => {
                    // Preserve the original layout for existing blogs
                    if (!shouldFormatBlog) {
                      return (
                        <p
                          key={index}
                          className="leading-7 text-slate-700"
                        >
                          {t}
                        </p>
                      );
                    }

                    // Display FAQ questions and answers separately
   

                    // Convert comma-separated health assessment items into bullets
                    if (
                      s.h === "What Is Doctor Consultation at Home?" &&
                      t.startsWith("General health assessment")
                    ) {
                      const items = t.split(", ");

                      return (
                        <ul
                          key={index}
                          className="ml-1 space-y-3"
                        >
                          {items.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="flex items-start gap-3 leading-7 text-slate-700"
                            >
                              <span className="mt-3 size-2 shrink-0 rounded-full bg-blue-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }

                    // Convert semicolon-separated patient groups into bullets
                    if (
                      s.h.startsWith(
                        "Doctor Consultation at Home in Patna:"
                      ) &&
                      t.startsWith("A home consultation may be useful")
                    ) {
                      const items = t
                        .replace(
                          "A home consultation may be useful for patients experiencing ",
                          ""
                        )
                        .split("; ");

                      return (
                        <div key={index}>
                          <p className="leading-7 text-slate-700">
                            A home consultation may be useful for patients experiencing:
                          </p>

                          <ul className="mt-3 space-y-2">
                            {items.map((item, itemIndex) => (
                              <li
                                key={itemIndex}
                                className="flex items-start gap-3 leading-7 text-slate-700"
                              >
                                <span className="mt-3 size-2 shrink-0 rounded-full bg-blue-600" />
                                <span>{item.replace(/;$/, "")}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    }

                    // Highlight labels before colons
                    const labelMatch = t.match(
                      /^((?:Step \d+ – )?[^:]{2,70}:)(.*)$/s
                    );

                    const label = labelMatch
                      ? labelMatch[1]
                      : "";

                    const content = labelMatch
                      ? (labelMatch[2] ?? "")
                      : t;

                    // Use technology service links only in the technology blog.
                    // The doctor blog links only the doctor consultation phrase.
const linksToShow = isEmergencyPreparednessBlog
  ? [
      {
        label: "Life Save Home Care Private Limited",
        url: "/",
      },
      {
        label: "Life Save Home Care",
        url: "/",
      },
      {
        label: "home healthcare support",
        url: "/services",
      },
      {
        label: "home healthcare services",
        url: "/services",
      },
      {
        label: "home nursing support",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "home nursing",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "nursing care",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "doctor visits",
        url: "/doctor-visit-at-home-patna",
      },
      {
        label: "doctor's contact details",
        url: "/doctor-visit-at-home-patna",
      },
      {
        label: "physiotherapy",
        url: "/physiotherapy-at-home-patna",
      },
      {
        label: "ICU setup assistance",
        url: "/icu-setup-critical-care-at-home",
      },
      {
        label: "ICU setup",
        url: "/icu-setup-critical-care-at-home",
      },
      {
        label: "ambulance services",
        url: "/ambulance-services-patna",
      },
      {
        label: "ambulance",
        url: "/ambulance-services-patna",
      },
      {
        label: "home care services",
        url: "/",
      },
    ]
  : isPatnaMumbaiTrainBlog                    
  ? [
      {
        label: "Life Save Home Care Private Limited",
        url: "/",
      },
      {
        label: "Life Save Home Care",
        url: "/",
      },
      {
        label: "train ambulance arrangement",
        url: "/train-ambulance-patna",
      },
      {
        label: "train ambulance journey",
        url: "/train-ambulance-patna",
      },
      {
        label: "train ambulance",
        url: "/train-ambulance-patna",
      },
      {
        label: "road transportation",
        url: "/ambulance-services-patna",
      },
      {
        label: "road transportation support",
        url: "/ambulance-services-patna",
      },
      {
        label: "patient care",
        url: "/services",
      },
      {
        label: "home healthcare",
        url: "/services",
      },
      {
        label: "medical transportation",
        url: "/ambulance-services-patna",
      },
    ]
  : isPatnaKolkataTrainBlog
    ? [

     
      // Company information
      {
        label: "Life Save Home Care Private Limited",
        url: "/",
      },
      {
        label: "Life Save Home Care",
        url: "/",
      },

      // Train ambulance services
      {
        label: "train ambulance services",
        url: "/train-ambulance-patna",
      },
      {
        label: "train ambulance service",
        url: "/train-ambulance-patna",
      },
      {
        label: "train ambulance arrangement",
        url: "/train-ambulance-patna",
      },
      {
        label: "train ambulance transfers",
        url: "/train-ambulance-patna",
      },
      {
        label: "train ambulance transfer",
        url: "/train-ambulance-patna",
      },
      {
        label: "train ambulance",
        url: "/train-ambulance-patna",
      },

      // Road ambulance services
      {
        label: "road ambulance support",
        url: "/ambulance-services-patna",
      },
      {
        label: "road ambulance",
        url: "/ambulance-services-patna",
      },

      // Home healthcare services
      {
        label: "home healthcare services",
        url: "/services",
      },
      {
        label: "home healthcare",
        url: "/services",
      },

      // Nursing care
      {
        label: "home nursing",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "nursing care",
        url: "/nursing-care-at-home-patna",
      },

      // Specialized healthcare services
      {
        label: "ICU setup",
        url: "/icu-setup-critical-care-at-home",
      },
      {
        label: "doctor consultation",
        url: "/doctor-visit-at-home-patna",
      },
      {
        label: "physiotherapy",
        url: "/physiotherapy-at-home-patna",
      },
      {
        label: "post-operative care",
        url: "/post-operative-care-at-home",
      },
    ]
  : isPatnaDelhiTrainBlog
    ? [
                      // Company name
      {
        label: "Life Save Home Care",
        url: "/",
      },

      // Train ambulance services
      {
        label: "train ambulance services",
        url: "/train-ambulance-patna",
      },
      {
        label: "train ambulance",
        url: "/train-ambulance-patna",
      },
      {
        label: "train ambulance from Patna to Delhi",
        url: "/train-ambulance-patna",
      },

      // Road ambulance services
      {
        label: "road ambulance",
        url: "/ambulance-services-patna",
      },
      {
        label: "road transportation",
        url: "/ambulance-services-patna",
      },
      {
        label: "road ambulance transportation",
        url: "/ambulance-services-patna",
      },

      // Home healthcare services
      {
        label: "home nursing",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "nursing care",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "home healthcare",
        url: "/services",
      },
    ]
  : isNursingSupportBlog
  ? [
      // Company name → Homepage
      {
        label: "Life Save Home Care",
        url: "/",
      },

      // Nursing-related phrases → Nursing service page
      {
        label: "home-based nursing support",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "home nursing",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "nursing support",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "nursing assistance",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "nursing professionals",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "professional nursing activities",
        url: "/nursing-care-at-home-patna",
      },

      // General home healthcare phrases → Services page
      {
        label: "home healthcare arrangements",
        url: "/services",
      },
      {
        label: "home healthcare support",
        url: "/services",
      },
    ]
  : isHomeCareBlog    ? [
      {
        label: "Life Save Home Care Pvt. Ltd.",
        url: "/",
      },
      {
        label: "Life Save Home Care",
        url: "/",
      },
      {
        label: "home care services in Patna",
        url: "/",
      },
      {
        label: "home healthcare services in Patna",
        url: "/",
      },
      {
        label: "patient care services in Patna",
        url: "/",
      },
      {
        label: "nursing care at home in Patna",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "nursing care",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "elderly care at home",
        url: "/nursing-care-at-home-patna",
      },
      {
        label: "physiotherapy at home",
        url: "/physiotherapy-at-home-patna",
      },
      {
        label: "physiotherapy",
        url: "/physiotherapy-at-home-patna",
      },
      {
        label: "doctor consultation at home",
        url: "/doctor-visit-at-home-patna",
      },
      {
        label: "doctor consultations",
        url: "/doctor-visit-at-home-patna",
      },
      {
        label: "blood tests and diagnostic support",
        url: "/blood-test-at-home-patna",
      },
      {
        label: "blood tests",
        url: "/blood-test-at-home-patna",
      },
      {
        label: "blood test",
        url: "/blood-test-at-home-patna",
      },
      {
        label: "ICU setup at home",
        url: "/icu-setup-critical-care-at-home",
      },
      {
        label: "ICU setup",
        url: "/icu-setup-critical-care-at-home",
      },
      {
        label: "post-operative recovery assistance",
        url: "/post-operative-care-at-home",
      },
      {
        label: "post-operative care",
        url: "/post-operative-care-at-home",
      },
      {
        label: "www.lifesavehomecare.com",
        url: "/",
      },
    ]
  : isTechnologyBlog
    ? serviceLinks
    : isPostSurgeryBlog
      ? [
          {
            label: "Life Save Home Care Pvt. Ltd.",
            url: "/",
          },
          {
            label: "Life Save Home Care",
            url: "/",
          },
          {
            label: "nursing care at home in Patna",
            url: "/nursing-care-at-home-patna",
          },
          {
            label: "doctor consultations",
            url: "/doctor-visit-at-home-patna",
          },
          {
            label: "physiotherapy",
            url: "/physiotherapy-at-home-patna",
          },
          {
            label: "home healthcare services",
            url: "/",
          },
        ]
      : [
          {
            label: "doctor consultation at home",
            url: "/doctor-visit-at-home-patna",
          },
        ];

                    // Escape special characters before building the regex
                    const linkPattern = new RegExp(
                      `(${linksToShow
                        .map((link) =>
                          link.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
                        )
                        .sort((a, b) => b.length - a.length)
                        .join("|")})`,
                      "gi"
                    );

                    const parts = content.split(linkPattern);
                    const renderLinkedText = (text: string) => {
                    const textParts = text.split(linkPattern);

                    return textParts.map((part, partIndex) => {
                    const matchedLink = linksToShow.find(
                    (link) => link.label.toLowerCase() === part.toLowerCase()
                    );

                   if (matchedLink) {
                  return (
                  <a
                  key={partIndex}
                  href={matchedLink.url}
                   className="font-medium text-primary underline decoration-transparent underline-offset-4 transition-colors hover:text-primary/80 hover:decoration-current"
                    >
                    {part}
                    </a>
                   );
                    }

                return part;
                });
                  };

                  // Display FAQ questions and answers with internal links
              if (isFaq) {
              const isQuestion = /^(?:Q\d+|\d+)\.\s*.+\?$/.test(t.trim());

             const previousIsQuestion =
             index > 0 &&
                      /^(?:Q\d+|\d+)\.\s*.+\?$/.test((s.p[index - 1] ?? "").trim());

           if (previousIsQuestion) {
            return null;
              }

           if (isQuestion) {
          const answer = s.p[index + 1] ?? "";

          return (
          <div
        key={index}
        className="rounded-xl border border-slate-200 bg-slate-50 p-5"
      >
        <h3 className="font-bold leading-7 text-black">
          {renderLinkedText(t.trim())}
        </h3>

        <p className="mt-2 leading-7 text-slate-700">
          {renderLinkedText(answer.trim())}
        </p>
      </div>
    );
  }

  const match = t.match(/^((?:Q\d+|\d+)\.\s*[^?]+\?)(.*)$/s);

  if (match) {
    return (
      <div
        key={index}
        className="rounded-xl border border-slate-200 bg-slate-50 p-5"
      >
        <h3 className="font-bold leading-7 text-black">
          {renderLinkedText((match[1] ?? "").trim())}
        </h3>

        <p className="mt-2 leading-7 text-slate-700">
          {renderLinkedText((match[2] ?? "").trim())}
        </p>
      </div>
    );
  }

  return (
    <p key={index} className="leading-7 text-slate-700">
      {renderLinkedText(t)}
    </p>
  );
}

                    return (
                      <p
                        key={index}
                        className="leading-7 text-slate-700"
                      >
                        {label && (
                          <strong className="font-bold text-black">
                            {label}
                          </strong>
                        )}

                        {parts.map((part, partIndex) => {
                          const matchedLink = linksToShow.find(
                            (link) =>
                              link.label.toLowerCase() ===
                              part.toLowerCase()
                          );

                          return matchedLink ? (
                            <a
                              key={partIndex}
                              href={matchedLink.url}
                              className="font-medium text-primary no-underline transition-colors hover:text-primary/80 hover:underline"
                            >
                              {part}
                            </a>
                          ) : (
                            part
                          );
                        })}
                      </p>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Related services */}
          <aside className="mt-10 rounded-2xl border bg-primary-soft p-6 sm:p-8">
            <h2 className="text-xl font-bold text-black">
              Related services
            </h2>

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

          {/* Disclaimer */}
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
