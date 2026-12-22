# Color app

A simple application that allows for setting the color of your screen.

[Visit the app](https://color.hellberg.io)

## Development

A Vite + React app. Requires Node 26 and pnpm.

```sh
pnpm install
pnpm dev      # start the dev server on http://localhost:4300
pnpm lint     # oxlint
pnpm build    # typecheck and build to dist/
pnpm preview  # serve the built app on http://localhost:4300
pnpm exec wrangler dev  # after a build: serve it as in production, on http://localhost:4301
```

## Hosting

Cloudflare Workers, deployed by GitHub Actions: a preview per pull request, and production on every push to `main`.
