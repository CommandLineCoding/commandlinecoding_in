# commandlinecoding.in

The website for [Command Line Coding](https://github.com/CommandLineCoding). It has two pages, the
landing page and the contributors page, built with [Astro](https://astro.build) as plain static HTML.
The design is in Figma, and the page layouts follow its 1440, 834 and 390 px frames.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # writes the site to dist/
npm run preview   # serves dist/
```

Node 22.23.4 or newer is required (`.nvmrc` pins Node 22).

## Where things are

| Path | What it holds |
| --- | --- |
| `src/pages` | `index.astro`, `contributors.astro` and `404.astro` |
| `src/components` | Page sections and shared pieces such as the nav and footer |
| `src/data` | All text and numbers: projects, roadmap, issues, contributors, site links |
| `src/styles` | `tokens.css` holds the colour variables (dark by default, light through `prefers-color-scheme`) |
| `src/scripts` | Small scripts for the mobile menu, the issue filters and the contributor sort |
| `public` | Icons, `og.png`, `robots.txt`, `_headers` and `_redirects` |

The pages work without JavaScript. The filters and sort controls stay hidden until the script runs,
and every item is already in the HTML.

## Updating content

Everything on the pages comes from `src/data`. The GitHub figures (repository count, merged pull
requests, open issues, good first issues, contributor counts) were read on 21 Dec 2026 and are typed
in by hand. Update them there when they change.

The contact email and the YouTube, Instagram and LinkedIn links are set in `src/data/site.ts`. The
Discord link, `discordUrl`, is empty on purpose. Any link left empty is hidden from the pages. The support and sponsor sections stay hidden until `showSupport` in
the same file is set to `true`.

Contributor avatars are saved in `public/avatars` as 112 px WebP files named after the lowercase
GitHub login. Add one when you add a contributor.

## Mail addresses

The addresses are set in `src/data/site.ts`. Each one needs a forwarding rule in Cloudflare Email
Routing.

| Address | Use |
| --- | --- |
| `info@commandlinecoding.in` | General questions, press and partnerships. Shown on the site. |
| `security@commandlinecoding.in` | Vulnerability reports. Published in `/.well-known/security.txt`. |
| `conduct@commandlinecoding.in` | Private code of conduct reports. |

The `security.txt` file is built from the same config, and its expiry date moves forward on every
build.

## Deploying

`.github/workflows/deploy.yml` type-checks and builds every push and pull request. Pushes to `main`
also run `wrangler deploy`, which publishes `dist/` to Cloudflare. The deploy step only runs in
`CommandLineCoding/commandlinecoding_in`, so pushes to a fork build but never deploy. The org repository
needs two secrets:

```sh
gh secret set CLOUDFLARE_API_TOKEN -R CommandLineCoding/commandlinecoding_in
gh secret set CLOUDFLARE_ACCOUNT_ID -R CommandLineCoding/commandlinecoding_in
```

If the Cloudflare project is also connected to this repository in the dashboard, turn that
connection off so each push deploys once.

To test the headers and redirects locally, run `npm run cf:dev`. `astro preview` ignores
`public/_headers` and `public/_redirects`.
