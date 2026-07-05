# Apotekar Konsult

SEO-optimerad webbplats för Apotekar Konsult — legitimerad apotekare som erbjuder
konsulttjänster till apotek, kommuner och vårdgivare.

Byggd med **Astro 7** + **Tailwind CSS v4**, helt statisk output (`dist/`) som kan
hostas var som helst. Designkoncept **"Farmakopé"**: benvit bas, flaskgrön primärfärg,
bärnsten som varm accent och signaturelementet **Molekylbandet** (sammanlänkade
hexagoner) som återkommer i avdelare, ikoner och illustrationer.

## Köra lokalt

```bash
npm install       # en gång
npm run dev       # dev-server på http://localhost:4321
npm run build     # bygger till dist/
npm run preview   # förhandsgranska dist/ lokalt
npm run og        # generera om og-bilden (public/og/og-default.png)
```

Kräver Node.js ≥ 22.12.

## Var man ändrar saker

| Vad | Var |
| --- | --- |
| **Företagsuppgifter** (namn, telefon, e-post, ort, org.nr, formulär-endpoint m.m.) | `src/lib/site.ts` — EN central fil, används av alla sidor |
| Texter per sida | `src/pages/*.astro` och `src/pages/tjanster/*.astro` |
| Tjänsternas namn/teasers/ordning | `SERVICES` i `src/lib/site.ts` |
| Färger, typsnitt, skuggor | `@theme`-blocket i `src/styles/global.css` |
| Omdömen (platshållare!) | `src/components/Testimonials.astro` |
| "Så går det till"-stegen | `src/components/Steps.astro` |
| Logotyp/favicon | `src/components/Logo.astro` + `public/favicon.svg` |
| Og-bild (delningsbild) | `scripts/generate-og.mjs` → kör `npm run og` |
| Domän (canonical + sitemap) | `site` i `astro.config.mjs` + `SITE.url` i `src/lib/site.ts` + `public/robots.txt` |

### Färgpalett (design-tokens i `global.css`)

| Token | Hex | Användning |
| --- | --- | --- |
| `benvit` | `#faf7f1` | Bakgrund |
| `flaska` | `#1b4d3e` | Primär (knappar, rubrikdetaljer) |
| `flaska-mork` | `#0f3428` | Hover, mörka ytor, rubriker |
| `salva` | `#eaf1ea` | Ljusa sektioner och kort |
| `blad` | `#b9cfc0` | Kanter, dekor |
| `barnsten` | `#b07d2e` | Varm accent (endast dekor) |
| `barnsten-mork` | `#7a5417` | Textsäker variant av accenten |
| `ink` / `skiffer` | `#243740` / `#4d616b` | Brödtext / sekundär text |

Typsnitt: **Newsreader** (rubriker) + **Schibsted Grotesk** (brödtext), självhostade
via fontsource — inga externa font-CDN:er.

## Aktivera kontaktformuläret

1. Skapa ett gratis formulär på [formspree.io](https://formspree.io).
2. Klistra in endpointen i `formEndpoint` i `src/lib/site.ts`.
3. Bygg om och deploya. (Tills detta är gjort visas en diskret notis på kontaktsidan.)

## Deploy

**Vercel (nuvarande upplägg):** repot är kopplat till Vercel — varje push till `main`
bygger och deployar automatiskt. Byggkommando `npm run build`, output `dist/`.

**Netlify:** New site from Git → build `npm run build`, publish directory `dist`.

**Vanligt webbhotell:** kör `npm run build` lokalt och ladda upp innehållet i `dist/`
till webbroten (t.ex. via FTP).

## Lanseringschecklista

1. [ ] Byt ut alla `[ÄNDRA: ...]`-platshållare (lista nedan).
2. [ ] Koppla riktig domän i Vercel och uppdatera `site` i `astro.config.mjs`,
       `SITE.url` i `src/lib/site.ts` samt Sitemap-raden i `public/robots.txt`.
3. [ ] Aktivera formuläret (Formspree-endpoint, se ovan).
4. [ ] Verifiera domänen i [Google Search Console](https://search.google.com/search-console).
5. [ ] Skicka in `https://www.apotekarkonsult.se/sitemap-index.xml` i Search Console.
6. [ ] Skapa en [Google Företagsprofil](https://business.google.com) (viktigt för lokal synlighet).
7. [ ] Låt en jurist granska integritetspolicyn.
8. [ ] Testa formuläret skarpt och ring test på telefonlänkarna från mobil.

## Alla [ÄNDRA]-platshållare

Nästan allt ligger i **`src/lib/site.ts`** — börja där:

| Platshållare | Fil |
| --- | --- |
| Riktig domän (`SITE.url`) | `src/lib/site.ts`, `astro.config.mjs`, `public/robots.txt` |
| Telefon (visning + `tel:`-format) | `src/lib/site.ts` |
| E-post | `src/lib/site.ts` |
| Ort + upptagningsområde | `src/lib/site.ts` |
| Org.nr | `src/lib/site.ts` |
| Grundarens namn | `src/lib/site.ts` |
| X års erfarenhet | `src/lib/site.ts` |
| Antal genomförda uppdrag | `src/lib/site.ts` |
| Formulär-endpoint (Formspree) | `src/lib/site.ts` |
| Grundarens berättelse/bakgrund (apotek/vård/industri) | `src/pages/om-oss.astro` |
| Specialkompetens/vidareutbildningar/medlemskap | `src/pages/om-oss.astro` |
| Namn- och titelrad i profilkortet | `src/pages/om-oss.astro` |
| Riktiga referenser (3 omdömen med namn + roll) | `src/components/Testimonials.astro` |
| Datum "Senast uppdaterad" vid policyändring | `src/pages/integritetspolicy.astro` |
| Formulärleverantör i policytexten | `src/pages/integritetspolicy.astro` |

Sök i projektet efter `ÄNDRA` för att hitta samtliga förekomster.

## Antaganden som gjorts

- Domänen `https://www.apotekarkonsult.se` är en platshållare — canonical-länkar och
  sitemap pekar dit tills riktig domän kopplas (samma mönster som systersajterna).
- Ort satt till Stockholm och areaServed till hela Sverige som rimliga standardvärden.
- Tjänsterna följer briefens fyra: bemanning, LMA, läkemedelsgenomgångar +
  kvalitetsgranskning (en gemensam sida — de riktar sig till samma målgrupp/sökintention)
  och utbildning.
- Priser anges inte; alla sidor hänvisar till offert per uppdrag.
- Inga cookies/spårning → ingen cookiebanner behövs (noterat i integritetspolicyn).
