# Zevi / Zevi’s Hub — Portfolio

Static portfolio for **Zevi** (freelance Minecraft plugin developer, server configurator, and web developer). Built with plain HTML, CSS, and vanilla JavaScript with zero build step and zero external runtime dependencies.

## Editing Content (`js/data.js`)
All editable details live in [`js/data.js`](js/data.js):
- **Brand & Availability**: `brand.name`, `brand.availability`, `brand.timezone` (IANA string, e.g. `"Europe/London"`).
- **Contact Doors**: `contact.discordUsername`, `contact.discordInviteUrl` (optional), `contact.githubUrl`, `contact.builtByBitUrl` (door hides automatically if empty).
- **Services**: Titles, deliverables, requirements, optional `price` (hidden/quoted per scope if empty), and brief templates.
- **Projects**: Add/update project entries in `projects`. Items flagged `confirm: true` are awaiting your final review.
- **Process & FAQ**: `process.paymentTerms`, `process.revisionPolicy`, `process.faq` (items with an empty `answer` stay hidden), and `process.testimonials` (section stays hidden until populated).

Search `js/data.js` for `TODO` to find every field that still needs your real details.

## Logos & Assets
All logos live in `assets/logos/` and fonts/libraries are self-hosted in `assets/fonts/` and `assets/vendor/`. Never upscale raster PNGs beyond their natural dimensions.

## Deploying to GitHub Pages
1. Push the repository to GitHub (keep the empty `.nojekyll` file at the root).
2. In **Settings → Pages**, select **Deploy from a branch** (`main` / `/ (root)`).
3. All asset and page links use relative paths (`./...`), so the site works both at a custom domain root (`/`) and under `/<repo-name>/`.
