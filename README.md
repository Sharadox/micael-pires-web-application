# micael-pires-web-application

Micael Pires's website — https://micaelpires.com

## Stack

TypeScript · Next.js (App Router) · pnpm · Turborepo (Vercel Remote Cache, signed) · Sass (CSS Modules) · ESLint · Prettier · Vitest · Playwright · Husky + lint-staged · TypeDoc · GitHub Actions · Dependabot

## Built on the shared libraries

The app stays thin: routes configure the open-source Sharadox libraries rather than reimplementing them.

- **Languages:** `content/locale` is one `defineLocales` call (`internationalization-web-library`); `translate` reads the copy.
- **Search engines:** metadata, sitemap, robots, the installable manifest, JSON-LD and the share image come from `metadata-web-library`.
- **next.config:** `defineNextConfiguration` (`next-js-configuration-web-library`) sets the locale redirects and security headers. Pass `productionDomain` once the site has a real domain, so its vercel.app addresses redirect there, and `styleLibrary` once it has its own library.
- **Configuration:** TypeScript, ESLint, Prettier, Vitest, Playwright and Turborepo each come from their configuration library. `turbo.json` is written on install and ignored by git.
- **Tests:** end-to-end tests call the shared suites (`test-web-library`): search engines (a preview checks it stays out of the index), installability, remembered language and style, and cookie consent where the site has them. Unit tests cover `src/` outside `app/` at 100%.
- **Growing:** once the site has its own content and design, move them into `<company>-web-library`. Its platform app (`<company>-platform-web-application`) shares that library.

## Structure

All code lives in `src/` (Next.js does not allow `source/`). One thing per file: the file is `index.<extension>` and its folder names the thing.

```
src/
  app/                      routes — Next's own file names (page, layout, opengraph-image, sitemap…)
  component/<name>/        index.tsx · index.module.scss · type.ts · unit-test.tsx · <child>/
  hook/<name>/             index.ts
  utility/<name>/          index.ts · type.ts · unit-test.ts · benchmark-test.ts (only what no library covers)
  action/<name>/           server actions
  content/<section>/        copy, per locale; content/locale holds LOCALES
  style/{token,reset,global}/index.scss
  asset/                    files read at build time (fonts for share images…)
public/                     static files served as-is
```

Tests sit next to what they test (Vitest 5 benchmarks are tests that take `bench` from the context: `test("…", async ({ bench }) => { const result = await bench("…", task).run(); expect(result.latency.mean).toBeLessThan(16); })`): `(prefix-)unit-test.ts(x)`, `(prefix-)end-to-end-test.ts`, `(prefix-)benchmark-test.ts`. Visual snapshots are stored in a `snapshot/` folder beside their test. Visual tests freeze Playwright's clock, scroll through the page so every reveal fires, and mask WebGL canvases and third-party iframes.

## Commands

| Command                                        | What it does                                                                                                                      |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm development`                             | Local development server                                                                                                          |
| `pnpm verify`                                  | Everything continuous integration runs, through Turborepo (cached locally and remotely)                                           |
| `pnpm exec turbo run <task>`                   | One cached task: `build`, `lint`, `type-check`, `test:unit`, `test:benchmark`, `test:end-to-end`, `documentation`, `format:check` |
| `pnpm exec playwright test --update-snapshots` | Accept intended visual changes                                                                                                    |

Remote cache: set `TURBO_TOKEN`, `TURBO_TEAM` and `TURBO_REMOTE_CACHE_SIGNATURE_KEY` in your shell (see `.env.example`). Vercel builds and continuous integration get them from this project's own environment variables and repository secrets; nothing is shared at organization level.

## Naming

- **No abbreviations:** `event` not `e`, `properties` not `props`, `configuration` not `config`, `type-check` not `typecheck`, `TURBOREPO_TOKEN` not `TURBO_TOKEN`. Exceptions are truly standard terms (url, html, api…) and names a tool reads itself (`turbo`, Turborepo's `TURBO_*` variables, Next's `PageProps`, `params`).
- **Kebab-case** splits words and keeps acronyms whole: TypeScript → `type-script`, WebGL → `web-gl`.
- **Singular** wherever possible, especially folders (`component/`, `hook/`, `utility/`). If a plural folder is ever unavoidable: `component/s/`.
- **Imports use the package name**, never `@/`: `import { Reveal } from "@sharadox/<package>/component/reveal"` (TypeScript paths and the Vitest alias map it to `src/`). Stylesheets `@use "style/token"`.
- **Versions** start at 0.1.0.

## Branches and addresses

| Branch                  | Purpose                                        | Address                                                  |
| ----------------------- | ---------------------------------------------- | -------------------------------------------------------- |
| `index`                 | production, public                             | `<name>.vercel.app`, or the client's own domain          |
| `development`           | gathers finished work, Vercel team only        | Vercel's branch url, or `development.<domain>`           |
| `<feature>.development` | one branch per piece of work, Vercel team only | Vercel's branch url, or `<feature>.development.<domain>` |

Work on `<feature>.development`, merge it into `development` (squash), check it there and get the client's approval, then merge `development` into `index` (merge commit). The continuous integration workflow rejects branch names and merges outside this flow; the branch-domain workflow serves feature branches on the site's own domain once `set-up-repository --production-domain` has run. Sites never use a sharadox.com subdomain unless they are Sharadox's own.
