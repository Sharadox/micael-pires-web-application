# micael-pires-web-application

Micael Pires's website, https://micaelpires.com: a black page with the Micael Pires mark floating in 3D in the middle,
in Sharadox's bar and footer, with every style group (color: White, System, Black; corners: Square, Rounded, Circle),
both languages (English, Portuguese), and everything a Sharadox site carries unseen.

## Built on the shared libraries

The site is thin: route files configure the libraries, nothing is copied.

| Part                                                  | From                                                                                                             |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| The 3D mark                                           | `@sharadox/animation-web-library` `floating-mark-scene`, fed the brand's icon SVG (`src/content/mark`)           |
| Logo, icons, share-card logotype, app icons           | `@sharadox/micael-pires-brand-web-library` (generated files only; `brand-asset-copy` serves them at `/source/…`) |
| Bar, footer, phone menu, style switches, privacy, 404 | `@sharadox/sharadox-web-library` (`PageFrame` with `navigation` and `footer` options, `CORNER_STYLES`)           |
| Global stylesheet                                     | `@sharadox/sharadox-web-library` `style/base` mixin                                                              |
| Metadata, sitemap, robots, manifest, share cards      | `@sharadox/metadata-web-library`                                                                                 |
| Languages and copy                                    | `@sharadox/internationalization-web-library` through sharadox-web-library's `LOCALES`                            |

## Configuration

- `src/content/site`: name, address, contact, description, `indexable` (true: every page is indexed).
- `src/content/account`: `ACCOUNT.signIn`, the one switch for the bar's Sign In button (off until Sharadox accounts
  at `account.sharadox.com` accept micaelpires.com as a return address).
- `src/content/privacy`: the privacy policy's facts (what the browser keeps: the language, the styles, the cookie
  answer).
- `brand-asset.json`: which generated brand files are copied into `public/source/`.

## Structure

```
src/
  app/                       routes (page, layout, opengraph-image, sitemap, robots, manifest, llms.txt, security.txt)
  component/<name>/          floating-logo, frame, home, logo, not-found-page, sign-in, structured-data
  content/<section>/         site, page, mark, account, privacy, llms-text, static-file
  utility/<name>/            share-card, page-share-card
  style/global/              the base mixin
```

## Commands

| Command                                        | What it does                                                   |
| ---------------------------------------------- | -------------------------------------------------------------- |
| `pnpm development`                             | Local development server                                       |
| `pnpm verify`                                  | Everything continuous integration runs, through Turborepo      |
| `pnpm test:unit`                               | Unit tests, 100% coverage of `src/` outside `app/`             |
| `pnpm test:end-to-end`                         | Browser tests (search engines, share cards, styles, bar, 404…) |
| `pnpm exec playwright test --update-snapshots` | Accept intended visual changes                                 |

## Branches and addresses

| Branch                  | Address                                       |
| ----------------------- | --------------------------------------------- |
| `index`                 | https://micaelpires.com (www → apex, 307)     |
| `development`           | https://development.micaelpires.com           |
| `<feature>.development` | https://<feature>.development.micaelpires.com |

## License

Sharadox Verifiable Source License: see [LICENSE.md](LICENSE.md).
