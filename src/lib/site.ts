export const SITE = {
  name: "Life Save Home Care",
  phoneDisplay: "+91 97717 79715",
  phoneTel: "tel:+919771779715",
  phoneE164: "+919771779715",
  email: "lifesavehomecare4@gmail.com",
  addressLine1: "1st Floor, E/5, P C Colony Rd, near Patliputra Khel Parisar, Kankarbagh  ",

  city: "Patna",
  region: "Bihar",
  postalCode: "800020",
  gstin: "10AAGCL7409R1Z6",
  mapsUrl: "https://maps.app.goo.gl/MmEP25isyY8DWh3q8",
  
  mapsEmbed:
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3256.326240861452!2d85.14826997850706!3d25.593029857454134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f2a7000c421a53%3A0x11f725656b2be19a!2sLife%20Save%20Home%20Care%20Pvt.%20Ltd.!5e1!3m2!1sen!2sin!4v1792043034251!5m2!1sen!2sin",
};

export const WA_GENERAL =
  "Hello Life Save Home Care, I would like information about your healthcare services.";
export const WA_AMBULANCE =
  "Hello Life Save Home Care, I need ambulance assistance. Please contact me.";

export function waLink(message: string = WA_GENERAL) {
  return `https://wa.me/919771779715?text=${encodeURIComponent(message)}`;
}

export const DISCLAIMER =
  "Life Save Home Care provides healthcare support and coordination services. Medical services are subject to patient condition, professional assessment, service availability and applicable medical guidance. In an emergency, contact appropriate emergency medical services immediately.";


  export const SERVICE_AREAS: string[] = [
  "Patna",
  "Muzaffarpur",
  "Gaya",
  "Bihar Sharif",
  "Ara",
  "Motihari",
  "Bhagalpur",
  "Darbhanga",
  "Sitamarhi",
  "Purnia",
  "Begusarai",
  "Chapra",
  "Madhepura",
  "Aurangabad",
];
export const SERVICE_AREA_LINKS = [
  { name: "Patna", path: "/services" },
  { name: "Muzaffarpur", path: "/home-healthcare/muzaffarpur" },
  { name: "Gaya", path: "/home-healthcare/gaya" },
  { name: "Bihar Sharif", path: "/home-healthcare/bihar-sharif" },
  { name: "Ara", path: "/home-healthcare/ara" },
  { name: "Motihari", path: "/home-healthcare/motihari" },
  { name: "Bhagalpur", path: "/home-healthcare/bhagalpur" },
  { name: "Darbhanga", path: "/home-healthcare/darbhanga" },
  { name: "Sitamarhi", path: "/home-healthcare/sitamarhi" },
  { name: "Purnia", path: "/home-healthcare/purnia" },
  { name: "Begusarai", path: "/home-healthcare/begusarai" },
  { name: "Chapra", path: "/home-healthcare/chapra" },
  { name: "Madhepura", path: "/home-healthcare/madhepura" },
  { name: "Aurangabad", path: "/home-healthcare/aurangabad" },
] as const;

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://www.lifesavehomecare.com/#localbusiness",
  name: SITE.name,
  url: "https://www.lifesavehomecare.com/",
 logo: "https://www.lifesavehomecare.com/assets/logo-DM50r9yZ.png",
 image: "https://www.lifesavehomecare.com/assets/logo-DM50r9yZ.png",
  description:
    "Home healthcare support and coordination services in Patna, Bihar, including nursing care, ICU setup at home, doctor visits, physiotherapy, blood tests and ambulance assistance.",
  telephone: SITE.phoneE164,
  email: SITE.email,
  hasMap: SITE.mapsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.addressLine1}`,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: "IN",
  },
  areaServed: {
  "@type": "City",
  name: "Patna",
},
};

