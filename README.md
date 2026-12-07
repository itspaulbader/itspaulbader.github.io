# Paul Bader — portfolio

Next.js static export, hosted on GitHub Pages at https://itspaulbader.github.io.

```bash
npm install
npm run dev      # http://localhost:3000
npm run deploy   # build, then publish out/ to the gh-pages branch
```

`deploy/github-actions-deploy.yml` is an optional workflow that deploys on every push to `main`.
To use it, move it to `.github/workflows/` (pushing it needs the `workflow` scope:
`gh auth refresh -h github.com -s workflow`) and set Pages → Source to "GitHub Actions".

- `styles/tokens.css`, `styles/system.css` — the design system every page uses.
- `styles/legacy/` — original homepage-object and Bershka CSS, isolated in a cascade layer.
- `public/prototypes/bershka/` — the kiosk prototype. Keep it unchanged.
