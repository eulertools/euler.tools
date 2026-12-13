# euler.tools

Static archive site for **Euler Tools**, served by the Cloudflare Worker `euler-tools` with static assets.

Euler Tools was founded by Jorge de los Santos and operated from January 2020 to March 2023. The company is closed. The site is kept as a historical archive. The public code of Euler Tools is published as open source under the MIT license at [github.com/eulertools](https://github.com/eulertools), as is and without support.

The site is available in English (`/en/`) and Spanish (`/es/`). `/` redirects to `/en/`, and `www.euler.tools` redirects to `euler.tools`.

## Layout

- `src/index.ts`: Worker entrypoint (redirects, then delegates to the static assets).
- `public/`: static assets (`en/index.html`, `es/index.html`, `404.html`, CSS, images, icons, `robots.txt`, `sitemap.xml`).
- `wrangler.jsonc`: Worker configuration (assets binding `ASSETS`, custom domains `euler.tools` and `www.euler.tools`).

## Deploy

```sh
npx wrangler deploy
```

To preview locally:

```sh
npx wrangler dev
```

## License

MIT. See [LICENSE](LICENSE).
