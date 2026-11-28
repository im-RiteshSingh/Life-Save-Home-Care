
import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Plus, Trash2, Save, Send } from "lucide-react";
import { supabase } from "@/lib/supabase";

type BlogSection = {
  h: string;
  p: string[];
};

type BlogPost = {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  sections: BlogSection[];
  related: string[];
  is_published: boolean;
};

export const Route = createFileRoute("/admin/blogs_/$id/edit")({
  head: () => ({
    meta: [
      { title: "Edit Blog | Life Save Home Care" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: EditBlogPage,
});

function EditBlogPage() {
  const { id } = useParams({ from: "/admin/blogs_/$id/edit" });
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState("");
  const [sections, setSections] = useState<BlogSection[]>([]);
  const [related, setRelated] = useState("");

  useEffect(() => {
    const loadBlog = async () => {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        await navigate({ to: "/admin/login" });
        return;
      }

      const { data: admin } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!admin) {
        await supabase.auth.signOut();
        await navigate({ to: "/admin/login" });
        return;
      }

      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) {
        setError("Blog not found or could not be loaded.");
        setLoading(false);
        return;
      }

      const blog = data as BlogPost;

      setTitle(blog.title);
      setSlug(blog.slug);
      setDescription(blog.description);
      setDate(blog.date);
      setImage(blog.image);
      setSections(blog.sections || []);
      setRelated((blog.related || []).join("\n"));
      setLoading(false);
    };

    void loadBlog();
  }, [id, navigate]);

  const updateSection = (
    index: number,
    field: "h" | "p",
    value: string
  ) => {
    setSections((current) =>
      current.map((section, i) =>
        i === index
          ? {
              ...section,
              [field]: field === "p"
                ? value.split("\n").filter((paragraph) => paragraph.trim())
                : value,
            }
          : section
      )
    );
  };

  const addSection = () => {
    setSections((current) => [...current, { h: "", p: [""] }]);
  };

  const removeSection = (index: number) => {
    setSections((current) => current.filter((_, i) => i !== index));
  };

  const handleSave = async (publish: boolean) => {
    setSaving(true);
    setError("");

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      await navigate({ to: "/admin/login" });
      return;
    }

    const { error: updateError } = await supabase
      .from("blog_posts")
      .update({
        title: title.trim(),
        slug: slug.trim(),
        description: description.trim(),
        date,
        image: image.trim(),
        sections,
        related: related
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        is_published: publish,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    setSaving(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    await navigate({ to: "/admin/blogs" });
  };

  if (loading) {
    return (
      <div className="p-8 text-slate-600">Loading blog...</div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/admin/blogs"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back to Blog Management
        </Link>

        <h1 className="mb-2 text-2xl font-bold text-slate-900">
          Edit Blog
        </h1>
        <p className="mb-6 text-sm text-slate-500">
          Update your blog content and publishing status.
        </p>

        {error && (
          <div className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 md:p-8">
          <div>
            <label className="mb-2 block text-sm font-medium">Blog Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Slug</label>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">SEO Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Publish Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Image Path</label>
              <input
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3"
              />
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold">Blog Sections</label>
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center gap-1 text-sm font-medium text-blue-700"
              >
                <Plus size={16} /> Add Section
              </button>
            </div>

            {sections.map((section, index) => (
              <div key={index} className="mb-4 rounded-lg border border-slate-200 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-semibold">Section {index + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeSection(index)}
                    className="text-red-500 hover:text-red-700"
                    title="Remove section"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <input
                  value={section.h}
                  onChange={(e) => updateSection(index, "h", e.target.value)}
                  placeholder="Section heading"
                  className="mb-3 w-full rounded-lg border border-slate-300 px-4 py-3"
                />

                <textarea
                  value={section.p.join("\n")}
                  onChange={(e) => updateSection(index, "p", e.target.value)}
                  rows={5}
                  placeholder="Enter paragraphs. Put each paragraph on a new line."
                  className="w-full rounded-lg border border-slate-300 px-4 py-3"
                />
              </div>
            ))}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Related Blog Slugs (one per line)
            </label>
            <textarea
              value={related}
              onChange={(e) => setRelated(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-slate-300 px-4 py-3"
            />
          </div>

          <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave(false)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save as Draft"}
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
            >
              <Send size={17} />
              {saving ? "Saving..." : "Publish Blog"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
