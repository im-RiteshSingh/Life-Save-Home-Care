export const SITE = {
  name: "Life Save Home Care",
  phoneDisplay: "+91 97717 79715",
  phoneTel: "tel:+919771779715",
  phoneE164: "+919771779715",
  email: "lifesavehomecare4@gmail.com",
  addressLine1: "E/5 P. C. Colony, Kankarbagh",
  addressLine2: "Near Patliputra Khel Parisar, Gate No. 2",
  city: "Patna",
  region: "Bihar",
  postalCode: "800020",
  gstin: "10AAMFL7180Q1ZS",
  mapsUrl: "https://maps.app.goo.gl/nGwnYptM2Hr4pQDQ7",
  mapsEmbed:
    "https://www.google.com/maps?q=P.+C.+Colony+Kankarbagh+Patna+800020&output=embed",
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

export const SERVICE_AREAS = [
  "Patna",
  "Muzaffarpur",
  "Gaya",
  "Bihar Sharif",
  "Aara",
  "Motihari",
  "Bhagalpur",
  "Darbhanga",
  "Sitamarhi",
  "Purnia",
  "Begusarai",
  "Chapra",
  "Madhepura",
];

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: SITE.name,
  telephone: SITE.phoneE164,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.addressLine1}, ${SITE.addressLine2}`,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Patna" },
};
