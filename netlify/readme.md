# Netlify Edge Functions

[Markdown negotiation](edge-functions/markdown-negotiation.ts) serves a page’s
Markdown version at its usual URL when the request’s `Accept` header gives
`text/markdown` equal or higher priority than `text/html`. For example, a
request to `/guide/cli` can receive the contents of `/guide/cli.md`.

If a page has no Markdown version, the function serves the original response.
For a missing page, it serves `/404.md` with HTTP status 404.
