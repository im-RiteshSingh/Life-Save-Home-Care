import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { Instagram, Facebook,Youtube,Linkedin } from "lucide-react";
import { FaPinterest } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { byCategory } from "@/data/services";
import { DISCLAIMER, SITE, waLink } from "@/lib/site";
import { Logo } from "./Header";

const cols = [
  {
    title: "Company",
    links: [
      ["/", "Home"],
      ["/about-us", "About Us"],
      ["/services", "All Services"],
      ["/service-areas", "Service Areas"],
      ["/gallery", "Gallery"],
      ["/contact", "Contact"],
      ["/blog", "Blog"],
    ],
  },




  {
    title: "Specialized Care",
    links: [
      ["/specialized-care", "All Specialized Care"],
      ...byCategory("specialized").map((s) => [`/${s.slug}`, s.name]),
    ],
  },
  {
    title: "Home Healthcare",
    links: byCategory("home")
      .filter((s) => s.confirmed)
      .map((s) => [`/${s.slug}`, s.name]),
  },
  {
    title: "Ambulance",
    links: [
      ["/ambulance-services-patna", "Ambulance Services"],
      ...byCategory("ambulance").map((s) => [`/${s.slug}`, s.name]),
    ],
  },
];


const serviceAreaCities = [
  { name: "Patna", slug: null },
  { name: "Muzaffarpur", slug: "muzaffarpur" },
  { name: "Gaya", slug: "gaya" },
  { name: "Bihar Sharif", slug: "bihar-sharif" },
  { name: "Ara", slug: "ara" },
  { name: "Motihari", slug: "motihari" },
  { name: "Bhagalpur", slug: "bhagalpur" },
  { name: "Darbhanga", slug: "darbhanga" },
  { name: "Sitamarhi", slug: "sitamarhi" },
  { name: "Purnia", slug: "purnia" },
  { name: "Begusarai", slug: "begusarai" },
  { name: "Chapra", slug: "chapra" },
  {name: "Madhepura", slug: "madhepura" },
  { name: "Aurangabad", slug: "aurangabad" },
];

const defaultSocialLinks = {
  instagram: "https://www.instagram.com/lifesavehomecare/",
  facebook: "https://www.facebook.com/lifesavehomecare/",
  youtube: "https://www.youtube.com/@LifeSaveHomeCareprivatelimited",
  pinterest: "https://in.pinterest.com/lifesavehomecare/",
  linkedin: "https://www.linkedin.com/company/lifesavehomecare/",
};

