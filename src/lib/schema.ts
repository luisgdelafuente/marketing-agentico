import { brand } from '../brand';

const BASE = brand.seo.baseUrl;

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand.site.title,
    url: BASE,
    logo: `${BASE}${brand.site.ogImage}`,
    parentOrganization: {
      '@type': 'Organization',
      name: brand.site.operator.name
    }
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: brand.seo.siteName,
    url: BASE,
    inLanguage: 'es-ES'
  };
}

export function buildFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: brand.home.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };
}

export function buildArticleSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: brand.definition.h1,
    description: brand.definition.canonicalDefinition,
    inLanguage: 'es-ES',
    datePublished: '2026-05-19',
    dateModified: '2026-05-19',
    mainEntityOfPage: `${BASE}/que-es-marketing-agentico`,
    author: {
      '@type': 'Organization',
      name: brand.site.title
    },
    publisher: {
      '@type': 'Organization',
      name: brand.site.operator.name
    }
  };
}

export function buildDefinedTermSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: 'Marketing agéntico',
    description: brand.definition.canonicalDefinition,
    inDefinedTermSet: brand.site.title,
    url: `${BASE}/que-es-marketing-agentico`
  };
}

export function buildApplicationsItemList() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: brand.applications.items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: item.title,
        description: item.summary,
        serviceType: 'Marketing agéntico'
      }
    }))
  };
}

export function buildBreadcrumbSchema(
items: Array<{name: string;url: string;}>)
{
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${BASE}${item.url}`
    }))
  };
}