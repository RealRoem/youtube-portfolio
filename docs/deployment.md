# Deployment

Siden kjører på **Cloudflare Pages**. Det finnes ingen egen server, Docker eller Nginx lenger.

## Oppsettet

```
GitHub (RealRoem/media-portfolio)
  -> Cloudflare Pages-prosjekt: media-portfolio
       bygger med `npm run build`, publiserer `dist/`
  -> media-portfolio.pages.dev
  -> realroem.com og www.realroem.com (proxied CNAME i Cloudflare DNS)
```

- Push/merge til produksjonsbranchen (`main`) gir en ny produksjonsdeploy automatisk.
- Andre brancher og PR-er får en egen preview-URL på `*.media-portfolio.pages.dev`.
- Byggeinnstillingene ligger i Cloudflare-dashbordet: **Workers & Pages → media-portfolio → Settings → Build**.
  - Build command: `npm run build`
  - Build output directory: `dist`

## Hva bygget lager

`npm run build` gjør tre ting:

1. Typesjekker (`tsc`).
2. Bygger appen med Vite til `dist/`.
3. Kjører `scripts/prerender.mjs`, som forhåndsrendrer hele siden til `dist/index.html`,
   legger inn JSON-LD og skriver `dist/llms.txt`.

Filer i `public/` kopieres rett inn i `dist/`:

| Fil            | Formål                                                   |
| -------------- | -------------------------------------------------------- |
| `_headers`     | Sikkerhetsheadere (CSP, HSTS osv.) og caching på Pages   |
| `robots.txt`   | Slipper inn søkemotorer og AI-crawlere                   |
| `sitemap.xml`  | Sider for Google Search Console og Bing Webmaster Tools  |
| `og-image.png` | Delingsbilde for lenker (Discord, Slack, sosiale medier) |
| favicons       | Ikoner                                                   |

## CI (GitHub Actions)

`.github/workflows/ci.yml` kjører på PR-er og push til `main`:
lint, Prettier-sjekk, typesjekk + build, tester med coverage og Playwright E2E.
CI deployer ikke. Det gjør Cloudflare Pages selv.

## Verifisering etter deploy

```powershell
curl.exe -sI https://realroem.com
```

```powershell
curl.exe -s https://realroem.com/robots.txt
```

```powershell
curl.exe -s https://realroem.com/llms.txt
```

Sjekk at `content-security-policy` står i headerne, at `robots.txt` er vår egen fil
(første linje er en kommentar om at AI-assistenter er velkomne), og at `llms.txt` har riktige tall.

## Cloudflare-innstillinger som påvirker AI-søk

- **Security → Settings → Bot traffic → AI Crawler and Agent access policies**: Search, Agents og
  Training skal stå på **Allow**, og **Bot Preference Sync** skal være av. Ellers kan Cloudflare
  legge til egne `Disallow`-linjer i `robots.txt`.
- **Bot Fight Mode** kan være på, fordi verifiserte crawlere (Googlebot, Bingbot, GPTBot, ClaudeBot,
  PerplexityBot) slipper gjennom.

## Vanlige feil

- **Siden oppdateres ikke:** sjekk at bygget i Cloudflare Pages (Deployments-fanen) gikk grønt, og
  at du merget til produksjonsbranchen.
- **Fonter eller bilder mangler:** sjekk at CSP-en i `public/_headers` tillater domenet de lastes fra.
