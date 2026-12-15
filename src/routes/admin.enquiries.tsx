
import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, RefreshCw, Trash2 } from "lucide-react";
import { services } from "@/data/services";

type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  service: string;
  source: string;
  page_url: string | null;
  status: "new" | "contacted" | "completed";
  created_at: string;
};

export const Route = createFileRoute("/admin/enquiries")({
  head: () => ({
    meta: [
      { title: "Customer Enquiries | Life Save Home Care" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: EnquiriesManagement,
});

function EnquiriesManagement() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadEnquiries() {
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

        const { data, error: enquiryError } = await supabase
          .from("customer_enquiries")
          .select("id, name, phone, email, service, source, page_url, status, created_at")
          .order("created_at", { ascending: false });

        if (enquiryError) throw enquiryError;

        if (active) {
          setEnquiries((data ?? []) as Enquiry[]);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load customer enquiries."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadEnquiries();

    return () => {
      active = false;
    };
  }, [navigate]);

  const updateStatus = async (
    enquiry: Enquiry,
    status: Enquiry["status"]
  ) => {
    setUpdatingId(enquiry.id);
    setError("");

    try {
      const { error: updateError } = await supabase
        .from("customer_enquiries")
        .update({ status })
        .eq("id", enquiry.id);

      if (updateError) throw updateError;

      setEnquiries((current) =>
        current.map((item) =>
          item.id === enquiry.id ? { ...item, status } : item
        )
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update enquiry status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (enquiry: Enquiry) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the enquiry from "${enquiry.name}"? This cannot be undone.`
    );

    if (!confirmed) return;

    const { error: deleteError } = await supabase
      .from("customer_enquiries")
      .delete()
      .eq("id", enquiry.id);

    if (deleteError) {
      setError("Could not delete enquiry: " + deleteError.message);
      return;
    }

    setEnquiries((current) =>
      current.filter((item) => item.id !== enquiry.id)
    );
  };

  const serviceName = (slug: string) =>
    services.find((item) => item.slug === slug)?.name ?? slug;

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const statusStyle = (status: Enquiry["status"]) => {
    if (status === "new") {
      return "bg-blue-50 text-blue-700";
    }

    if (status === "contacted") {
      return "bg-amber-50 text-amber-700";
    }

    return "bg-green-50 text-green-700";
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
            Customer Enquiries
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            View and manage enquiries received through your website.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Total Enquiries</p>
            <p className="mt-2 text-2xl font-bold">{enquiries.length}</p>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">New Enquiries</p>
            <p className="mt-2 text-2xl font-bold text-blue-700">
              {enquiries.filter((item) => item.status === "new").length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Completed</p>
            <p className="mt-2 text-2xl font-bold text-green-700">
              {enquiries.filter((item) => item.status === "completed").length}
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-xl border bg-white p-10 text-center text-slate-500">
            <RefreshCw className="mx-auto mb-3 animate-spin" />
            Loading enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <h2 className="font-semibold text-slate-800">
              No customer enquiries yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              New enquiries submitted through your website will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border bg-white">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="border-b bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Service</th>
                  <th className="px-5 py-4">Source</th>
                  <th className="px-5 py-4">Page</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {enquiries.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td className="px-5 py-4 font-medium text-slate-900">
                      {enquiry.name}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      <a
                        href={`tel:${enquiry.phone}`}
                        className="font-medium text-blue-700 hover:underline"
                      >
                        {enquiry.phone}
                      </a>
                      {enquiry.email && (
                        <p className="mt-1 text-xs text-slate-500">
                          {enquiry.email}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {serviceName(enquiry.service)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
  {enquiry.source || "Not recorded"}
</td>

                      <td className="px-5 py-4 text-slate-600">
                       {enquiry.page_url ? (
                       <a
                       href={enquiry.page_url}
                       target="_blank"
                       rel="noopener noreferrer"
                         className="text-blue-700 hover:underline"
                                 >
                           {enquiry.page_url}
                         </a>
                         ) : (
                             "Not recorded"
                          )}
                  </td>

                    <td className="px-5 py-4 text-slate-500">
                      {formatDate(enquiry.created_at)}
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={enquiry.status}
                        disabled={updatingId === enquiry.id}
                        onChange={(e) =>
                          updateStatus(
                            enquiry,
                            e.target.value as Enquiry["status"]
                          )
                        }
                        className={`rounded-lg px-3 py-2 text-xs font-semibold outline-none disabled:opacity-50 ${statusStyle(enquiry.status)}`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => handleDelete(enquiry)}
                        className="text-slate-400 hover:text-red-600"
                        title="Delete enquiry"
                      >
                        <Trash2 size={17} />
                      </button>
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
