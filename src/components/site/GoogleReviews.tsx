
import { useEffect } from "react";

export function GoogleReviews() {
  useEffect(() => {
    const scriptId = "elfsight-platform-script";

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;

      document.body.appendChild(script);
    }
  }, []);

  return (
    <section className="my-8 border-y bg-secondary/40 py-14 sm:my-10 sm:py-16">
      <div className="container-site">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            What Our Customers Say
          </h2>

          <p className="mt-3 leading-7 text-muted-foreground">
            Read genuine customer feedback about Life Save Home Care
            from our Google Business Profile.
          </p>
        </div>

        <div
          className="elfsight-app-543e3f39-0424-45b0-b115-76f57adfc594"
          data-elfsight-app-lazy
        />
      </div>
    </section>
  );
}
