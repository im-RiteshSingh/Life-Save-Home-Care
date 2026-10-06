import { createFileRoute } from "@tanstack/react-router";
import { Images } from "lucide-react";
import { galleryPhotos } from "@/data/gallery";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { CtaBand } from "@/components/site/Cta";

export const Route = createFileRoute("/gallery")({
  head: () => pageMeta("Passenger Photo Gallery | Life Save Home Care Patna", "Passenger and care journey photographs shared with permission by Life Save Home Care in Patna.", "/gallery"),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHeader crumb="Gallery" title="Passenger Photo Gallery" intro="Care journeys shared with permission." />
      <section className="py-14">
        <div className="container-site">
          {galleryPhotos.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {galleryPhotos.map((photo) => (
                <figure key={photo.id} className="overflow-hidden rounded-lg border bg-card">
                  <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View full photo: ${photo.alt}`}>
                    <img src={photo.src} alt={photo.alt} width={1200} height={900} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  </a>
                  <figcaption className="p-4 text-sm text-muted-foreground">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <Images className="size-12 text-teal" aria-hidden="true" />
              <h2 className="mt-5 text-2xl font-bold">Photos coming soon</h2>
              <p className="mt-3 max-w-lg text-muted-foreground">Passenger photographs will appear here once permission to share them has been confirmed.</p>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}