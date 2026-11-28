
import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";
import { Plus, ArrowLeft, Pencil, RefreshCw, Trash2 } from "lucide-react";

type BlogPost = {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  is_published: boolean;
};

export const Route = createFileRoute("/admin/blogs")({
  head: () => ({
    meta: [
      { title: "Blog Management | Life Save Home Care" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: BlogManagement,
});

function BlogManagement() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBlogs() {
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

        const { data, error: blogError } = await supabase
          .from("blog_posts")
          .select("id, slug, title, description, date, image, is_published")
          .order("created_at", { ascending: false });

        if (blogError) throw blogError;

        if (active) {
          setBlogs(data ?? []);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load blogs."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadBlogs();

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleDelete = async (blog: BlogPost) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${blog.title}"? This action cannot be undone.`
  );

  if (!confirmed) return;

  const { error } = await supabase
    .from("blog_posts")
    .delete()
    .eq("id", blog.id);

  if (error) {
    alert("Could not delete blog: " + error.message);
    return;
  }

  setBlogs((current) => current.filter((item) => item.id !== blog.id));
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

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Blog Management
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage your website blog posts.
            </p>
          </div>

          <Link
  to="/admin/blogs/new"
  className="flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800"
>
  <Plus size={18} />
  Add New Blog
</Link>
    
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Total database blogs</p>
            <p className="mt-2 text-2xl font-bold">{blogs.length}</p>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Published</p>
            <p className="mt-2 text-2xl font-bold text-green-700">
              {blogs.filter((blog) => blog.is_published).length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Drafts</p>
            <p className="mt-2 text-2xl font-bold text-amber-600">
              {blogs.filter((blog) => !blog.is_published).length}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="rounded-xl border bg-white p-10 text-center text-slate-500">
            <RefreshCw className="mx-auto mb-3 animate-spin" />
            Loading blogs...
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
            {error}
          </div>
        ) : blogs.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <h2 className="font-semibold text-slate-800">
              No database blogs yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Your existing website blogs have not been migrated. They remain
              in your current website files.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border bg-white">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-5 py-4">Blog Title</th>
                  <th className="px-5 py-4">Slug</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {blogs.map((blog) => (
                  <tr key={blog.id}>
                    <td className="px-5 py-4 font-medium text-slate-900">
                      {blog.title}
                    </td>
                    <td className="px-5 py-4 text-slate-500">
                      {blog.slug}
                    </td>
                    <td className="px-5 py-4 text-slate-500">
                      {blog.date}
                    </td>
                    <td className="px-5 py-4">
                      <span className={
                        blog.is_published
                          ? "rounded-full bg-green-50 px-3 py-1 text-xs text-green-700"
                          : "rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700"
                      }>
                        {blog.is_published ? "Published" : "Draft"}
                      </span>
                    </td>
                <td className="px-5 py-4">
  <div className="flex items-center gap-3">
    <Link
      to="/admin/blogs/$id/edit"
      params={{ id: blog.id }}
      className="text-slate-400 hover:text-blue-700"
      title="Edit blog"
    >
      <Pencil size={17} />
    </Link>

    <button
      type="button"
      onClick={() => handleDelete(blog)}
      className="text-slate-400 hover:text-red-600"
      title="Delete blog"
    >
      <Trash2 size={17} />
    </button>
  </div>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
