# micael-pires-web-application: agent guide

The guide for any agent (or person) working in this repository. The organization's rules are in
`sharadox-tool/AGENTS.md`; this file adds what is particular here.

## What it is for

micaelpires.com, Micael Pires's own site: the Micael Pires brand, built and hosted by Sharadox. A thin Next.js site:
its content is configuration in `src/content`, everything else comes from the libraries (see README).

## Rules particular to this site

- The 3D mark is `@sharadox/animation-web-library`'s `FloatingMarkScene`, fed the brand's generated icon of the
  corner style in use; its size is half the screen's smaller side. Never draw or edit the logo here: change
  `micael-pires-brand-web-library`'s inputs and regenerate.
- The bar and footer are sharadox-web-library's, configured (`src/component/frame`); anything they can't express is
  a new option there, never a copy here.
- The future applications (`account.micaelpires.com`, `application.micaelpires.com`) use Sharadox accounts and the
  lockups "[icon] Micael Pires / Account" and "/ Application" already generated in the brand library. When they
  come, the shared parts of this site move into a `micael-pires-web-library`.
- Every page is indexable.

## Layout

- `src/`: the application (see README's Structure)
- `public/source/`: brand files copied on install by `brand-asset-copy` (`brand-asset.json`), git-ignored
- `source/license/`: the license texts; `LICENSE.md` the hub
- `.github/`: workflows from `git-hub-action-library` (`workflow-sync`), never edited by hand

## Commands

`pnpm install` (through the tool), `pnpm verify`, `pnpm test:unit`, `pnpm test:end-to-end`, `pnpm build`.

## Specialist

An agent opened here is this site's specialist: it works on `<feature>.development` worktrees, ships with the tool
(`ship`, `check`, `merge`) and reports to the orchestrator.
