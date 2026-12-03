import { useEffect, useState, type FormEvent } from "react";
import {
  createFileRoute,
  Link,
  useNavigate,
} from "@tanstack/react-router";
import {
  LayoutDashboard,
  Newspaper,
  Stethoscope,
  Image,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  HeartPulse,
  Save,
  Building2,
  Phone,
  Share2,
  Globe,
  Search,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/admin/website-settings")({
  head: () => ({
    meta: [
      { title: "Website Settings | Life Save Home Care" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: WebsiteSettings,
});

type SettingsForm = Record<string, string>;

const initialSettings: SettingsForm = {
  business_name: "Life Save Home Care",
  phone: "+91 97717 79715",
  whatsapp: "+91 97717 79715",
  email: "lifesavehomecare4@gmail.com",
  address:
    "1st Floor, E/5 P. C. Colony, Kankarbagh, Near Patliputra Khel Parisar, Gate 2, Patna, Bihar 800020",
  business_description: "",
  facebook_url: "",
  instagram_url: "",
  youtube_url: "",
  linkedin_url: "",
  pinterest_url: "",
  website_url: "https://www.lifesavehomecare.com/",
  footer_description: "",
  copyright_text: "",
  default_meta_title: "",
  default_meta_description: "",
  og_image_url: "",
};

const navigation = [
  { title: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Blog Management", to: "/admin/blogs", icon: Newspaper },
  { title: "Services Management", to: "/admin/services", icon: Stethoscope },
  { title: "Gallery Management", to: "/admin/gallery", icon: Image },
  { title: "Customer Enquiries", to: "/admin/enquiries", icon: MessageSquare },
  {
    title: "Website Settings",
    to: "/admin/website-settings",
    icon: Settings,
  },
];

const sections = [
  {
    title: "Business Information",
    description: "Manage your business name and basic information.",
    icon: Building2,
    fields: [
      { key: "business_name", label: "Business Name", type: "text" },
      { key: "business_description", label: "Business Description", type: "textarea" },
      { key: "address", label: "Business Address", type: "textarea" },
    ],
  },
  {
    title: "Contact Information",
    description: "Update the phone, WhatsApp and email details.",
    icon: Phone,
    fields: [
      { key: "phone", label: "Contact Number", type: "text" },
      { key: "whatsapp", label: "WhatsApp Number", type: "text" },
      { key: "email", label: "Business Email", type: "email" },
    ],
  },
  {
    title: "Social Media Links",
    description: "Add links to your official social media profiles.",
    icon: Share2,
    fields: [
      { key: "facebook_url", label: "Facebook URL", type: "url" },
      { key: "instagram_url", label: "Instagram URL", type: "url" },
      { key: "youtube_url", label: "YouTube URL", type: "url" },
      { key: "linkedin_url", label: "LinkedIn URL", type: "url" },
      { key: "pinterest_url",label: "Pinterest URL", type: "url",},
    ],
  },
  {
    title: "Website and Footer",
    description: "Manage your website URL and footer information.",
    icon: Globe,
    fields: [
      { key: "website_url", label: "Website URL", type: "url" },
      { key: "footer_description", label: "Footer Description", type: "textarea" },
      { key: "copyright_text", label: "Copyright Text", type: "text" },
    ],
  },
  {
    title: "Default SEO Settings",
    description: "Set default SEO information for pages without their own metadata.",
    icon: Search,
    fields: [
      { key: "default_meta_title", label: "Default Meta Title", type: "text" },
      {
        key: "default_meta_description",
        label: "Default Meta Description",
        type: "textarea",
      },
      { key: "og_image_url", label: "Social Sharing Image URL", type: "url" },
    ],
  },
];

function WebsiteSettings() {
  const navigate = useNavigate();

  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<SettingsForm>(initialSettings);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  useEffect(() => {
    let active = true;

    const checkAdmin = async () => {
      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          await navigate({ to: "/admin/login" });
          return;
        }

        const { data: admin, error } = await supabase
          .from("admin_users")
          .select("user_id")
          .eq("user_id", user.id)
          .maybeSingle();

        if (error || !admin) {
          await supabase.auth.signOut();
          await navigate({ to: "/admin/login" });
          return;
        }

        if (active) {
          setAuthorized(true);
          setChecking(false);
        }
      } catch {
        await navigate({ to: "/admin/login" });
      }
    };

    void checkAdmin();

    return () => {
      active = false;
    };
  }, [navigate]);

  useEffect(() => {
    if (!authorized) return;

    let active = true;

    const loadSettings = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("website_settings")
        .select("*")
        .eq("id", 1)
        .maybeSingle();

      if (!active) return;

      if (error) {
        setMessage("Unable to load website settings: " + error.message);
        setMessageType("error");
      } else if (data) {
        const loadedSettings: SettingsForm = { ...initialSettings };

        Object.keys(initialSettings).forEach((key) => {
          const value = data[key as keyof typeof data];

          if (typeof value === "string") {
            loadedSettings[key] = value;
          }
        });

        setForm(loadedSettings);
      }

      setLoading(false);
    };

    void loadSettings();

    return () => {
      active = false;
    };
  }, [authorized]);

  const handleChange = (key: string, value: string) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      const { error } = await supabase
        .from("website_settings")
        .update({
          ...form,
          updated_at: new Date().toISOString(),
        })
        .eq("id", 1);

      if (error) {
        throw error;
      }

      setMessage("Website settings saved successfully.");
      setMessageType("success");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unexpected error occurred.";

      setMessage("Unable to save settings: " + errorMessage);
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    await navigate({ to: "/admin/login" });
  };

  if (checking || !authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">
          Checking administrator access...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
            <HeartPulse size={23} />
          </div>
          <div>
            <h1 className="font-bold text-slate-900">Life Save</h1>
            <p className="text-xs text-slate-500">Admin Panel</p>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="ml-auto text-slate-500 lg:hidden"
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          <p className="px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Management modules
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;
            const active = item.title === "Website Settings";

            return (
              <Link
                key={item.title}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  active
                    ? "bg-blue-50 font-semibold text-blue-700"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <Icon size={19} />
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Sign Out
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <div className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Website Settings
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                Life Save Home Care Pvt. Ltd.
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <LogOut size={17} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </header>

        <main className="mx-auto max-w-5xl p-5 sm:p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">
              Website Settings
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Manage your business details, contact information, social media
              links and default website information.
            </p>
          </div>

          {message && (
            <div
              className={`mb-6 rounded-xl border p-4 text-sm ${
                messageType === "success"
                  ? "border-green-200 bg-green-50 text-green-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          {loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
              Loading website settings...
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-6">
              {sections.map((section) => {
                const Icon = section.icon;

                return (
                  <section
                    key={section.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
                  >
                    <div className="mb-6 flex items-start gap-3 border-b border-slate-100 pb-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <Icon size={22} />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {section.title}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                          {section.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {section.fields.map((field) => (
                        <div
                          key={field.key}
                          className={
                            field.type === "textarea" ? "sm:col-span-2" : ""
                          }
                        >
                          <label
                            htmlFor={field.key}
                            className="mb-2 block text-sm font-medium text-slate-700"
                          >
                            {field.label}
                          </label>

                          {field.type === "textarea" ? (
                            <textarea
                              id={field.key}
                              value={form[field.key] ?? ""}
                              onChange={(event) =>
                                handleChange(field.key, event.target.value)
                              }
                              rows={3}
                              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                          ) : (
                            <input
                              id={field.key}
                              type={field.type}
                              value={form[field.key] ?? ""}
                              onChange={(event) =>
                                handleChange(field.key, event.target.value)
                              }
                              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-semibold text-blue-900">
                    Save Website Settings
                  </h3>
                  <p className="mt-1 text-sm text-blue-800">
                    Save your changes to the website settings database.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Save size={18} />
                  {saving ? "Saving..." : "Save Settings"}
                </button>
              </div>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}