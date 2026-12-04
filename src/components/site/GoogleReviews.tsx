import { useEffect } from "react";

export function GoogleReviews() {
  useEffect(() => {
    const scriptId = "sociablekit-google-reviews-script";

    // Avoid loading the script more than once
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");

      script.id = scriptId;
      script.src =
        "https://widgets.sociablekit.com/google-reviews/widget.js";
      script.async = true;

      document.body.appendChild(script);
    }

    return () => {
      // No need to remove the script when navigating between pages
    };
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
          className="sk-ww-google-reviews"
          data-embed-id="25733726"
        />
      </div>
    </section>
  );
}