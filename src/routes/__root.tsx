import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import logo from "@/assets/logo.png";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer, MobileBar } from "@/components/site/Footer";
import { localBusinessLd } from "@/lib/site";
import { BookingPopup } from "@/components/site/BookingPopup";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link to="/" className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">Go home</Link>
          <Link to="/services" className="inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-medium hover:bg-secondary">All services</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end. You can try refreshing or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Try again
          </button>
          <a href="/" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Life Save Home Care – Home Healthcare & Ambulance in Patna" },
      { name: "description", content: "Home healthcare, nursing, ICU setup, physiotherapy and ambulance services in Patna, Bihar." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Life Save Home Care" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#1d4ed8" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" },
      {
        rel: "icon",
       type: "image/png",
       sizes: "96x96",
        href: "/favicon.png",
      },
    ],
    scripts: [
            {
        src: "https://www.googletagmanager.com/gtag/js?id=G-K4FYV519HV",
        async: true,
      },
      {
        children: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', 'G-K4FYV519HV');
        `,
      },
      { type: "application/ld+json", children: JSON.stringify(localBusinessLd) },
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "Life Save Home Care", url: "https://www.lifesavehomecare.com/" }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2">Skip to content</a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  const router = useRouter();

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isAdminRoute = pathname.startsWith("/admin");

  const previousPathname = useRef(pathname);

  const [transitionPhase, setTransitionPhase] = useState<
    "enter" | "exit" | null
  >(null);

  // Logo animation when the visitor navigates to another page
  useEffect(() => {
    if (previousPathname.current === pathname) return;

    previousPathname.current = pathname;

    // Do not show the animation on admin pages
    if (pathname.startsWith("/admin")) {
      setTransitionPhase(null);
      return;
    }

    // Respect the visitor's reduced-motion preference
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reduceMotion.matches) {
      setTransitionPhase(null);
      return;
    }

    setTransitionPhase("enter");

    const exitTimer = window.setTimeout(() => {
      setTransitionPhase("exit");
    }, 1200);

    const removeTimer = window.setTimeout(() => {
      setTransitionPhase(null);
    }, 1600);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [pathname]);

  // Existing section entrance animations
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-arrive");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    const observeSections = () => {
      document
        .querySelectorAll("#main :is(h1, h2, img, [data-entrance])")
        .forEach((element) => {
          if (
            !element.closest(".home-hero") &&
            !element.classList.contains("section-arrive")
          ) {
            if (
              element.closest("[data-entrance]") &&
              !element.hasAttribute("data-entrance")
            )
              return;

            observer.observe(element);
          }
        });
    };

    observeSections();

    const unsubscribe = router.subscribe("onResolved", () => {
      requestAnimationFrame(observeSections);
    });

    const stopMotion = () => {
      if (motion.matches) {
        observer.disconnect();

        document
          .querySelectorAll(".section-arrive")
          .forEach((element) =>
            element.classList.remove("section-arrive")
          );
      } else {
        observeSections();
      }
    };

    motion.addEventListener("change", stopMotion);

    return () => {
      observer.disconnect();
      unsubscribe();
      motion.removeEventListener("change", stopMotion);
    };
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      {!isAdminRoute && <Header />}

      <main id="main">
        <Outlet />
      </main>

      {!isAdminRoute && (
        <>
          <Footer />
          <MobileBar />
          <BookingPopup />
        </>
      )}

      {/* Life Save Home Care page transition */}
      {!isAdminRoute && transitionPhase && (
        <div
          className={`page-transition-overlay ${
            transitionPhase === "enter"
              ? "is-entering"
              : "is-exiting"
          }`}
          aria-hidden="true"
        >
          <img
            src={logo}
            alt=""
            className="page-transition-logo"
          />
        </div>
      )}
    </QueryClientProvider>
  );
}
