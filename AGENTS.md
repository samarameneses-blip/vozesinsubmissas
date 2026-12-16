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

- Render the final article from structured document blocks with stable source-order identifiers and inline marks; record the document/tab and current sourceIndex on reimport while keeping reporting separate from visualizations, so updates preserve wording, formatting and existing media placements.
- Keep unavailable article media as explicit empty states; never simulate recorded interview playback.
- Keep quote selection, source-preserving slices and highlight ranges in a presentation module; never rewrite imported document runs to apply visual effects.
- Reuse a one-way scroll reveal hook for charts, highlights and chapter headings, with full static output and reduced-motion fallback for readable SSR.
- Mount only the active opening screen to prevent adjacent narrative steps from appearing simultaneously.
- Use a click-to-load privacy-enhanced YouTube embed for supplied reportage links, keeping reference screen recordings out of the article.
- Keep article photo placements and caption metadata in a presentation manifest keyed by source paragraph IDs; resolve existing placeholders there without changing imported document blocks.
- Keep gallery quote attribution separate from photographic credit in the album manifest so both remain visible without confusing the speaker with the image source.
- Compose Bauru's four mortality blocks around the shared scroll-driven columns and source data; render the camera block independently in chapter 3 so moving its period, photo and caveat preserves reporting and the original chart.
- Format supplied photo credits through the shared photoCredit function at every active photo renderer; this keeps external reproduction attribution consistent without inventing missing authorship.
- Keep infographic photo metadata in a presentation manifest and render original-ratio images with the shared one-way reveal hook so credits and image proportions remain independent of chart animation.
- Compose institutional-violence scrollytelling as two CSS-sticky scenes with separate presentation data and the shared reveal hook; this preserves imported reporting and keeps reduced-motion output readable.
- Keep election portraits, office grouping and inline link marks in a separate presentation module; imported proposal wording stays independent of layout, and the original isolated hand uses a once-per-mount viewport trigger with a static reduced-motion fallback.
- Keep camera deployment, statewide monitoring and operating intervals in a separate presentation module with independent reveals; this prevents local/state scope confusion without rewriting imported reporting.
- Keep the justice timeline events in their own presentation module rendered by a `timeline` block; the path is one continuous wave through the measured marker positions that never doubles back (horizontal on wide screens with texts alternating above and below, running down the page on narrow ones), drawn one-way on scroll with scroll setting each event's target and a fixed per-event pace following it in order, so legal updates change in one place. The section spans nearly the full viewport width over a clearly visible photograph under a subtle dark tint, with texts on cream cards and its credit rendered through the shared photoCredit function.
- Keep the award-ceremony recordings, captions and credits in their own presentation manifest rendered by an `award-videos` block with native controls and no preload; this keeps videos out of photo albums and fetches no media until the reader plays.
- Render the final statement as a `closing` block that must stay the last block of the article; this keeps the ending unique when the text is reimported.
- Serve every image and video from real files under `public/media/`, referenced by plain `/media/...` paths; never use `.asset.json` pointers or `/__l5e/` URLs, so the exported code runs on external hosts such as Vercel.
