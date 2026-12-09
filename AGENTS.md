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

## Project rules

- Named content pages are real routes (e.g. `/about`), while the homepage's original
  sections stay toggled by the `?p=` search param; `src/axxel/SiteNav.tsx` is the single
  shared menu both use. Why: the approved design arrives as one HTML file with in-page
  sections, so rewriting those as routes would change what the user already signed off on.

