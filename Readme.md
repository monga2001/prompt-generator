## PromptForge — Prompt Generator Website

Fast, SEO-first, static prompt generator with:
- A “prompt recipe” builder (role → goal → context → constraints → output format)
- Multiple category landing pages
- Curated sample prompts (load/copy)
- One-click copy, share link (URL params), and local “saved prompts”

### Run locally

Any static server works. Examples:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

### Files

- **Home**: `index.html`
- **Logic**: `app.js`
- **Styles**: `styles.css`
- **Category pages**: `categories/*.html`
- **SEO**: `robots.txt`, `sitemap.xml`, JSON-LD in pages
- **Sharing**: `assets/og-card.svg`, `favicon.svg`, `site.webmanifest`

### SEO checklist (do this before production)

- **Update `sitemap.xml`**: replace `https://your-domain.example` with your real domain (sitemaps require absolute URLs).
- **Update `robots.txt` sitemap line** if deploying under a subpath.
- **Set your canonical domain** (optional): add canonical tags if you have a stable final URL.

