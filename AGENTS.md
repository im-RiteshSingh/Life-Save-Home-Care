<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Service content lives in src/data/services.ts; each service URL is a thin route file rendering ServicePage — keeps service pages consistent and edits in one place.
- Specialized care uses its own service category and listing route; navigation, cards and booking choices derive from the shared service data to stay consistent.
- Booking form hands off to WhatsApp instead of storing data — no backend needed and no medical data kept on the site.

- Retain existing URLs for the selected services when changing display names — avoids breaking existing links.
- Keep bottom floating contact controls in the shared footer with reserved bottom space — makes them available on every page without covering footer links.
- Keep the passenger gallery in a separate route backed by a curated photo data module — only owner-supplied, consented images appear publicly, without collecting patient photos on the site.
- Observe individual headings, images and service cards in the shared layout with IntersectionObserver and route-resolution events; keep content visible without JavaScript, avoid nested entrance animations, and disable motion for reduced-motion users — lightweight shared motion preserves loading and accessibility across every page.
