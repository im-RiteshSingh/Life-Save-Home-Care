import { services } from "@/data/services";
import nursing from "@/assets/hero-home-nursing.jpg";
import icu from "@/assets/home-icu.jpg";
import elderly from "@/assets/elderly-care.jpg";
import physio from "@/assets/physiotherapy.jpg";
import ambulance from "@/assets/ambulance.jpg";
import train from "@/assets/train-ambulance.jpg";
import air from "@/assets/air-ambulance.jpg";
import doctor from "@/assets/doctor-visit.jpg";
import blood from "@/assets/blood-test.jpg";
import tracheostomy from "@/assets/tracheostomy-care.jpg";
import wound from "@/assets/wound-dressing.jpg";
import ryles from "@/assets/ryles-tube-feeding.jpg";
import foley from "@/assets/foley-catheter.jpg";
import vaccination from "@/assets/vaccination-home.jpg";
import bedridden from "@/assets/bedridden-care.jpg";
import postop from "@/assets/post-operative-care.jpg";
import cancer from "@/assets/cancer-care.jpg";
import paralysis from "@/assets/paralysis-care.jpg";
import dementia from "@/assets/dementia-care.jpg";

export const images = { nursing, elderly, icu, physio, ambulance, train, air, doctor, blood, tracheostomy, wound, ryles, foley, vaccination, bedridden, postop, cancer, paralysis, dementia };

const extra: Record<string, string> = {
  "ambulance-services-patna": "Ambulance Services",
};

export function nameFor(slug: string) {
  return services.find((s) => s.slug === slug)?.name ?? extra[slug] ?? slug;
}
