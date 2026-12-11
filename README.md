# hanif.siswanto.net

Personal website built with [Astro](https://astro.build) and deployed to GitHub Pages via GitHub Actions.

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to dist/
npm run preview  # preview production build
```

## Updating Content

- **Profile & Publications:** Edit `src/data/site.ts`
- **Projects:** Add or edit Markdown files in `src/content/projects/`
- **Blog:** Add Markdown files in `src/content/blog/` (set `draft: false` to publish)
- **CV PDF:** Replace `public/cv.pdf`
- **Avatar:** Replace `public/images/avatar.png`

## Custom Subdomain (`hanif.siswanto.net`)

1. In your DNS provider for `siswanto.net`, add a **CNAME** record:
   - **Host / Name:** `hanif`
   - **Target / Value:** `hantuch.github.io`
2. In GitHub repo **Settings → Pages**:
   - **Build and deployment → Source:** select **GitHub Actions**
   - **Custom domain:** `hanif.siswanto.net` (matches `public/CNAME`)
   - Enable **Enforce HTTPS** once DNS propagates.
