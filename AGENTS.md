<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Public website architecture

- Keep public content in typed bilingual data and shared editorial blocks, with distinct TanStack content routes; this preserves translations and consistent page navigation.
- Provide language state in the root layout, defaulting to Vietnamese without browser-storage initialization; this keeps SSR hydration consistent and language selection intact during navigation.
- Gate course registration through explicit approval state; proposed offerings must not render enrollment or payment controls.
- Keep the foundational philosophy in typed bilingual article data and one shared summary block linked to its own content route; this keeps the homepage, organization and framework presentations consistent.
- Keep interactive philosophy content in typed bilingual data and a dedicated presentation block, with the original essay available in an expandable section; this separates exploration from long-form reading without duplicating shared summaries.
- Keep FIG. 01 pointer rotation in a bounded pure helper and animate it with spring motion values only for fine mouse pointers without reduced-motion preference; this keeps limits testable and touch reading stable.
- Keep the founder story in typed data (src/lib/story-content.ts) rendered by one StorySection placed above the philosophy summary on the homepage; chapters stay collapsible to keep the homepage scannable.
- Anchor story photos to typed paragraph photo IDs and resolve CDN assets in the shared presentation; this keeps image placement tied to the relevant passage without altering source prose.
- Chapter summaries are pre-generated once with the AI Gateway (scripts/summarize-story.ts → src/lib/story-summaries.ts), not at page load; avoids per-visit model cost and latency. Explicit editorial summaries in chapter data take precedence, preserving supplied wording without changing generated output; regenerate only non-overridden summaries when their chapter text changes.
