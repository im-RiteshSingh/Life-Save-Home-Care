import { services } from "@/data/services";
import nursing from "@/assets/hero-home-nursing.jpg";
import icu from "@/assets/home-icu.jpg";
import physio from "@/assets/physiotherapy.jpg";
import ambulance from "@/assets/ambulance.jpg";
import train from "@/assets/train-ambulance.jpg";
import air from "@/assets/air-ambulance.jpg";

export const images = { nursing, icu, physio, ambulance, train, air };

const extra: Record<string, string> = {
  "ambulance-services-patna": "Ambulance Services",
};

export function nameFor(slug: string) {
  return services.find((s) => s.slug === slug)?.name ?? extra[slug] ?? slug;
}
