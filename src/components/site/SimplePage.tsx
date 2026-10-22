
import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";

export function PageHeader({
  title,
  intro,
  crumb,
  backgroundImage,
  className,
}: {
  title: string;
  intro?: string;
  crumb: string;
  backgroundImage?: string;
   className?: string;
}) {
  return (
    <section
      className={`relative isolate overflow-hidden border-b
  bg-slate-50 bg-cover bg-center bg-no-repeat ${className ?? ""}`}
      style={{
        backgroundImage: backgroundImage
          ? `linear-gradient(90deg, rgba(255,255,255,0.35), rgba(235,245,255,0.15)), url("${backgroundImage}")`
          : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="container-site relative z-10 mx-auto
          w-full px-4 py-7
          sm:px-6 sm:py-10
          md:py-12
          lg:py-16
          lsh-fade-in"
      >
        <Breadcrumbs items={[{ label: crumb }]} />

        <h1
          className="mt-4 max-w-3xl
            text-2xl font-extrabold leading-tight
            text-[#0B2D5C]
            [overflow-wrap:anywhere]
            sm:mt-5 sm:text-3xl
            md:text-4xl
            lg:text-5xl
            xl:text-6xl
            lsh-slide-up"
        >
          {title}
        </h1>

        {intro && (
          <p
            className="mt-3 max-w-2xl
              text-sm leading-relaxed text-slate-700
              sm:mt-4 sm:text-base
              md:text-lg
              lsh-delay-1"
          >
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="container-site max-w-3xl py-12 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_text]:text-muted-foreground [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-muted-foreground">
      {children}
    </div>
  );
}
