# Silent Horde

A static React and Vite landing page for Silent Horde LLC. No server, database, environment variables, or secrets are required.

## Edit the site

- **Directory links, contact links, and brand assets:** `src/site.config.ts`. Each series has a `website` and a `related` list. Use full HTTPS URLs for websites.
- **Company and legal copy:** `src/components/Impressum.tsx`.
- **Images:** `public/branding/`. Paths in the config are relative to the public site root.
- **Search metadata and canonical URL:** `index.html`.

## GitHub and Cloudflare Pages

Publish the repository to GitHub, then create a **Pages** project in Cloudflare and connect that repository using Git integration.

| Setting | Value |
| --- | --- |
| Production branch | `main` (or your chosen release branch) |
| Framework preset | Vite, or None with manual settings |
| Root directory | Repository root |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Build environment | Node.js 22 (22.12 or newer); set `NODE_VERSION` to `22` if needed |

After the Pages preview is working, add `silenthorde.com` in the Pages project's **Custom domains** tab and follow Cloudflare's DNS instructions. For the apex domain, the domain's zone must use Cloudflare nameservers in the same account as the Pages project. No DNS or deployment changes are made by this repository.
