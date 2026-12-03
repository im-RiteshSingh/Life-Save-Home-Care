
import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Newspaper,
  Stethoscope,
  Image,
  MessageSquare,
  Search,
  Settings,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  HeartPulse,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | Life Save Home Care" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboard,
});

const modules = [
  {
    title: "Blog Management",
    description: "Create, edit and manage website blogs.",
    icon: Newspaper,
    status: "Active",
    to: "/admin/blogs",
  },
  {
    title: "Services Management",
    description: "Manage healthcare services and descriptions.",
    icon: Stethoscope,
    status: "Active",
    to: "/admin/services",
  },
 {
  title: "Gallery Management",
  description: "Upload and manage photos displayed in the website gallery.",
  icon: Image,
  status: "Active",
  to: "/admin/gallery",
},
  {
  title: "Customer Enquiries",
  description: "View and manage customer enquiries.",
  icon: MessageSquare,
  status: "Active",
  to: "/admin/enquiries",
},
  {
    title: "SEO Management",
    description: "Manage page titles and SEO descriptions.",
    icon: Search,
    status: "Setup pending",
  },
  {
    title: "Website Settings",
    description: "Manage website information and settings.",
    icon: Settings,
    status: "Active",
    to: "/admin/website-settings",
  },
];

function AdminDashboard() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

        <nav className="flex-1 space-y-2 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700">
            <LayoutDashboard size={19} />
            Dashboard
          </div>
          <p className="px-4 pb-1 pt-6 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Management modules
          </p>
         {modules.map((module) => {
  const Icon = module.icon;

  const content = (
    <>
      <Icon size={19} />
      {module.title}
    </>
  );

  return module.to ? (
    <Link
      key={module.title}
      to={module.to}
      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
    >
      {content}
    </Link>
  ) : (
    <div
      key={module.title}
      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600"
    >
      {content}
    </div>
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
                Dashboard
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

        <main className="mx-auto max-w-7xl p-5 sm:p-8">
          <section className="mb-8 rounded-2xl bg-gradient-to-r from-blue-800 to-blue-600 p-6 text-white shadow-sm sm:p-8">
            <p className="mb-2 text-sm font-medium text-blue-100">
              ADMINISTRATION PANEL
            </p>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Welcome to your dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
              Manage your website content, healthcare services,
              customer enquiries and SEO from one place.
            </p>
          </section>

          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              Website Management
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your website administration modules.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
           {modules.map((module) => {
  const Icon = module.icon;

  const card = (
    <>
      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <Icon size={23} />
        </div>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
          {module.status}
        </span>
      </div>

      <h3 className="text-lg font-bold text-slate-900">
        {module.title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {module.description}
      </p>

      <div className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-400">
        {module.to
  ? `Open ${module.title}`
  : "Configuration pending"}
        <ArrowUpRight size={16} />
      </div>
    </>
  );

  const className =
    "block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md";

  return module.to ? (
    <Link key={module.title} to={module.to} className={className}>
      {card}
    </Link>
  ) : (
    <div key={module.title} className={className}>
      {card}
    </div>
  );
})}
          </div>

          <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <h3 className="font-semibold text-blue-900">
              Admin panel setup
            </h3>
            <p className="mt-1 text-sm leading-6 text-blue-800">
              Your administrator login is connected. The management
              modules will be activated as we configure their database
              and functionality.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
