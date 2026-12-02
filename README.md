# ewjllc.com

Company website for EWJ LLC. Vite + React + TypeScript + Tailwind, deployed with GitHub Pages from `docs/` on `main`.

## Develop

```
npm install
npm run dev
```

## Publish

`npm run build` writes the static site to `docs/` (including `CNAME`, `.nojekyll`, `404.html`, and real `privacy/` and `support/` pages). Commit the `docs/` output in the PR; Pages serves it from `main` / `/docs`.

Company details (legal name, support email, product link) live in `src/site.ts`.
