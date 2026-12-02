
import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Plus, Trash2, Save, Send } from "lucide-react";
import { supabase } from "@/lib/supabase";

type BlogSection = {
  h: string;
  p: string[];
};

export const Route = createFileRoute("/admin/blogs_/new")({
  head: () => ({
    meta: [
      { title: "Add New Blog | Life Save Home Care" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: NewBlog,
});

function NewBlog() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
const [metaDescription, setMetaDescription] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [related, setRelated] = useState("");
  const [sections, setSections] = useState<BlogSection[]>([
    { h: "", p: [""] },
  ]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  

    // Clean up image preview URL
useEffect(() => {
  return () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
  };
}, [imagePreview]);

// Verify administrator access
useEffect(() => {
  async function checkAdmin() {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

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
    }
  }

  void checkAdmin();
}, [navigate]);
    
    
  
  const generateSlug = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const updateSection = (
    index: number,
    field: "h",
    value: string
  ) => {
    setSections((current) =>
      current.map((section, i) =>
        i === index ? { ...section, [field]: value } : section
      )
    );
  };

  const updateParagraph = (
    sectionIndex: number,
    paragraphIndex: number,
    value: string
  ) => {
    setSections((current) =>
      current.map((section, i) =>
        i === sectionIndex
          ? {
              ...section,
              p: section.p.map((paragraph, j) =>
                j === paragraphIndex ? value : paragraph
              ),
            }
          : section
      )
    );
  };

  const addSection = () => {
    setSections((current) => [...current, { h: "", p: [""] }]);
  };

  const removeSection = (index: number) => {
    setSections((current) =>
      current.filter((_, i) => i !== index)
    );
  };

  const addParagraph = (sectionIndex: number) => {
    setSections((current) =>
      current.map((section, i) =>
        i === sectionIndex
          ? { ...section, p: [...section.p, ""] }
          : section
      )
    );
  };

  const removeParagraph = (
    sectionIndex: number,
    paragraphIndex: number
  ) => {
    setSections((current) =>
      current.map((section, i) =>
        i === sectionIndex
          ? {
              ...section,
              p: section.p.filter((_, j) => j !== paragraphIndex),
            }
          : section
      )
    );
  };

  const handleSave = async (
    event: FormEvent<HTMLFormElement>,
    isPublished: boolean
  ) => {
    event.preventDefault();
    setError("");

    if (
  !title.trim() ||
  !slug.trim() ||
  !description.trim() ||
  !date ||
  (!image.trim() && !imageFile)
) {
      setError("Please complete all required blog details.");
      return;
    }

    const cleanSections = sections
      .map((section) => ({
        h: section.h.trim(),
        p: section.p.map((paragraph) => paragraph.trim()).filter(Boolean),
      }))
      .filter((section) => section.h && section.p.length > 0);

    if (cleanSections.length === 0) {
      setError("Please add at least one section with a heading and paragraph.");
      return;
    }

    setSaving(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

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
        setError("Administrator access could not be verified.");
        return;
      }

   let imageUrl = image.trim();

if (imageFile) {
  const fileExtension =
    imageFile.name.split(".").pop()?.toLowerCase() || "jpg";

  const uniqueId =
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const filePath = `${uniqueId}.${fileExtension}`;

  const { error: uploadError } = await supabase.storage
    .from("blog-images")
    .upload(filePath, imageFile, {
      contentType: imageFile.type,
      upsert: false,
    });

  if (uploadError) throw uploadError;

  const { data: publicUrlData } = supabase.storage
    .from("blog-images")
    .getPublicUrl(filePath);

  imageUrl = publicUrlData.publicUrl;
}

      const { error: insertError } = await supabase
        .from("blog_posts")
        .insert({
          title: title.trim(),
          slug: slug.trim(),
          description: description.trim(),
          meta_title: metaTitle.trim() || title.trim(),
meta_description: metaDescription.trim() || description.trim(),
          date,
          image: imageUrl,
          sections: cleanSections,
          related: related
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
          is_published: isPublished,
        });

      if (insertError) throw insertError;

      await navigate({ to: "/admin/blogs" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save blog."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/admin/blogs"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={17} />
          Back to Blog Management
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Add New Blog
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create a blog post for your website.
          </p>
        </div>

        <form className="space-y-6">
          <section className="space-y-4 rounded-2xl border bg-white p-6">
            <h2 className="text-lg font-bold">Basic Blog Details</h2>

            <div>
              <label className="mb-2 block text-sm font-medium">Blog Title *</label>
              <input
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setSlug(generateSlug(e.target.value));
                }}
                className="w-full rounded-lg border p-3 text-sm"
                placeholder="Enter blog title"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">URL Slug *</label>
              <input
                required
                value={slug}
                onChange={(e) => setSlug(generateSlug(e.target.value))}
                className="w-full rounded-lg border p-3 text-sm"
                placeholder="blog-url-slug"
              />
              <p className="mt-1 text-xs text-slate-500">
                The slug determines the blog URL. Keep it unique.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">SEO Description *</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border p-3 text-sm"
                placeholder="Write a description for search engines"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">Publication Date *</label>
                <input
                  required
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border p-3 text-sm"
                />
              </div>

              <div>
  <label className="mb-2 block text-sm font-medium">
    Blog Cover Image *
  </label>

  <input
    type="file"
    accept="image/jpeg,image/png,image/webp"
    onChange={(e) => {
      const file = e.target.files?.[0];

      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        setError("Image size must be less than 5 MB.");
        e.target.value = "";
        return;
      }

      setError("");
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setImage("");
    }}
    className="w-full rounded-lg border p-3 text-sm"
  />

  <p className="mt-1 text-xs text-slate-500">
    Upload JPG, PNG or WebP. Maximum size: 5 MB.
  </p>

  {imagePreview && (
    <div className="mt-3">
      <img
        src={imagePreview}
        alt="Blog image preview"
        className="h-40 w-full rounded-lg border object-cover"
      />

      <button
        type="button"
        onClick={() => {
          setImageFile(null);
          setImagePreview("");
        }}
        className="mt-2 text-sm font-semibold text-red-600"
      >
        Remove selected image
      </button>
    </div>
  )}

  <div className="mt-3">
    <label className="mb-2 block text-xs font-medium text-slate-600">
      Or enter an existing image path
    </label>

    <input
      value={image}
      onChange={(e) => {
        setImage(e.target.value);
        setImageFile(null);
        setImagePreview("");
      }}
      className="w-full rounded-lg border p-3 text-sm"
      placeholder="/blog/example.jpg"
    />
  </div>
</div>
            </div>
          </section>

<section className="space-y-4 rounded-2xl border bg-white p-6">
  <h2 className="text-lg font-bold">SEO Settings</h2>

  <div>
    <label className="mb-2 block text-sm font-medium">
      Meta Title
    </label>
    <input
      value={metaTitle}
      onChange={(e) => setMetaTitle(e.target.value)}
      maxLength={60}
      className="w-full rounded-lg border p-3 text-sm"
      placeholder="SEO title for Google"
    />
    <p className="mt-1 text-xs text-slate-500">
      {metaTitle.length}/60 characters. Recommended: around 50–60.
    </p>
  </div>

  <div>
    <label className="mb-2 block text-sm font-medium">
      Meta Description
    </label>
    <textarea
      rows={3}
      value={metaDescription}
      onChange={(e) => setMetaDescription(e.target.value)}
      maxLength={160}
      className="w-full rounded-lg border p-3 text-sm"
      placeholder="Write a search-friendly description"
    />
    <p className="mt-1 text-xs text-slate-500">
      {metaDescription.length}/160 characters. Recommended: around 140–160.
    </p>
  </div>
</section>


          <section className="space-y-5 rounded-2xl border bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Blog Content Sections</h2>
              <button
                type="button"
                onClick={addSection}
                className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700"
              >
                <Plus size={16} />
                Add Section
              </button>
            </div>

            {sections.map((section, index) => (
              <div key={index} className="space-y-4 rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Section {index + 1}</h3>
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSection(index)}
                      className="text-red-600"
                      aria-label="Remove section"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Section Heading *</label>
                  <input
                    value={section.h}
                    onChange={(e) => updateSection(index, "h", e.target.value)}
                    className="w-full rounded-lg border p-3 text-sm"
                    placeholder="Enter section heading"
                  />
                </div>

                {section.p.map((paragraph, paragraphIndex) => (
                  <div key={paragraphIndex}>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="text-sm font-medium">
                        Paragraph {paragraphIndex + 1}
                      </label>
                      {section.p.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeParagraph(index, paragraphIndex)}
                          className="text-xs text-red-600"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <textarea
                      rows={4}
                      value={paragraph}
                      onChange={(e) =>
                        updateParagraph(index, paragraphIndex, e.target.value)
                      }
                      className="w-full rounded-lg border p-3 text-sm"
                      placeholder="Write your paragraph"
                    />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => addParagraph(index)}
                  className="text-sm font-semibold text-blue-700"
                >
                  + Add Paragraph
                </button>
              </div>
            ))}
          </section>

          <section className="space-y-3 rounded-2xl border bg-white p-6">
            <h2 className="text-lg font-bold">Related Blogs</h2>
            <label className="block text-sm text-slate-600">
              Enter related blog slugs, one per line.
            </label>
            <textarea
              rows={4}
              value={related}
              onChange={(e) => setRelated(e.target.value)}
              className="w-full rounded-lg border p-3 text-sm"
              placeholder={"nursing-care-at-home-patna\ndoctor-visit-at-home-patna"}
            />
          </section>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            <Link
              to="/admin/blogs"
              className="rounded-lg border bg-white px-5 py-3 text-sm font-semibold text-slate-700"
            >
              Cancel
            </Link>

            <button
              type="button"
              disabled={saving}
              onClick={(e) => {
                const form = e.currentTarget.form;
                if (form) void handleSave(
                  { preventDefault: () => {}, currentTarget: form } as FormEvent<HTMLFormElement>,
                  false
                );
              }}
              className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-800 disabled:opacity-50"
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save Draft"}
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={(e) => {
                const form = e.currentTarget.form;
                if (form) void handleSave(
                  { preventDefault: () => {}, currentTarget: form } as FormEvent<HTMLFormElement>,
                  true
                );
              }}
              className="flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
            >
              <Send size={17} />
              {saving ? "Saving..." : "Publish Blog"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
    }

