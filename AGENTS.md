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
- All visible copy lives in `src/content/sr.ts` (company info + texts); add other languages as sibling files rather than hardcoding text in components.

- Netlify deploys: vite.config.ts disables Nitro and adds @netlify/vite-plugin-tanstack-start only when NETLIFY=true; why: keeps Lovable hosting (Nitro/Cloudflare) unchanged while Netlify uses its official adapter.
- Site images live in public/images and are referenced as /images/<file>; why: Lovable CDN asset URLs (/__l5e/) do not resolve on Netlify.
- Route "/" is prerendered to static HTML at build time (vite.config.ts prerender); why: dist/client must work on plain shared hosting with no Node.js server, so never add server functions or API routes.

- Homepage SEO URLs use the confirmed public domain in company.url; keep FAQ JSON-LD aligned with visible FAQ content and use static crawler files, so shared hosting requires no server endpoints.
- Preserve original JPEG uploads in public/images; serve high-quality WebP copies with intrinsic dimensions and a separate 1200×630 share crop to improve delivery without changing the photographs.
