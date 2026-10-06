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
- Booking form hands off to WhatsApp instead of storing data — no backend needed and no medical data kept on the site.

- Retain existing URLs for the selected services when changing display names — avoids breaking existing links.
- Keep floating contact controls in the shared header with reserved space — makes them available without covering navigation.
