import {
  Accessibility, Activity, Ambulance, Bandage, Bed, Brain, ClipboardCheck, Droplet, HandHeart,
  HeartPulse, Home, Package, Plane, Ribbon, ShieldPlus, Stethoscope, Syringe, TestTube,
  TrainFront, UserRound, Users, Wind, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Accessibility, Activity, Ambulance, Bandage, Bed, Brain, ClipboardCheck, Droplet, HandHeart,
  HeartPulse, Home, Package, Plane, Ribbon, ShieldPlus, Stethoscope, Syringe, TestTube,
  TrainFront, UserRound, Users, Wind,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const I = map[name] ?? HeartPulse;
  return <I className={className} aria-hidden="true" />;
}
