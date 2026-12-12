# Mootant Website

<a href="https://raw.githubusercontent.com/mootantjs/mootant/main/assets/logo-light.svg#gh-light-mode-only">
  <img
    src="https://raw.githubusercontent.com/mootantjs/mootant/main/assets/logo-light.svg"
    alt="Mootant Logo"
    align="right"
    width="160"
  />
</a>

<a href="https://raw.githubusercontent.com/mootantjs/mootant/main/assets/logo-dark.svg#gh-dark-mode-only">
  <img
    src="https://raw.githubusercontent.com/mootantjs/mootant/main/assets/logo-dark.svg"
    alt="Mootant Logo"
    align="right"
    width="160"
  />
</a>

[![Mootant Version](https://img.shields.io/github/package-json/dependency-version/mootantjs/website/mootant.svg?color=b8f12a&labelColor=f4f2ec)](https://npmjs.com/package/mootant)
[![GitHub License](https://img.shields.io/badge/license-MIT-232428.svg?color=b8f12a&labelColor=f4f2ec)](https://github.com/mootantjs/website/blob/main/license.md)

Source of mootant.org.

The website and documentation of Mootant, mutation testing for JavaScript and
TypeScript. It has the guide, a page for every mutator, a live demo of the HTML
report and the agent skill. All of it follows the pinned Mootant release, so the
docs never describe unreleased features.

## Development

You need Node.js 26 (22.23.4 at least) and pnpm 12.

```bash
pnpm install
pnpm start          # Netlify dev: the site with its edge function
pnpm start:astro    # Astro only, on port 3000
pnpm build          # Static site in dist/
```

## Updating Mootant

After a Mootant release, pin the new version and download its changelog and
contributing guide from the release tag:

```bash
pnpm add -E mootant@<version>
pnpm sync:mootant
```

The build fails while the changelog does not start with the installed version.
See
[Updating Mootant](https://github.com/mootantjs/website/blob/main/contributing.md#updating-mootant)
for the rest of the checklist.

## Contributing

See
[Contributing Guide](https://github.com/mootantjs/website/blob/main/contributing.md).

## License

MIT &copy; [Azat S.](https://azat.io)
