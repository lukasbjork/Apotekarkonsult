/**
 * Central plats för ALL företagsspecifik information.
 * Allt som är markerat med [ÄNDRA: ...] måste bytas ut innan lansering
 * — se även listan i README.md.
 */

export const SITE = {
  name: 'Apotekar Konsult',
  /** [ÄNDRA: riktig domän] — ska matcha `site` i astro.config.mjs */
  url: 'https://www.apotekarkonsult.se',

  /** [ÄNDRA: telefon] — visningsformat */
  phone: '070-123 45 67',
  /** [ÄNDRA: telefon] — internationellt format för tel:-länkar och schema */
  phoneHref: '+46701234567',
  /** [ÄNDRA: e-post] */
  email: 'info@apotekarkonsult.se',

  /** [ÄNDRA: ort] — används i copy, schema och footer */
  city: 'Stockholm',
  /** [ÄNDRA: upptagningsområde] — används i schema (areaServed) och copy */
  areaServed: 'Hela Sverige, med bas i Stockholm',

  /** [ÄNDRA: org.nr] */
  orgNr: 'XXXXXX-XXXX',
  /** [ÄNDRA: grundarens namn] */
  founder: 'Förnamn Efternamn',
  /** [ÄNDRA: X års erfarenhet] */
  yearsExperience: 'X',
  /** [ÄNDRA: antal genomförda uppdrag] */
  completedAssignments: 'XX',

  /** [ÄNDRA: formulär-endpoint, t.ex. Formspree — skapa gratis på formspree.io] */
  formEndpoint: 'https://formspree.io/f/DITT-FORMULAR-ID',
} as const;

export interface Service {
  slug: string;
  /** Kort namn för kort, menyer och interna länkar */
  name: string;
  /** Kort beskrivning för tjänstekort */
  teaser: string;
  /** Ikon-id som matchar ServiceIcon.astro */
  icon: 'bemanning' | 'lma' | 'genomgang' | 'utbildning';
}

export const SERVICES: Service[] = [
  {
    slug: 'bemanning-apotekare',
    name: 'Bemanning & uthyrning',
    teaser:
      'Hyr en legitimerad apotekare eller farmaceut vid vakanser, semestrar och arbetstoppar — med kort startsträcka och utan rekryteringsrisk.',
    icon: 'bemanning',
  },
  {
    slug: 'lakemedelsansvarig-apotekare',
    name: 'Läkemedelsansvarig (LMA)',
    teaser:
      'Läkemedelsansvarig apotekare på konsultbasis — trygg egenkontroll, avvikelsehantering och kontakt med Läkemedelsverket utan att ni anställer.',
    icon: 'lma',
  },
  {
    slug: 'lakemedelsgenomgangar',
    name: 'Läkemedelsgenomgångar & kvalitetsgranskning',
    teaser:
      'Läkemedelsgenomgångar och extern kvalitetsgranskning av läkemedelshanteringen — färre avvikelser och tryggare vård för era patienter.',
    icon: 'genomgang',
  },
  {
    slug: 'utbildning-lakemedelshantering',
    name: 'Utbildning i läkemedelshantering',
    teaser:
      'Föreläsningar och skräddarsydda utbildningar i läkemedelshantering för vård- och apotekspersonal — kunskap som märks i vardagen.',
    icon: 'utbildning',
  },
];

export function serviceUrl(slug: string): string {
  return `/tjanster/${slug}/`;
}

/** Huvudnavigation — används av Header och Footer */
export const NAV = [
  { label: 'Tjänster', href: '/tjanster/' },
  { label: 'Om oss', href: '/om-oss/' },
  { label: 'Kontakt', href: '/kontakt/' },
] as const;
