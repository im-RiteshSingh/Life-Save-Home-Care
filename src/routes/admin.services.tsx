
import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  RefreshCw,
  Stethoscope,
  Search,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Service } from "@/data/services";

type ServiceRecord = {
  id: string;
  slug: string;
  name: string;
  category: string;
  content: Service;
  is_published: boolean;
  display_order: number;
};

export const Route = createFileRoute("/admin/services")({
  head: () => ({
    meta: [
      { title: "Services Management | Life Save Home Care" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ServicesManagement,
});

function ServicesManagement() {
  const navigate = useNavigate();

  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const loadServices = useCallback(async () => {
    setLoading(true);
    setError("");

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
        await supabase.auth.signOut();
        await navigate({ to: "/admin/login" });
        return;
      }

      const { data, error: servicesError } = await supabase
        .from("services")
        .select("*")
        .order("display_order", { ascending: true });

      if (servicesError) throw servicesError;

      setServices((data ?? []) as ServiceRecord[]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load services."
      );
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    void loadServices();
  }, [loadServices]);

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.slug.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || service.category === category;

    return matchesSearch && matchesCategory;
  });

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
      Services Management
    </h1>
    <p className="mt-2 text-sm text-slate-500">
      View and manage your existing website services.
    </p>
  </div>

  <div className="flex flex-wrap items-center gap-3">
    <Link
      to="/admin/services/new"
      className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
    >
      + Add New Service
    </Link>

    <button
      type="button"
      onClick={() => void loadServices()}
      disabled={loading}
      className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-60"
    >
      <RefreshCw
        size={16}
        className={loading ? "animate-spin" : ""}
      />
      Refresh
    </button>
  </div>
</div>

         

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Total Services</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {services.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Published</p>
            <p className="mt-2 text-2xl font-bold text-green-700">
              {services.filter((item) => item.is_published).length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Drafts</p>
            <p className="mt-2 text-2xl font-bold text-amber-600">
              {services.filter((item) => !item.is_published).length}
            </p>
          </div>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-2">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by service name or slug..."
              className="w-full rounded-lg border bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-lg border bg-white px-4 py-3 text-sm outline-none focus:border-blue-600"
          >
            <option value="all">All Categories</option>
            <option value="home">Home Care</option>
            <option value="ambulance">Ambulance</option>
            <option value="specialized">Specialized Care</option>
          </select>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-xl border bg-white p-10 text-center text-slate-500">
            <RefreshCw className="mx-auto mb-3 animate-spin" />
            Loading services...
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <Stethoscope
              size={36}
              className="mx-auto mb-3 text-slate-400"
            />
            <h3 className="font-semibold text-slate-800">
              No services found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or category filter.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border bg-white">
            <div className="border-b px-5 py-4">
              <h2 className="font-bold text-slate-900">
                All Services ({filteredServices.length})
              </h2>
            </div>

            <div className="divide-y">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">
                        {service.name}
                      </h3>

                      <span
                        className={
                          service.is_published
                            ? "rounded-full bg-green-50 px-2 py-1 text-xs text-green-700"
                            : "rounded-full bg-amber-50 px-2 py-1 text-xs text-amber-700"
                        }
                      >
                        {service.is_published ? "Published" : "Draft"}
                      </span>
                    </div>

                    <p className="mt-1 break-all text-xs text-slate-500">
                      /{service.slug}
                    </p>

                    <p className="mt-2 text-xs font-medium capitalize text-slate-500">
                      {service.category} care
                    </p>
                  </div>

                 <div className="flex flex-wrap items-center gap-3">
  <p className="text-sm text-slate-500">
    {service.content?.metaTitle || "SEO title available in content"}
  </p>

  <Link
    to="/admin/services/$id/edit"
    params={{ id: service.id }}
    className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
  >
    Edit Service
  </Link>
</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
