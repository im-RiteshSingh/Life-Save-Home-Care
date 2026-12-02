
import { useEffect, useState, type FormEvent } from "react";
import {
  createFileRoute,
  Link,
  useNavigate,
} from "@tanstack/react-router";
import { ArrowLeft, RefreshCw, Save,Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Service } from "@/data/services";

export const Route = createFileRoute("/admin/services_/$id/edit")({
  head: () => ({
    meta: [
      { title: "Edit Service | Life Save Home Care" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: EditService,
});

function EditService() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  const [service, setService] = useState<Service | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Service["category"]>("home");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadService() {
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

        const { data, error: serviceError } = await supabase
          .from("services")
          .select("*")
          .eq("id", id)
          .single();

        if (serviceError) throw serviceError;

        const content = data.content as Service;

        setService(content);
        setName(data.name);
        setCategory(data.category);
        setIsPublished(data.is_published);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load service."
        );
      } finally {
        setLoading(false);
      }
    }

    void loadService();
  }, [id, navigate]);

  const updateField = (field: keyof Service, value: string) => {
    setService((current) =>
      current ? { ...current, [field]: value } : current
    );
  };

  const updateListField = (
  field: "whoNeeds" | "options" | "included" | "notIncluded" | "preparation",
  value: string
) => {
  setService((current) =>
    current
      ? {
          ...current,
          [field]: value
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
        }
      : current
  );
};

const updateProvide = (
  index: number,
  field: "title" | "text",
  value: string
) => {
  setService((current) =>
    current
      ? {
          ...current,
          provides: current.provides.map((item, i) =>
            i === index ? { ...item, [field]: value } : item
          ),
        }
      : current
  );
};

const addProvide = () => {
  setService((current) =>
    current
      ? {
          ...current,
          provides: [...current.provides, { title: "", text: "" }],
        }
      : current
  );
};

const removeProvide = (index: number) => {
  setService((current) =>
    current
      ? {
          ...current,
          provides: current.provides.filter((_, i) => i !== index),
        }
      : current
  );
};

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!service) return;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const updatedContent = {
        ...service,
        name,
        category,
      };


      const { error: updateError } = await supabase
        .from("services")
        .update({
         name,
         category,
         content: updatedContent,
          is_published: isPublished,
        updated_at: new Date().toISOString(),
        })
        .eq("id", id);

      if (updateError) throw updateError;

      setService(updatedContent);
      setSuccess("Service updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save service."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
  if (!service) return;

  const confirmed = window.confirm(
    `Are you sure you want to permanently delete "${name}"? This action cannot be undone.`
  );

  if (!confirmed) return;

  setDeleting(true);
  setError("");
  setSuccess("");

  try {
    const { error: deleteError } = await supabase
      .from("services")
      .delete()
      .eq("id", id);

    if (deleteError) throw deleteError;

    await navigate({ to: "/admin/services" });
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to delete service."
    );
  } finally {
    setDeleting(false);
  }
};

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-10 text-center text-slate-500">
        <RefreshCw className="mx-auto mb-3 animate-spin" />
        Loading service...
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <p className="text-red-700">
          {error || "Service not found."}
        </p>
        <Link to="/admin/services" className="mt-4 inline-block text-blue-700">
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/admin/services"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={17} />
          Back to Services
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Edit Service
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Update service content and SEO information.
          </p>
        </div>

        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-xl border bg-white p-5 sm:p-7"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Service Name
            </label>
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Category
            </label>
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as Service["category"])
              }
              className="w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none focus:border-blue-600"
            >
              <option value="home">Home Care</option>
              <option value="ambulance">Ambulance</option>
              <option value="specialized">Specialized Care</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Page Heading (H1)
            </label>
            <input
              value={service.h1}
              onChange={(event) => updateField("h1", event.target.value)}
              className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Short Description
            </label>
            <textarea
              rows={3}
              value={service.short}
              onChange={(event) => updateField("short", event.target.value)}
              className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Introduction
            </label>
            <textarea
              rows={5}
              value={service.intro}
              onChange={(event) => updateField("intro", event.target.value)}
              className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-600"
            />
          </div>


