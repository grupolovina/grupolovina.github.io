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

## Project rules
- Public reads of menu documents must use an explicit recognized-key allowlist, so unrelated future documents remain private.
- Dish photo fallbacks use one shared placeholder asset; item-specific uploaded photos take precedence so real photos can replace it independently.
- Render wine country flags through CountryFlag, which accepts legacy emoji or country codes, to keep saved menu data compatible without relying on system emoji fonts.
- Updated restaurant menus are browser-safe static data selected per restaurant in `MenuConfig`; prefer them over the legacy shared-sheet fallback to preserve each supplied menu without affecting other restaurants.
- Wine Drive links are optional and configured per restaurant; only render the original-letter button when a link exists, to avoid sending guests to another restaurant's letter.
- Each brand site (restaurants, Rancho da Ema) is a route rendered by `RestaurantPage` from data in `src/data/sites.ts` — one data source keeps all link pages consistent.
- This standalone export uses optimized physical media in public/media; asset JSON imports point to local /media URLs so no Lovable media proxy is needed.
- Rancho da Ema uses the `.theme-rancho` token override class; custom utilities must read `var(--token)` directly, not `var(--color-token)`, so scoped overrides apply.
- Menus live in a Google Sheet (connector, `src/lib/sheets.server.ts`, one tab per key); `/admin` saves write that sheet; static files in `src/data/menu` are fallback and supply section extras (bases, notes) by title — lets the owner edit in Sheets without the app.
- Admin uses one shared password (`ADMIN_PASSWORD` secret) checked in every server function; dish photos go to a private bucket served via `/api/public/img/$name` because public buckets are blocked.
