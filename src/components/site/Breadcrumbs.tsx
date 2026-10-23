import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; to?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1 text-muted-foreground">
        <li><Link to="/" className="hover:text-foreground hover:underline">Home</Link></li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-1">
            <ChevronRight className="size-3.5" aria-hidden="true" />
            {c.to ? <a href={c.to} className="hover:text-foreground hover:underline">{c.label}</a> : <span aria-current="page" className="text-foreground">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function breadcrumbLd(items: Crumb[], path: string) {
  const all = [{ label: "Home", to: "/" }, ...items];
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: c.to ?? path })),
    }),
  };
}



export function pageMeta(
  title: string,
  description: string,
  path: string,
  type = "website"
) {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `https://www.lifesavehomecare.com${canonicalPath}`;

  const socialImage = "https://www.lifesavehomecare.com/og-image.png";

  return {
    meta: [
      { title },
      { name: "description", content: description },

      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: socialImage },
      {
        property: "og:image:alt",
        content: "Life Save Home Care home healthcare and ambulance services in Patna",
      },

      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialImage },
      {
        name: "twitter:image:alt",
        content: "Life Save Home Care home healthcare and ambulance services in Patna",
      },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  };
}