export function Footer() {

    const [socialLinks, setSocialLinks] = useState(defaultSocialLinks);

  useEffect(() => {
    let active = true;

    const loadSocialLinks = async () => {
      const { data, error } = await supabase
        .from("website_settings")
        .select(
          "facebook_url, instagram_url, youtube_url, pinterest_url, linkedin_url"
        )
        .eq("id", 1)
        .maybeSingle();

      if (!active || error || !data) return;

      setSocialLinks({
        instagram: data.instagram_url || defaultSocialLinks.instagram,
        facebook: data.facebook_url || defaultSocialLinks.facebook,
        youtube: data.youtube_url || defaultSocialLinks.youtube,
        pinterest: data.pinterest_url || defaultSocialLinks.pinterest,
        linkedin: data.linkedin_url || defaultSocialLinks.linkedin,
      });
    };

    void loadSocialLinks();

    return () => {
      active = false;
    };
  }, []);
  return (
    <footer className="bg-ink pb-24 text-ink-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <div className="inline-block rounded-xl bg-card p-2 text-card-foreground">
            <Logo />
          </div>

          <address className="mt-5 space-y-1 text-sm not-italic text-ink-foreground/80">
            <p className="font-semibold text-ink-foreground">{SITE.name}</p>
           <p>
  {SITE.addressLine1}, {SITE.city}, {SITE.region} - {SITE.postalCode}
</p>
            <p className="pt-2">
              <a href={SITE.phoneTel} className="hover:underline">
                {SITE.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${SITE.email}`}
                className="break-all hover:underline"
              >
                {SITE.email}
              </a>
            </p>
            <p className="pt-2 text-xs">GSTIN: {SITE.gstin}</p>
          </address>

          {/* Social Media Links */}
          <div className="mt-6">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider">
              Follow Us
            </h2>

            <div className="flex items-center gap-3">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Life Save Home Care on Instagram"
                title="Instagram"
                className="inline-flex size-10 items-center justify-center rounded-full border border-ink-foreground/25 text-ink-foreground transition-colors hover:border-pink-500 hover:bg-pink-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>

              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Life Save Home Care on Facebook"
                title="Facebook"
                className="inline-flex size-10 items-center justify-center rounded-full border border-ink-foreground/25 text-ink-foreground transition-colors hover:border-blue-500 hover:bg-blue-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Facebook size={20} aria-hidden="true" />
              </a>
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Life Save Home Care on YouTube"
                title="YouTube"
                className="inline-flex size-10 items-center justify-center rounded-full border border-ink-foreground/25 text-ink-foreground transition-colors hover:border-blue-500 hover:bg-blue-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
              >
               
            <Youtube className="size-5" aria-hidden="true" />
            </a>

             <a
                href={socialLinks.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Life Save Home Care on Pinterest"
                title="Pinterest"
                className="inline-flex size-10 items-center justify-center rounded-full border border-ink-foreground/25 text-ink-foreground transition-colors hover:border-blue-500 hover:bg-blue-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
              >
               
            <FaPinterest className="size-5" aria-hidden="true" />
            </a>
            <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Life Save Home Care on LinkedIn"
            title="LinkedIn"
          className="inline-flex size-10 items-center justify-center rounded-full border border-ink-foreground/25 text-ink-foreground transition-colors hover:border-blue-500 hover:bg-blue-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
          >
      <Linkedin size={20} aria-hidden="true" />
      </a>

            </div>
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="text-sm font-bold uppercase tracking-wider">
              {c.title}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-foreground/75">
              {c.links.map(([to, l]) => (
                <li key={to}>
                  <a
                    href={to}
                    className="hover:text-ink-foreground hover:underline"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}


        {/* Service Areas */}
        <div className="lg:col-span-6">
          <h2 className="text-sm font-bold uppercase tracking-wider">
            Home Healthcare Services in Patna
          </h2>

          <p className="mt-3 max-w-3xl text-sm text-ink-foreground/75">
            Based in Kankarbagh, Patna, Life Save Home Care has confirmed
            operational service coverage in Patna. Families from other
            cities can contact us with their requirements. Availability
            outside Patna is reviewed individually and is not guaranteed.
          </p>

          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {serviceAreaCities.map((city) => (
              <li key={city.name}>
                {city.slug === null ? (
                  <Link
                    to="/services"
                    className="text-ink-foreground/80 transition-colors hover:text-ink-foreground hover:underline"
                  >
                    {city.name}
                  </Link>
                ) : (
                  <Link
                    to="/home-healthcare/$city"
                    params={{ city: city.slug }}
                    className="text-ink-foreground/80 transition-colors hover:text-ink-foreground hover:underline"
                  >
                    {city.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <Link
            to="/service-areas"
            className="mt-5 inline-block text-sm font-semibold text-ink-foreground hover:underline"
          >
            Explore All Service Areas →
          </Link>
        </div>

      </div>

      <div className="border-t border-ink-foreground/15">
        <div className="container-site space-y-4 py-6 text-xs text-ink-foreground/65">
          <p className="max-w-4xl">{DISCLAIMER}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span>
              © {new Date().getFullYear()} {SITE.name}
            </span>
            <Link to="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:underline">
              Terms &amp; Conditions
            </Link>
            <Link to="/disclaimer" className="hover:underline">
              Disclaimer
            </Link>
            <a href="/sitemap.xml" className="hover:underline">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const floatBtn =
  "group relative flex size-14 items-center justify-center rounded-full shadow-lift transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 lg:size-16";

function FloatRing({ color, delay }: { color: string; delay?: string }) {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 rounded-full opacity-60 animate-float-ring"
      style={{ border: `2px solid ${color}`, animationDelay: delay ?? "0.4s" }}
    />
  );
}

export function MobileBar() {
  return (
    <nav
      aria-label="Floating contact"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex items-end justify-between pb-[env(safe-area-inset-bottom)]"
    >
      <span className="pointer-events-auto ml-3 flex flex-col items-center gap-1.5 lg:ml-6 lg:mb-5">
        <a
          href={SITE.phoneTel}
          aria-label={`Call ${SITE.phoneDisplay}`}
          className={`${floatBtn} bg-emergency text-emergency-foreground`}
        >
          <FloatRing color="var(--color-emergency)" />
          <Phone className="size-6" aria-hidden="true" />
        </a>
       
      </span>

      <span className="pointer-events-auto mr-3 flex flex-col items-center gap-1.5 lg:mr-6 lg:mb-5">
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={`${floatBtn} bg-whatsapp text-whatsapp-foreground`}
        >
          <FloatRing color="var(--color-whatsapp)" />
          <FontAwesomeIcon
            icon={faWhatsapp}
            className="size-7"
            aria-hidden="true"
          />
        </a>
      
      </span>
    </nav>
  );
}