
import { createFileRoute, notFound } from "@tanstack/react-router";

import { LocationPage } from "@/components/site/LocationPage";
import { getLocation } from "@/data/locations";
import {
  breadcrumbLd,
  pageMeta,
} from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/home-healthcare/$city")({
  loader: ({ params }) => {
    const location = getLocation(params.city);

    if (!location) {
      throw notFound();
    }

    return { location };
  },

  head: ({ loaderData }) => {
    const location = loaderData?.location;

    if (!location) {
      return {};
    }

    const path = `/home-healthcare/${location.slug}`;

    const seo = pageMeta(
      location.metaTitle,
      location.metaDescription,
      path
    );

    return {
      ...seo,

      meta: [
        ...(seo.meta ?? []),
        {
          name: "robots",
          content: "index, follow",
        },
      ],

      scripts: [
        breadcrumbLd(
          [
            { label: "Service Areas", to: "/service-areas" },
            {
              label: `Home Healthcare Services in ${location.city}`,
            },
          ],
          path
        ),
      ],
    };
  },

  component: LocationRoute,
});

function LocationRoute() {
  const { location } = Route.useLoaderData();

  return <LocationPage location={location} />;
}