<div className="border-t pt-6">
  <h2 className="mb-5 text-lg font-bold text-slate-900">
    Service Details
  </h2>

  {([
    ["whoNeeds", "Who Needs This Service", service.whoNeeds],
    ["options", "Available Options", service.options],
    ["included", "What's Included", service.included],
    ["notIncluded", "What's Not Included", service.notIncluded],
    ["preparation", "Preparation Instructions", service.preparation],
  ] as const).map(([field, label, items]) => (
    <div key={field} className="mb-5">
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <textarea
        rows={4}
        value={(items ?? []).join("\n")}
        onChange={(event) =>
          updateListField(
            field,
            event.target.value
          )
        }
        placeholder="Enter one item per line"
        className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-600"
      />
      <p className="mt-1 text-xs text-slate-400">
        Enter each item on a separate line.
      </p>
    </div>
  ))}
</div>


<div className="border-t pt-6">
  <div className="mb-5 flex items-center justify-between gap-3">
    <h2 className="text-lg font-bold text-slate-900">
      Frequently Asked Questions
    </h2>

    <button
      type="button"
      onClick={() =>
        setService((current) =>
          current
            ? {
                ...current,
                faqs: [...current.faqs, { q: "", a: "" }],
              }
            : current
        )
      }
      className="rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800"
    >
      + Add FAQ
    </button>
  </div>

  {service.faqs.map((faq, index) => (
    <div
      key={index}
      className="mb-5 rounded-lg border bg-slate-50 p-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-slate-800">
          FAQ {index + 1}
        </h3>

        <button
          type="button"
          onClick={() =>
            setService((current) =>
              current
                ? {
                    ...current,
                    faqs: current.faqs.filter(
                      (_, i) => i !== index
                    ),
                  }
                : current
            )
          }
          className="text-sm font-medium text-red-600 hover:text-red-800"
        >
          Remove
        </button>
      </div>

      <label className="mb-2 block text-sm font-medium text-slate-700">
        Question
      </label>
      <input
        value={faq.q}
        onChange={(event) =>
          setService((current) =>
            current
              ? {
                  ...current,
                  faqs: current.faqs.map((item, i) =>
                    i === index
                      ? { ...item, q: event.target.value }
                      : item
                  ),
                }
              : current
          )
        }
        className="mb-4 w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none focus:border-blue-600"
      />

      <label className="mb-2 block text-sm font-medium text-slate-700">
        Answer
      </label>
      <textarea
        rows={3}
        value={faq.a}
        onChange={(event) =>
          setService((current) =>
            current
              ? {
                  ...current,
                  faqs: current.faqs.map((item, i) =>
                    i === index
                      ? { ...item, a: event.target.value }
                      : item
                  ),
                }
              : current
          )
        }
        className="w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none focus:border-blue-600"
      />
    </div>
  ))}
</div>


<div className="border-t pt-6">
  <div className="mb-5 flex items-center justify-between">
    <h2 className="text-lg font-bold text-slate-900">
      Services Provided
    </h2>
    <button
      type="button"
      onClick={() =>
        setService((current) =>
          current
            ? {
                ...current,
                provides: [...current.provides, { title: "", text: "" }],
              }
            : current
        )
      }
      className="rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white"
    >
      + Add Item
    </button>
  </div>

  {service.provides.map((item, index) => (
    <div key={index} className="mb-4 rounded-lg border bg-slate-50 p-4">
      <div className="mb-3 flex justify-between">
        <h3 className="font-semibold">Item {index + 1}</h3>
        <button
          type="button"
          onClick={() =>
            setService((current) =>
              current
                ? {
                    ...current,
                    provides: current.provides.filter((_, i) => i !== index),
                  }
                : current
            )
          }
          className="text-sm text-red-600"
        >
          Remove
        </button>
      </div>
      <input
        value={item.title}
        onChange={(event) =>
          setService((current) =>
            current
              ? {
                  ...current,
                  provides: current.provides.map((entry, i) =>
                    i === index ? { ...entry, title: event.target.value } : entry
                  ),
                }
              : current
          )
        }
        placeholder="Title"
        className="mb-3 w-full rounded-lg border bg-white px-4 py-3 text-sm"
      />
      <textarea
        rows={3}
        value={item.text}
        onChange={(event) =>
          setService((current) =>
            current
              ? {
                  ...current,
                  provides: current.provides.map((entry, i) =>
                    i === index ? { ...entry, text: event.target.value } : entry
                  ),
                }
              : current
          )
        }
        placeholder="Description"
        className="w-full rounded-lg border bg-white px-4 py-3 text-sm"
      />
    </div>
  ))}
