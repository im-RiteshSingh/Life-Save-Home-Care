
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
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
    id: "photo-8",
    type: "image",
    src: "/gallery/photo-8.jpg",
    alt: "Life Save Home Care original photo 8",
    caption:
      "An elderly patient receiving intensive medical care and continuous vital monitoring",
  },
  {
    id: "photo-10",
    type: "image",
    src: "/gallery/photo-10.jpg",
    alt: "Life Save Home Care original photo 10",
    caption:
      "An elderly patient receiving intensive medical care and continuous vital monitoring",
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
    caption:
      "Feedback from our patients and their families about our home healthcare",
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
  {
    id: "video-6",
    type: "video",
    src: "/gallery/video-6.mp4",
    alt: "Original service video 6",
    caption: "Our Physiotherapy Service",
  },
];

type UploadedGalleryImage = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
};

type UploadedGalleryVideo = {
  id: string;
  title: string;
  description: string | null;
  video_url: string;
};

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
  const [uploadedImages, setUploadedImages] = useState<
    UploadedGalleryImage[]
  >([]);

  const [uploadedVideos, setUploadedVideos] = useState<
    UploadedGalleryVideo[]
  >([]);

  useEffect(() => {
    let active = true;

    async function loadGallery() {
      const [
        { data: imageData, error: imageError },
        { data: videoData, error: videoError },
      ] = await Promise.all([
        supabase
          .from("gallery_images")
          .select("id, title, description, image_url")
          .eq("is_published", true)
          .order("display_order", { ascending: false })
          .order("created_at", { ascending: false }),

        supabase
          .from("gallery_videos")
          .select("id, title, description, video_url")
          .eq("is_published", true)
          .order("display_order", { ascending: false })
          .order("created_at", { ascending: false }),
      ]);

      if (!active) return;

      if (!imageError) {
        setUploadedImages(imageData ?? []);
      }

      if (!videoError) {
        setUploadedVideos(videoData ?? []);
      }
    }

    void loadGallery();

    return () => {
      active = false;
    };
  }, []);

  const allGalleryItems = [
    ...uploadedImages.map((image) => ({
      id: image.id,
      type: "image" as const,
      src: image.image_url,
      alt: image.title,
      caption: image.description || image.title,
    })),

    ...uploadedVideos.map((video) => ({
      id: video.id,
      type: "video" as const,
      src: video.video_url,
      alt: video.title,
      caption: video.description || video.title,
    })),

    ...galleryItems,
  ];

  return (
    <>
      <PageHeader
        crumb="Gallery"
        title="Photo & Video Gallery"
        intro="Explore photos and videos of our home healthcare and ambulance services."
      />

      <section className="py-10 sm:py-14">
        <div className="container-site">
          {allGalleryItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {allGalleryItems.map((item) => (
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
                        poster={
                          item.src.startsWith("/gallery/")
                            ? item.src.replace(/\.mp4$/i, ".jpg")
                            : undefined
                        }
                        aria-label={item.alt}
                        className="h-full w-full object-contain"
                      >
                        <source src={item.src} />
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
              <h2 className="mt-5 text-2xl font-bold">
                Gallery coming soon
              </h2>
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
