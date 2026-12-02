
import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Save } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Service, ImageKey, Category } from "@/data/services";

export const Route = createFileRoute("/admin/services_/new")({
  component: NewServicePage,
  head: () => ({
    meta: [
      { name: "robots", content: "noindex,nofollow" },
      { title: "Add New Service | Admin" },
    ],
  }),
});

const imageOptions: ImageKey[] = [
  "nursing", "elderly", "icu", "physio", "ambulance",
  "train", "air", "doctor", "blood", "tracheostomy",
  "wound", "ryles", "foley", "vaccination", "bedridden",
  "postop", "cancer", "paralysis", "dementia",
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function NewServicePage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState<Category>("home");
  const [h1, setH1] = useState("");
  const [short, setShort] = useState("");
  const [intro, setIntro] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [image, setImage] = useState<ImageKey>("nursing");
  const [icon, setIcon] = useState("Stethoscope");
  const [whoNeeds, setWhoNeeds] = useState("");
  const [provides, setProvides] = useState([{ title: "", text: "" }]);
  const [steps, setSteps] = useState([{ title: "", text: "" }]);
  const [faqs, setFaqs] = useState([{ q: "", a: "" }]);
  const [isPublished, setIsPublished] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!name.trim() || !slug.trim() || !h1.trim() || !metaTitle.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setError("Please use a valid lowercase URL slug with hyphens only.");
      return;
    }

    const validProvides = provides.filter(
      (item) => item.title.trim() && item.text.trim()
    );
    const validSteps = steps.filter(
      (item) => item.title.trim() && item.text.trim()
    );
    const validFaqs = faqs.filter(
      (item) => item.q.trim() && item.a.trim()
    );

    const content: Service = {
      slug,
      name: name.trim(),
      h1: h1.trim(),
      category,
      short: short.trim(),
      intro: intro.trim(),
      metaTitle: metaTitle.trim(),
      metaDescription: metaDescription.trim(),
      image,
      icon: icon.trim() || "Stethoscope",
      confirmed: false,
      whoNeeds: whoNeeds.split("\n").map((item) => item.trim()).filter(Boolean),
      provides: validProvides,
      steps: validSteps,
      faqs: validFaqs,
      related: [],
    };

    setLoading(true);

    try {
      const { data: lastService, error: orderError } = await supabase
  .from("services")
  .select("display_order")
  .order("display_order", { ascending: false })
  .limit(1)
  .maybeSingle();

if (orderError) throw orderError;

const nextDisplayOrder = (lastService?.display_order ?? 0) + 1;

const { error: insertError } = await supabase
  .from("services")
  .insert({
    slug,
    name: name.trim(),
    category,
    content,
    is_published: isPublished,
    display_order: nextDisplayOrder,
  });

if (insertError) throw insertError;

      if (insertError) throw insertError;

      alert("Service created successfully.");

      await navigate({ to: "/admin/services" });
    } catch (err) {
  console.error("Error creating service:", err);

  const errorMessage =
    err instanceof Error
      ? err.message
      : JSON.stringify(err);

  setError(errorMessage || "Unknown error occurred.");
}finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/admin/services"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={16} />
          Back to Services
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Add New Service
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Add a new service to your admin service database.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Basic Information
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Service Name *">
                <input required value={name} onChange={(e) => {
                  setName(e.target.value);
                  setSlug(slugify(e.target.value));
                  if (!h1) setH1(e.target.value);
                  if (!metaTitle) setMetaTitle(`${e.target.value} | Life Save Home Care`);
                }} className={inputClass} placeholder="e.g. Home Nursing Care" />
              </Field>

              <Field label="URL Slug *">
                <input required value={slug} onChange={(e) => setSlug(slugify(e.target.value))} className={inputClass} placeholder="home-nursing-care" />
              </Field>

              <Field label="Category *">
                <select value={category} onChange={(e) => setCategory(e.target.value as Category)} className={inputClass}>
                  <option value="home">Home Care</option>
                  <option value="ambulance">Ambulance</option>
                  <option value="specialized">Specialized Care</option>
                </select>
              </Field>

              <Field label="Service Image *">
                <select value={image} onChange={(e) => setImage(e.target.value as ImageKey)} className={inputClass}>
                  {imageOptions.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </Field>

              <Field label="Icon Name">
                <input value={icon} onChange={(e) => setIcon(e.target.value)} className={inputClass} />
              </Field>

              <Field label="Main Heading (H1) *">
                <input required value={h1} onChange={(e) => setH1(e.target.value)} className={inputClass} />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Short Description">
                <textarea rows={2} value={short} onChange={(e) => setShort(e.target.value)} className={inputClass} />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Introduction">
                <textarea rows={5} value={intro} onChange={(e) => setIntro(e.target.value)} className={inputClass} />
              </Field>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              SEO Information
            </h2>

            <div className="space-y-5">
              <Field label="SEO Title *">
                <input required value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} className={inputClass} />
              </Field>
              <Field label="SEO Meta Description">
                <textarea rows={3} value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} className={inputClass} />
              </Field>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Service Details
            </h2>
            <Field label="Who Needs This Service? (One item per line)">
              <textarea rows={5} value={whoNeeds} onChange={(e) => setWhoNeeds(e.target.value)} className={inputClass} placeholder={"Elderly patients\nPatients recovering after surgery"} />
            </Field>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Services Provided
            </h2>
            {provides.map((item, index) => (
              <div key={index} className="mb-4 grid gap-3 rounded-lg border border-slate-200 p-4">
                <Field label={`Service ${index + 1} Title`}>
                  <input value={item.title} onChange={(e) => setProvides((old) => old.map((v, i) => i === index ? { ...v, title: e.target.value } : v))} className={inputClass} />
                </Field>
                <Field label="Description">
                  <textarea rows={2} value={item.text} onChange={(e) => setProvides((old) => old.map((v, i) => i === index ? { ...v, text: e.target.value } : v))} className={inputClass} />
                </Field>
                <button type="button" onClick={() => setProvides((old) => old.filter((_, i) => i !== index))} className="text-left text-sm text-red-600">Remove</button>
              </div>
            ))}
            <button type="button" onClick={() => setProvides((old) => [...old, { title: "", text: "" }])} className="text-sm font-semibold text-blue-700">+ Add Service Detail</button>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Care Process Steps
            </h2>
            {steps.map((item, index) => (
              <div key={index} className="mb-4 grid gap-3 rounded-lg border border-slate-200 p-4">
                <Field label={`Step ${index + 1} Title`}>
                  <input value={item.title} onChange={(e) => setSteps((old) => old.map((v, i) => i === index ? { ...v, title: e.target.value } : v))} className={inputClass} />
                </Field>
                <Field label="Description">
                  <textarea rows={2} value={item.text} onChange={(e) => setSteps((old) => old.map((v, i) => i === index ? { ...v, text: e.target.value } : v))} className={inputClass} />
                </Field>
                <button type="button" onClick={() => setSteps((old) => old.filter((_, i) => i !== index))} className="text-left text-sm text-red-600">Remove</button>
              </div>
            ))}
            <button type="button" onClick={() => setSteps((old) => [...old, { title: "", text: "" }])} className="text-sm font-semibold text-blue-700">+ Add Step</button>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Frequently Asked Questions
            </h2>
            {faqs.map((item, index) => (
              <div key={index} className="mb-4 grid gap-3 rounded-lg border border-slate-200 p-4">
                <Field label={`Question ${index + 1}`}>
                  <input value={item.q} onChange={(e) => setFaqs((old) => old.map((v, i) => i === index ? { ...v, q: e.target.value } : v))} className={inputClass} />
                </Field>
                <Field label="Answer">
                  <textarea rows={3} value={item.a} onChange={(e) => setFaqs((old) => old.map((v, i) => i === index ? { ...v, a: e.target.value } : v))} className={inputClass} />
                </Field>
                <button type="button" onClick={() => setFaqs((old) => old.filter((_, i) => i !== index))} className="text-left text-sm text-red-600">Remove</button>
              </div>
            ))}
            <button type="button" onClick={() => setFaqs((old) => [...old, { q: "", a: "" }])} className="text-sm font-semibold text-blue-700">+ Add FAQ</button>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              Publishing
            </h2>
            <label className="flex items-center gap-3 text-sm text-slate-700">
              <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="h-4 w-4" />
              Publish this service in the admin database
            </label>
            <p className="mt-2 text-xs text-slate-500">
              Publishing here does not automatically create a public website page.
            </p>
          </section>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            <Link to="/admin/services" className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700">
              Cancel
            </Link>
            <button type="submit" disabled={loading} className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
              <Save size={16} />
              {loading ? "Saving..." : "Save Service"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-2 text-sm font-medium text-slate-700">
      <span>{label}</span>
      {children}
    </label>
  );
}
