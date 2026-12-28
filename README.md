# Hangar website

The marketing and docs site for [Hangar](https://github.com/hangar-ops/hangar), at
https://hangar-ops.github.io/ (staging preview: `/dev/`).

Astro 7, fully static, with `@astrojs/sitemap`. Geist and Geist Mono are self-hosted (`public/fonts`, with their licence).

## Develop

```sh
npm install
npm run dev        # http://localhost:4321/
npm run build      # -> dist/  (base /)
npm run preview    # serve the production build
npm test           # unit tests for the changelog parser
npm run check:links   # after a build: every href, src and url() must exist under the base
```

`BASE_PATH=/dev/ npm run build` builds the staging variant. The changelog is read from
Hangar's GitHub releases at build time (`GITHUB_TOKEN` raises the API rate limit); if that fails
the page says so and links to the releases instead of failing the build.

## Pages

- `/` the landing page, composed from `src/components/*`
- `/changelog` built from the releases
- the header's Docs link goes to the docs site, https://hangar-ops.github.io/hangar/, built from the Hangar repository's `docs/` (`docs/site/` there); this site does not copy them

## Deploy

`.github/workflows/deploy.yml` builds `main` into the root and, when a `dev` branch exists, `dev` into
`/dev/`. It always runs from `main`'s copy of the workflow: on pushes to `main`, every six hours (which also
refreshes the changelog), and by hand. After pushing `dev`, run `gh workflow run deploy.yml --ref main` or
wait up to six hours. `.github/workflows/ci.yml` tests and builds every push and pull request under both bases.
One-time setup: repository **Settings > Pages > Source: GitHub Actions**.
See [AGENTS.md](AGENTS.md) for the working rules.

## Brand

Violet `#7c3aed` (light `#a78bfa`, `#c4b5fd`), ink `#0b0c10`, panels `#14161c`, lines `#262a33`. Dark is the
default theme; the header toggle switches to light and remembers the choice. Screenshots in `public/screens`
and `public/og.png` are copies of the Hangar repository's `docs/assets`; refresh them when those change.