</div>

<div className="border-t pt-6">
  <div className="mb-5 flex items-center justify-between">
    <h2 className="text-lg font-bold text-slate-900">
      Care Process Steps
    </h2>
    <button
      type="button"
      onClick={() =>
        setService((current) =>
          current
            ? {
                ...current,
                steps: [...(current.steps ?? []), { title: "", text: "" }],
              }
            : current
        )
      }
      className="rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white"
    >
      + Add Step
    </button>
  </div>

  {(service.steps ?? []).map((item, index) => (
    <div key={index} className="mb-4 rounded-lg border bg-slate-50 p-4">
      <div className="mb-3 flex justify-between">
        <h3 className="font-semibold">Step {index + 1}</h3>
        <button
          type="button"
          onClick={() =>
            setService((current) =>
              current
                ? {
                    ...current,
                    steps: (current.steps ?? []).filter((_, i) => i !== index),
                  }
                : current
            )
          }
          className="text-sm text-red-600"
        >
          Remove
        </button>
      </div>
      <input
        value={item.title}
        onChange={(event) =>
          setService((current) =>
            current
              ? {
                  ...current,
                  steps: (current.steps ?? []).map((entry, i) =>
                    i === index ? { ...entry, title: event.target.value } : entry
                  ),
                }
              : current
          )
        }
        placeholder="Step title"
        className="mb-3 w-full rounded-lg border bg-white px-4 py-3 text-sm"
      />
      <textarea
        rows={3}
        value={item.text}
        onChange={(event) =>
          setService((current) =>
            current
              ? {
                  ...current,
                  steps: (current.steps ?? []).map((entry, i) =>
                    i === index ? { ...entry, text: event.target.value } : entry
                  ),
                }
              : current
          )
        }
        placeholder="Step description"
        className="w-full rounded-lg border bg-white px-4 py-3 text-sm"
      />
    </div>
  ))}
</div>


          <div className="border-t pt-6">
            <h2 className="mb-5 text-lg font-bold text-slate-900">
              SEO Settings
            </h2>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                SEO Title
              </label>
              <input
                value={service.metaTitle}
                onChange={(event) =>
                  updateField("metaTitle", event.target.value)
                }
                className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                SEO Description
              </label>
              <textarea
                rows={4}
                value={service.metaDescription}
                onChange={(event) =>
                  updateField("metaDescription", event.target.value)
                }
                className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-600"
              />
            </div>
          </div>
            
            <div className="border-t pt-6">
  <h2 className="mb-4 text-lg font-bold text-slate-900">
    Publication Settings
  </h2>

  <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4">
    <input
      type="checkbox"
      checked={isPublished}
      onChange={(event) => setIsPublished(event.target.checked)}
      className="h-5 w-5 accent-blue-700"
    />

    <div>
      <p className="font-semibold text-slate-800">
        {isPublished ? "Published" : "Draft / Unpublished"}
      </p>

      <p className="text-sm text-slate-500">
        {isPublished
          ? "This service is marked as published in the admin database."
          : "This service is saved as a draft in the admin database."}
      </p>
    </div>
  </label>
</div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">
              Existing URL slug (read-only)
            </p>
            <p className="mt-1 break-all text-sm text-slate-800">
              /{service.slug}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Keeping this URL unchanged helps protect existing search indexing.
            </p>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {saving ? (
              <RefreshCw size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <div className="flex justify-end border-t pt-5">
  <button
    type="button"
    onClick={handleDelete}
    disabled={deleting || saving}
    className="flex items-center gap-2 rounded-lg border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
  >
    {deleting ? (
      <RefreshCw size={17} className="animate-spin" />
    ) : (
      <Trash2 size={17} />
    )}

    {deleting ? "Deleting..." : "Delete Service"}
  </button>
</div>
        </form>
      </div>
    </div>
  );
}
