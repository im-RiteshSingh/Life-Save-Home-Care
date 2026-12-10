
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { ServiceIcon } from "./icons";
import { images } from "./links";

export function ServiceCard({
  s,
  showImage,
}: {
  s: Service;
  showImage?: boolean;
}) {
  return (
    <a
      href={`/${s.slug}`}
      data-entrance
      className="service-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-card p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none"
    >
      {showImage && (
        <div className="-mx-6 -mt-6 mb-5 overflow-hidden">
          <img
            src={images[s.image]}
            alt={s.name}
            loading="lazy"
            width={1200}
            height={900}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
          />
        </div>
      )}

      <div className="flex items-start justify-between gap-3">
        <span
          className={`grid size-12 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transform-none motion-reduce:transition-none ${
            s.category === "ambulance"
              ? "bg-emergency/10 text-emergency"
              : "bg-primary-soft text-primary"
          }`}
        >
          <ServiceIcon name={s.icon} className="size-6" />
        </span>

        {!s.confirmed && (
          <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-muted-foreground">
            Enquire for availability
          </span>
        )}
      </div>

      <h3 className="mt-5 text-lg font-bold">{s.name}</h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {s.short}
      </p>

      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
        Learn more
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
          aria-hidden="true"
        />
      </span>
    </a>
  );
}
