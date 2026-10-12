import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { ServiceIcon } from "./icons";
import { images } from "./links";

export function ServiceCard({ s, showImage }: { s: Service; showImage?: boolean }) {
  return (
    <a href={`/${s.slug}`} data-entrance className="service-card group flex h-full min-w-0 flex-col rounded-2xl border bg-card p-6 shadow-card hover:border-primary/40 hover:shadow-lift">
      {showImage && <img src={images[s.image]} alt={s.name} loading="lazy" width={1200} height={900} className="-mx-6 -mt-6 mb-5 aspect-[4/3] w-[calc(100%+3rem)] max-w-none rounded-t-2xl object-cover" />}
      <div className="flex items-start justify-between gap-3">
        <span className={`grid size-12 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${s.category === "ambulance" ? "bg-emergency/10 text-emergency" : "bg-primary-soft text-primary"}`}>
          <ServiceIcon name={s.icon} className="size-6" />
        </span>
        {!s.confirmed && <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-muted-foreground">Enquire for availability</span>}
      </div>
      <h3 className="mt-5 text-lg font-bold">{s.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
        Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </a>
  );
}
