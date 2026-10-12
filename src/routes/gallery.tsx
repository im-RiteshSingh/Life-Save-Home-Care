
import { createFileRoute } from "@tanstack/react-router";
import { Images, Play } from "lucide-react";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { CtaBand } from "@/components/site/Cta";




const galleryItems = [
  {
    id: "photo-1",
    type: "image",
    src: "/gallery/photo-1.jpg",
    alt: "Life Save Home Care original photo 1",
    caption: "Patient sitting upright in an armchair with medical tube support.",
  },
  {
    id: "photo-2",
    type: "image",
    src: "/gallery/photo-2.jpg",
    alt: "Life Save Home Care original photo 2",
    caption: "patient resting in bed with medical tubing for supportive care.",
  },
  {
    id: "photo-3",
    type: "image",
    src: "/gallery/photo-3.jpg",
    alt: "Life Save Home Care original photo 3",
    caption: "I.C.U. SET-UP",
  },
  {
    id: "photo-4",
    type: "image",
    src: "/gallery/photo-4.jpg",
    alt: "Life Save Home Care original photo 4",
    caption: "I.C.U. SET-UP at Home",
  },
  {
    id: "photo-5",
    type: "image",
    src: "/gallery/photo-5.jpg",
    alt: "Life Save Home Care original photo 5",
    caption: "An elderly patient receiving intensive medical care and continuous vital monitoring",
  },
  {
    id: "photo-6",
    type: "image",
    src: "/gallery/photo-6.jpg",
    alt: "Life Save Home Care original photo 6",
    caption: "An elderly patient receiving intensive medical care and continuous vital monitoring",
  },
  {
    id: "photo-7",
    type: "image",
    src: "/gallery/photo-7.jpg",
    alt: "Life Save Home Care original photo 7",
    caption: "Patient lying in bed with ECG leads attached to his chest and medical tubing for supportive care.",
  },
  {
    id: "photo-8",
    type: "image",
    src: "/gallery/photo-8.jpg",
    alt: "Life Save Home Care original photo 8",
    caption: "An elderly patient receiving intensive medical care and continuous vital monitoring",
  },
  {
    id: "photo-9",
    type: "image",
    src: "/gallery/photo-9.jpg",
    alt: "Life Save Home Care original photo 9",
    caption: "Patient sitting upright in bed while receiving supportive medical care via nasogastric tubing and a tracheostomy.",
  },
  {
    id: "photo-10",
    type: "image",
    src: "/gallery/photo-10.jpg",
    alt: "Life Save Home Care original photo 10",
    caption: "An elderly patient receiving intensive medical care and continuous vital monitoring",
  },
  {
    id: "video-1",
    type: "video",
    src: "/gallery/video-1.mp4",
    alt: "Original service video 1",
    caption: "Our Services",
  },
  {
    id: "video-2",
    type: "video",
    src: "/gallery/video-2.mp4",
    alt: "Original service video 2",
    caption: "Our Services",
  },
  {
    id: "video-3",
    type: "video",
    src: "/gallery/video-3.mp4",
    alt: "Original service video 3",
    caption: "Feedback from our patients and their families about our home healthcare",
  },
  {
    id: "video-4",
    type: "video",
    src: "/gallery/video-4.mp4",
    alt: "Original service video 4",
    caption: "Our Services",
  },
  {
    id: "video-5",
    type: "video",
    src: "/gallery/video-5.mp4",
    alt: "Original service video 5",
    caption: "Our Services",
  },
];




export const Route = createFileRoute("/gallery")({
  head: () =>
    pageMeta(
      "Photo & Video Gallery | Life Save Home Care Patna",
      "View original photos and videos of home healthcare and ambulance services from Life Save Home Care in Patna.",
      "/gallery",
    ),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHeader
        crumb="Gallery"
        title="Photo & Video Gallery"
        intro="Explore photos and videos of our home healthcare and ambulance services."
      />

      <section className="py-10 sm:py-14">
        <div className="container-site">
          {galleryItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {galleryItems.map((item) => (
                <figure
                  key={item.id}
                  className="overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md"
                >
                  {item.type === "video" ? (
                    <div className="aspect-[4/3] bg-black">
                      <video
  autoPlay
  muted
  loop
  playsInline
  preload="metadata"
  poster={item.src.replace(".mp4", ".jpg")}
  aria-label={item.alt}
  className="h-full w-full object-contain"
>
  <source src={item.src} type="video/mp4" />
  Your browser does not support video playback.
</video>
                    </div>
                  ) : (
                    <a
                      href={item.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View full image: ${item.alt}`}
                      className="group relative block aspect-[4/3] overflow-hidden"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
                        <Images
                          className="size-8 text-white opacity-0 drop-shadow transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  )}

                  <figcaption className="px-4 py-3 text-sm font-medium text-foreground">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <Play className="size-12 text-teal" aria-hidden="true" />
              <h2 className="mt-5 text-2xl font-bold">Gallery coming soon</h2>
              <p className="mt-3 max-w-lg text-muted-foreground">
                Photos and videos will appear here soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
