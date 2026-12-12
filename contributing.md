# Contributing

This repository holds the source of [mootant.org](https://mootant.org): the
pages, the demo report and the agent skill endpoint. Mootant itself, its
changelog, its contributing guide and its agent skill live in
[mootantjs/mootant](https://github.com/mootantjs/mootant).

The Changelog and Contributing pages show copies of `changelog.md` and
`contributing.md` from the tag of the pinned Mootant release. Edit them in
mootantjs/mootant: the site shows the change after the next release.

## Prerequisites

- Node.js 26, matching the version used in CI (the minimum is 22.23.4)
- pnpm 12
- Git

## Development

```bash
pnpm install
pnpm start          # Netlify dev: the site with its edge function
pnpm start:astro    # Astro only, on port 3000
pnpm build          # Static site in dist/
```

`pnpm start` also answers `Accept: text/markdown` through the edge function in
`netlify/edge-functions`, as production does. `pnpm start:astro` is enough for
changes to pages.

The dev server does not watch `node_modules`. Restart it after updating Mootant.

## Project Structure

```
website/
├── components/       # Astro components and captured CLI output (*.ansi)
├── content/          # Pages: guide, reports, advanced, mutators, community
│   └── community/    # changelog.md and contributing.md copied from Mootant
├── data/             # Numbers and texts shared by pages
├── demo/             # Sample shop of the demo report and the screenshots
├── icons/            # Icons and logos
├── inline-scripts/   # Scripts inlined into pages, hashed for the CSP
├── layouts/          # Page layouts
├── netlify/          # Edge function for Markdown negotiation
├── pages/            # Routes, Markdown endpoints and /.well-known
├── plugins/          # Remark, rehype and Astro plugins
├── public/           # Static files, fonts and report screenshots
├── scripts/          # Report screenshots and the sync of Mootant files
├── styles/           # Design tokens and base styles
└── utils/            # Helpers of pages and endpoints
```

## What Comes from Mootant

The site documents the pinned release of Mootant, never unreleased code.

| What                                       | Source                                    |
| ------------------------------------------ | ----------------------------------------- |
| Version badge and requirements             | `package.json` of the pinned `mootant`    |
| Agent skill in `/.well-known/agent-skills` | `skills/mootant` of the pinned `mootant`  |
| Demo report and report screenshots         | the pinned CLI run on `demo/`             |
| `components/*.ansi`, `PRESET_STATS`        | output of the pinned CLI                  |
| `content/community/*.md`                   | the release tag, by `pnpm sync:mootant`   |
| Five helpers in `utils/`                   | copies, see [Shared Files](#shared-files) |

## Real CLI Output

Examples of Mootant output come from the pinned version, not from mockups. Run
the CLI in `demo/` as `node ../node_modules/mootant/bin/mootant.js` with
`FORCE_COLOR=1`. The captures in `components/*.ansi` are 62 columns wide, have
no `\r` and end with one newline. Output that only a terminal gets, such as the
list of files below 100%, needs a pseudo-terminal 62 columns wide.

## Updating Mootant

After a Mootant release, pin the new version and download its changelog and
contributing guide from the release tag:

```bash
pnpm add -E mootant@<version>
pnpm sync:mootant
```

`content/community/changelog.md` and `content/community/contributing.md` are
downloaded copies. Edit them in
[mootantjs/mootant](https://github.com/mootantjs/mootant): the next sync
overwrites local changes, and the build fails while the changelog does not start
with the installed version.

Then, in the same commit:

1. Check that the site and Mootant share one `oxc-parser`:
   `pnpm why oxc-parser`. If Mootant moved its range, run
   `pnpm add oxc-parser@<its range>`.
2. Run `pnpm dedupe`, or the Packages check may fail.
3. On a Mac, update the report screenshots with `pnpm screenshots`.
4. Count the mutants of the demo with both presets and compare them with
   `PRESET_STATS` in `data/guide.ts`:

   ```bash
   cd demo
   node ../node_modules/mootant/bin/mootant.js list src
   node ../node_modules/mootant/bin/mootant.js list src --preset strict
   cd ..
   ```

5. Check that every mutator has a page. The command prints nothing when each
   does; add `content/mutators/<id>.md` for a new one:

   ```bash
   diff <(grep -o -E '^[|] [`][a-z-]+[`]' node_modules/mootant/skills/mootant/references/mutators.md | tr -d '|` ' | sort) \
     <(ls content/mutators | sed 's/[.]md$//' | sort)
   ```

6. Compare the shared files (see below).
7. If the CLI output changed, capture `components/*.ansi` again and update
   `SKILL_REPORT` in `data/agent-skill.ts`.
8. Commit as `chore: update mootant to v<version>`.

## Unreleased Features

Pages about a feature that is not released yet wait on a branch and are merged
together with the update to its release. To preview them with a local build of
Mootant cloned next to this repository:

```bash
cd ../mootant && pnpm run build && cd -
pnpm link --hard ../mootant
pnpm start:astro
pnpm unlink
git status --short  # must print nothing
```

Use `--hard`: with a plain link, Mootant sees the Vitest of its own repository
and stops the demo. Never commit the linked state, CI cannot install it.

## Shared Files

The HTML report of Mootant uses the design of the site, and the site uses a few
helpers of Mootant. Each repository keeps its own copies, so check them when
they change. The commands run from this repository with mootantjs/mootant cloned
next to it, and print nothing when the copies match.

Design tokens, fonts, icons and the wordmark come from this repository. After
changing one of them, copy it into `cli/html/` of mootantjs/mootant:

```bash
for f in scrollbar colors spaces fonts sizes base; do cmp styles/$f.css ../mootant/cli/html/styles/$f.css; done
for f in jetbrains-mono sora-regular sora-bold; do cmp public/fonts/$f.woff2 ../mootant/cli/html/fonts/$f.woff2; done
for f in ../mootant/cli/html/icons/*.svg; do cmp "$f" "icons/${f##*/}"; done
sed -n '9,30p' components/Wordmark.astro | sed '3d;6d' | cmp - ../mootant/cli/html/wordmark.svg
```

`narrow-change`, `is-joined`, `escape-html`, `is-kebab-case-name` and
`get-changed-range` in `utils/` come from mootantjs/mootant. On each update,
compare them with the release tag:

```bash
for f in narrow-change is-joined; do git -C ../mootant show v<version>:cli/diff/$f.ts | cmp - utils/$f.ts; done
git -C ../mootant show v<version>:cli/html/client/escape-html.ts | cmp - utils/escape-html.ts
git -C ../mootant show v<version>:core/plugins/is-kebab-case-name.ts | cmp - utils/is-kebab-case-name.ts
git -C ../mootant diff v<previous> v<version> -- cli/html/client/get-changed-range.ts
```

`utils/get-changed-range.ts` differs from its source in the import of
`narrow-change` and the export of `ChangedRange`. Carry over the other changes
that the last command shows.

## Checks

```bash
pnpm test           # Runs all test:* scripts
pnpm test:astro     # Astro check
pnpm test:css       # Stylelint
pnpm test:format    # Prettier
pnpm test:js        # ESLint
pnpm test:packages  # Dependency dedupe check
pnpm test:spelling  # cspell
pnpm test:types     # TypeScript
pnpm test:usage     # Unused files, exports and dependencies (knip)
```

The Test workflow runs these checks and the build for each pull request and each
push to `main`. After a push, Deploy waits for that Test run and sends its build
to Netlify as a production deploy. A failed check stops the deploy.

## Commits and Pull Requests

Follow [Conventional Commits](https://www.conventionalcommits.org/): `docs:` for
page text, `feat:` for new pages and site features, `fix:` for broken pages and
`chore:` for dependencies and tooling. Start the title of a pull request with a
lowercase letter, as in `docs: explain the strict preset`. To check commit
messages locally, enable the hook with `pnpm exec simple-git-hooks`.

## Links from Mootant

The README, the agent skill and the HTML report of Mootant link to these pages:
`/agent-skill`, `/guide/cli#shared-options`, `/guide/compatibility`,
`/mutators`, `/mutators/<id>`, `/reports/html`, `/reports/html/demo`, and the
images `/report-overview-light.webp` and `/report-overview-dark.webp`. The site
has no redirects, so change the links in mootantjs/mootant before moving one of
these.

## License

By contributing, you agree that your contributions are licensed under the
[MIT License](license.md).
