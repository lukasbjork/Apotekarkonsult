/**
 * JSON-LD-byggare för strukturerad data (schema.org).
 * Används via SeoHead-komponentens `schema`-prop.
 */
import { SITE } from './site';

export interface FaqItem {
  q: string;
  a: string;
}

export interface Crumb {
  name: string;
  /** Absolut eller rot-relativ URL med avslutande snedstreck */
  url: string;
}

function absoluteUrl(url: string): string {
  return url.startsWith('http') ? url : new URL(url, SITE.url).href;
}

/** ProfessionalService (LocalBusiness) — används på startsidan */
export function professionalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE.url}/#organisation`,
    name: SITE.name,
    description:
      'Legitimerad apotekare som erbjuder bemanning av apotekare och farmaceuter, läkemedelsansvarig (LMA) på konsultbasis, läkemedelsgenomgångar, kvalitetsgranskning av läkemedelshantering och utbildning till apotek, kommuner och vårdgivare.',
    url: `${SITE.url}/`,
    telephone: SITE.phoneHref,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.city,
      addressCountry: 'SE',
    },
    areaServed: SITE.areaServed,
    priceRange: 'Offert lämnas per uppdrag',
    knowsAbout: [
      'Apotekarkonsult',
      'Bemanning apotekare',
      'Farmaceut bemanning',
      'Läkemedelsansvarig apotekare',
      'LMA konsult',
      'Läkemedelsgenomgång',
      'Kvalitetsgranskning läkemedelshantering',
      'Utbildning läkemedelshantering',
    ],
  };
}

/** BreadcrumbList — används på alla undersidor */
export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.url),
    })),
  };
}

/** FAQPage — används där FAQ förekommer */
export function faqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
