# AGENTS.md: Hangar's website

Rules for any AI tool or person changing the website. Hangar's own rules (public text, generic examples,
no personal details) are in [hangar-ops/hangar's AGENTS.md](https://github.com/hangar-ops/hangar/blob/main/AGENTS.md) and apply here too.

## Branches and deploys

- `main` is production: https://hangar-ops.github.io/ (base `/`).
- `dev` is the staging preview: https://hangar-ops.github.io/dev/ (base `/dev/`).
  It may not exist; then only production ships.
- Site changes land on `dev` first, are reviewed on the preview, and are promoted by a pull request from
  `dev` to `main`. Do not open feature branch to `main` pull requests for the site: that makes the two
  branches diverge. If they diverge, fast-forward `dev` to `main` once, then resume.
- `.github/workflows/deploy.yml` builds both and publishes them together. It runs only from `main`'s copy of
  the workflow (a push to `main`, every six hours, or by hand), never from `dev`:
  a `dev` push cannot change what deploys. After pushing `dev`, run
  `gh workflow run deploy.yml --ref main` (or wait up to six hours). The six-hourly run keeps `/changelog`
  following the GitHub releases (a `release` trigger would run on a tag ref, which the `github-pages`
  environment refuses).
- The `dev` code is built in its own job with no permissions and no token. Production files come only
  from `main`'s build, and the preview is copied only into `dev/`, with symlinks rejected. The preview's
  changelog uses the anonymous GitHub API and may show the "could not be loaded" line when it is rate-limited.
  The production build (token set) fails instead, so a GitHub outage never replaces the live changelog with an empty one.

## Base-aware paths (always)

The same build is served under two prefixes. Never write a root path such as `/favicon.svg` or `/changelog`.
Use `import.meta.env.BASE_URL` (`const base = import.meta.env.BASE_URL`, then `${base}changelog`) for every
link, image, font, manifest and endpoint. `robots.txt`, `site.webmanifest` and `llms.txt` are endpoints in
`src/pages/` for this reason. Fonts are declared in `Base.astro`, not in CSS, so their URLs follow the base.

Check before pushing, under both bases:

```sh
npm run build && npm run check:links
BASE_PATH=/dev/ npm run build && BASE_PATH=/dev/ npm run check:links
npm test
```

## Content rules

- Say only what the code does. The sources are Hangar's `README.md` and `docs/`; quote their wording, do not extend it.
- Generic examples only: no real people, and none of the owner's own work or projects.
- Do not copy the docs: `/docs` links to the docs site at `/hangar/`, built from Hangar's `docs/`.
- A screenshot comes from Hangar's `docs/assets/screens` (light and dark). Wording shown in a "quote" is from the docs or
  marked as in the style of the app.

## Workflow rules

The workflows follow Hangar's rules (its `.agents/rules/releasing.md`): every `uses:` pinned to a full commit
SHA with the version as a trailing comment, first-party `actions/*` only, `contents: read` by default with
`pages: write` and `id-token: write` only on the deploy job, which has no `run:` step, checkout or local action.
Run `sh scripts/workflow-check.sh` and `sh scripts/workflow-check-test.sh` after editing it.
