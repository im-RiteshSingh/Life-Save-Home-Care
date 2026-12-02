
import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ImagePlus,
  RefreshCw,
  Trash2,
  Upload,
  Eye,
  EyeOff,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

type GalleryImage = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  storage_path: string;
  category: string | null;
  is_published: boolean;
  display_order: number;
};

type GalleryVideo = {
  id: string;
  title: string;
  description: string | null;
  video_url: string;
  storage_path: string;
  category: string | null;
  is_published: boolean;
  display_order: number;
};

export const Route = createFileRoute("/admin/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery Management | Life Save Home Care" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: GalleryManagement,
});

function GalleryManagement() {
  const navigate = useNavigate();

  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("General");
  const [file, setFile] = useState<File | null>(null);
  const [videos, setVideos] = useState<GalleryVideo[]>([]);
const [videoFile, setVideoFile] = useState<File | null>(null);
const [videoTitle, setVideoTitle] = useState("");
const [videoDescription, setVideoDescription] = useState("");
const [videoCategory, setVideoCategory] = useState("General");
const [videoUploading, setVideoUploading] = useState(false);


  useEffect(() => {
    let active = true;

    async function loadGallery() {
      try {
        const { data: { user }, error: authError } =
          await supabase.auth.getUser();

        if (authError || !user) {
          await navigate({ to: "/admin/login" });
          return;
        }

        const { data: admin, error: adminError } = await supabase
          .from("admin_users")
          .select("user_id")
          .eq("user_id", user.id)
          .maybeSingle();

        if (adminError || !admin) {
          await supabase.auth.signOut();
          await navigate({ to: "/admin/login" });
          return;
        }

        const { data, error: galleryError } = await supabase
          .from("gallery_images")
          .select("*")
          .order("display_order", { ascending: false })
          .order("created_at", { ascending: false });


          if (galleryError) throw galleryError;

const { data: videoData, error: videoError } = await supabase
  .from("gallery_videos")
  .select("*")
  .order("display_order", { ascending: false })
  .order("created_at", { ascending: false });

if (videoError) throw videoError;

if (active) {
  setImages(data ?? []);
  setVideos(videoData ?? []);
}
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load gallery images."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadGallery();

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleUpload = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!file) {
      setError("Please select an image.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    if (!title.trim()) {
      setError("Please enter an image title.");
      return;
    }

    setUploading(true);

    try {
      const safeName = file.name
        .toLowerCase()
        .replace(/[^a-z0-9.-]/g, "-");

      const storagePath = `${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from("gallery-images")
        .upload(storagePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("gallery-images")
        .getPublicUrl(storagePath);

      const { data, error: insertError } = await supabase
        .from("gallery_images")
        .insert({
          title: title.trim(),
          description: description.trim() || null,
          category,
          image_url: urlData.publicUrl,
          storage_path: storagePath,
          is_published: false,
          display_order: images.length,
        })
        .select()
        .single();

      if (insertError) {
        await supabase.storage
          .from("gallery-images")
          .remove([storagePath]);
        throw insertError;
      }

      setImages((current) => [...current, data as GalleryImage]);
      setTitle("");
      setDescription("");
      setCategory("General");
      setFile(null);

      const fileInput = document.getElementById(
        "gallery-file"
      ) as HTMLInputElement | null;

      if (fileInput) fileInput.value = "";
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Image upload failed."
      );
    } finally {
      setUploading(false);
    }
  };


  const handleVideoUpload = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!videoFile) {
      setError("Please select a video.");
      return;
    }

    if (!["video/mp4", "video/webm"].includes(videoFile.type)) {
      setError("Please select an MP4 or WebM video.");
      return;
    }

    if (videoFile.size > 20 * 1024 * 1024) {
      setError("Video size must be less than 20 MB.");
      return;
    }

    if (!videoTitle.trim()) {
      setError("Please enter a video title.");
      return;
    }

    setVideoUploading(true);

    try {
      const safeName = videoFile.name
        .toLowerCase()
        .replace(/[^a-z0-9.-]/g, "-");

      const storagePath = `${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from("gallery-videos")
        .upload(storagePath, videoFile, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("gallery-videos")
        .getPublicUrl(storagePath);

      const { data, error: insertError } = await supabase
        .from("gallery_videos")
        .insert({
          title: videoTitle.trim(),
          description: videoDescription.trim() || null,
          category: videoCategory,
          video_url: urlData.publicUrl,
          storage_path: storagePath,
          is_published: false,
          display_order: videos.length,
        })
        .select()
        .single();

      if (insertError) {
        await supabase.storage
          .from("gallery-videos")
          .remove([storagePath]);
        throw insertError;
      }

      setVideos((current) => [data as GalleryVideo, ...current]);
      setVideoTitle("");
      setVideoDescription("");
      setVideoCategory("General");
      setVideoFile(null);

      const fileInput = document.getElementById(
        "gallery-video-file"
      ) as HTMLInputElement | null;

      if (fileInput) fileInput.value = "";
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Video upload failed."
      );
    } finally {
      setVideoUploading(false);
    }
  };



  const togglePublish = async (image: GalleryImage) => {
    const newStatus = !image.is_published;

    const { error: updateError } = await supabase
      .from("gallery_images")
      .update({
        is_published: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", image.id);

    if (updateError) {
      alert("Could not update image: " + updateError.message);
      return;
    }

    setImages((current) =>
      current.map((item) =>
        item.id === image.id
          ? { ...item, is_published: newStatus }
          : item
      )
    );
  };

  const handleDelete = async (image: GalleryImage) => {
    const confirmed = window.confirm(
      `Delete "${image.title}"? This cannot be undone.`
    );

    if (!confirmed) return;

    const { error: deleteError } = await supabase
      .from("gallery_images")
      .delete()
      .eq("id", image.id);

    if (deleteError) {
      alert("Could not delete image: " + deleteError.message);
      return;
    }

    const { error: storageError } = await supabase.storage
      .from("gallery-images")
      .remove([image.storage_path]);

    setImages((current) =>
      current.filter((item) => item.id !== image.id)
    );

    if (storageError) {
      alert("Image record deleted, but its storage file could not be deleted: " + storageError.message);
    }
  };

  const togglePublishVideo = async (video: GalleryVideo) => {
  const { error } = await supabase
    .from("gallery_videos")
    .update({
      is_published: !video.is_published,
      updated_at: new Date().toISOString(),
    })
    .eq("id", video.id);

  if (error) {
    setError(error.message);
    return;
  }

  setVideos((current) =>
    current.map((item) =>
      item.id === video.id
        ? { ...item, is_published: !item.is_published }
        : item
    )
  );
};

const handleDeleteVideo = async (video: GalleryVideo) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${video.title}"?`
  );

  if (!confirmed) return;

  const { error: deleteError } = await supabase
    .from("gallery_videos")
    .delete()
    .eq("id", video.id);

  if (deleteError) {
    setError(deleteError.message);
    return;
  }

  const { error: storageError } = await supabase.storage
    .from("gallery-videos")
    .remove([video.storage_path]);

  if (storageError) {
    setError(
      `Video record deleted, but storage cleanup failed: ${storageError.message}`
    );
  }

  setVideos((current) =>
    current.filter((item) => item.id !== video.id)
  );
};
  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/admin/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Gallery Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Upload and manage photos displayed in your website gallery.
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Total Images</p>
            <p className="mt-2 text-2xl font-bold">{images.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Published</p>
            <p className="mt-2 text-2xl font-bold text-green-700">
              {images.filter((image) => image.is_published).length}
            </p>
          </div>
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Drafts</p>
            <p className="mt-2 text-2xl font-bold text-amber-600">
              {images.filter((image) => !image.is_published).length}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleUpload}
          className="mb-10 rounded-xl border bg-white p-5 sm:p-7"
        >
          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900">
            <ImagePlus size={21} />
            Upload New Image
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Image Title *
              </label>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
                placeholder="Enter image title"
                className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Category
              </label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none focus:border-blue-600"
              >
                <option>General</option>
                <option>Home Care</option>
                <option>Nursing</option>
                <option>ICU Setup</option>
                <option>Ambulance</option>
                <option>Physiotherapy</option>
                <option>Events</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Description / Caption
              </label>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={3}
                placeholder="Enter a short image caption"
                className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-600"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Select Image * (JPG, PNG or WebP, maximum 5 MB)
              </label>
              <input
                id="gallery-file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required
                onChange={(event) =>
                  setFile(event.target.files?.[0] ?? null)
                }
                className="w-full rounded-lg border p-3 text-sm"
              />
            </div>
          </div>

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={uploading}
            className="mt-5 flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {uploading ? (
              <RefreshCw size={17} className="animate-spin" />
            ) : (
              <Upload size={17} />
            )}
                     {uploading ? "Uploading..." : "Upload Image"}
          </button>
        </form>

        {/* VIDEO UPLOAD FORM - ADD HERE */}
        <form
          onSubmit={handleVideoUpload}
          className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="mb-5 text-lg font-bold text-slate-900">
            Upload Gallery Video
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Video Title *
              </label>
              <input
                type="text"
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 p-3"
                placeholder="Enter video title"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Category
              </label>
              <select
                value={videoCategory}
                onChange={(e) => setVideoCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-3"
              >
                <option value="General">General</option>
                <option value="Home Care">Home Care</option>
                <option value="Ambulance">Ambulance</option>
                <option value="Patient Care">Patient Care</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                value={videoDescription}
                onChange={(e) => setVideoDescription(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-slate-300 p-3"
                placeholder="Enter video description"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Select Video *
              </label>
              <input
                id="gallery-video-file"
                type="file"
                accept="video/mp4,video/webm"
                required
                onChange={(e) =>
                  setVideoFile(e.target.files?.[0] ?? null)
                }
                className="w-full rounded-lg border border-slate-300 p-3"
              />
              <p className="mt-1 text-xs text-slate-500">
                MP4 or WebM format. Maximum file size: 20 MB.
              </p>
            </div>
          </div>

          {error && (
            <p className="mt-3 text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={videoUploading}
            className="mt-5 flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {videoUploading ? (
              <RefreshCw size={17} className="animate-spin" />
            ) : (
              <Upload size={17} />
            )}
            {videoUploading ? "Uploading..." : "Upload Video"}
          </button>
        </form>

       {/* Uploaded Videos */}
<div className="mb-5 mt-8">
  <h2 className="text-lg font-bold text-slate-900">
    Uploaded Videos ({videos.length})
  </h2>
</div>

{videos.length === 0 ? (
  <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
    <p className="text-sm text-slate-500">
      No videos uploaded yet.
    </p>
  </div>
) : (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {videos.map((video) => (
      <div
        key={video.id}
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      >
        <video
          src={video.video_url}
          controls
          preload="metadata"
          className="aspect-video w-full bg-black object-contain"
        />

        <div className="p-4">
          <h3 className="font-semibold text-slate-900">
            {video.title}
          </h3>

          {video.description && (
            <p className="mt-1 text-sm text-slate-500">
              {video.description}
            </p>
          )}

          <p className="mt-2 text-xs text-slate-500">
            Category: {video.category || "General"}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => togglePublishVideo(video)}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                video.is_published
                  ? "bg-green-100 text-green-700 hover:bg-green-200"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {video.is_published ? (
                <Eye size={16} />
              ) : (
                <EyeOff size={16} />
              )}
              {video.is_published ? "Published" : "Publish"}
            </button>

            <button
              type="button"
              onClick={() => handleDeleteVideo(video)}
              className="flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
)}

{/* Uploaded Images */}
<div className="mb-5">
  <h2 className="text-lg font-bold text-slate-900">
    Uploaded Images
  </h2>
</div>

        {loading ? (
          <div className="rounded-xl border bg-white p-10 text-center text-slate-500">
            <RefreshCw className="mx-auto mb-3 animate-spin" />
            Loading gallery...
          </div>
        ) : error && images.length === 0 ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
            {error}
          </div>
        ) : images.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <ImagePlus className="mx-auto mb-3 text-slate-400" size={36} />
            <h3 className="font-semibold text-slate-800">
              No images uploaded yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Upload your first gallery image using the form above.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image) => (
              <div
                key={image.id}
                className="overflow-hidden rounded-xl border bg-white shadow-sm"
              >
                <div className="aspect-[4/3] bg-slate-100">
                  <img
                    src={image.image_url}
                    alt={image.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-slate-900">
                      {image.title}
                    </h3>
                    <span
                      className={
                        image.is_published
                          ? "shrink-0 rounded-full bg-green-50 px-2 py-1 text-xs text-green-700"
                          : "shrink-0 rounded-full bg-amber-50 px-2 py-1 text-xs text-amber-700"
                      }
                    >
                      {image.is_published ? "Published" : "Draft"}
                    </span>
                  </div>

                  {image.description && (
                    <p className="mb-2 text-sm text-slate-500">
                      {image.description}
                    </p>
                  )}

                  <p className="mb-4 text-xs text-slate-400">
                    {image.category || "General"}
                  </p>

                  <div className="flex items-center justify-between border-t pt-3">
                    <button
                      type="button"
                      onClick={() => void togglePublish(image)}
                      className="flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900"
                    >
                      {image.is_published ? (
                        <><EyeOff size={16} /> Unpublish</>
                      ) : (
                        <><Eye size={16} /> Publish</>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleDelete(image)}
                      className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
