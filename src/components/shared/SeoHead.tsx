import React, { useEffect, createElement } from 'react';
import { brand } from '../../brand';
type SeoHeadProps = {
  title?: string;
  description?: string;
  canonical?: string;
  keywords?: readonly string[];
  jsonLd?: unknown[];
  jsonLdId?: string;
  // If persistent, the meta tags are NOT cleaned up on unmount.
  // Used for the global Organization/WebSite schema mounted at App level.
  persistent?: boolean;
};
/**
 * Client-side analog of the Next.js Metadata API.
 * Sets document.title, upserts <meta> + <link rel="canonical"> + og/twitter tags,
 * and injects one or more <script type="application/ld+json"> blocks into <head>.
 *
 * When porting to Next.js 14, replace each <SeoHead /> with a Metadata export
 * and embed JSON-LD via static <script> tags on the page.
 */
export function SeoHead({
  title,
  description,
  canonical,
  keywords,
  jsonLd,
  jsonLdId,
  persistent
}: SeoHeadProps) {
  useEffect(() => {
    const head = document.head;
    const previousTitle = document.title;
    const created: Element[] = [];
    if (title) document.title = title;
    const upsertMeta = (selector: string, attrs: Record<string, string>) => {
      let el = head.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        Object.entries(attrs).forEach(([k, v]) => {
          if (k !== 'content') el!.setAttribute(k, v);
        });
        head.appendChild(el);
        created.push(el);
      }
      el.setAttribute('content', attrs.content);
      return el;
    };
    if (description) {
      upsertMeta('meta[name="description"]', {
        name: 'description',
        content: description
      });
    }
    if (keywords && keywords.length > 0) {
      upsertMeta('meta[name="keywords"]', {
        name: 'keywords',
        content: keywords.join(', ')
      });
    }
    let canonicalEl: HTMLLinkElement | null = null;
    if (canonical) {
      canonicalEl = head.querySelector(
        'link[rel="canonical"]'
      ) as HTMLLinkElement | null;
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        head.appendChild(canonicalEl);
        created.push(canonicalEl);
      }
      canonicalEl.setAttribute('href', canonical);
    }
    // Open Graph
    if (title) {
      upsertMeta('meta[property="og:title"]', {
        property: 'og:title',
        content: title
      });
    }
    if (description) {
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: description
      });
    }
    upsertMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: 'website'
    });
    upsertMeta('meta[property="og:locale"]', {
      property: 'og:locale',
      content: brand.site.locale
    });
    upsertMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: brand.seo.siteName
    });
    const ogImageUrl = /^https?:\/\//i.test(brand.seo.defaultOgImage) ?
    brand.seo.defaultOgImage :
    `${brand.seo.baseUrl}${brand.seo.defaultOgImage}`;
    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: ogImageUrl
    });
    if (canonical) {
      upsertMeta('meta[property="og:url"]', {
        property: 'og:url',
        content: canonical
      });
    }
    // Twitter
    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: brand.seo.twitterCard
    });
    if (title) {
      upsertMeta('meta[name="twitter:title"]', {
        name: 'twitter:title',
        content: title
      });
    }
    if (description) {
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: description
      });
    }
    upsertMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: ogImageUrl
    });
    // Lang on <html>
    if (document.documentElement.lang !== 'es-ES') {
      document.documentElement.lang = 'es-ES';
    }
    // JSON-LD
    const scripts: HTMLScriptElement[] = [];
    if (jsonLd && jsonLd.length > 0) {
      jsonLd.forEach((data, idx) => {
        const id = jsonLdId ? `${jsonLdId}-${idx}` : `jsonld-${idx}`;
        let existing = document.getElementById(id) as HTMLScriptElement | null;
        if (existing) existing.remove();
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = id;
        script.text = JSON.stringify(data);
        head.appendChild(script);
        scripts.push(script);
      });
    }
    return () => {
      if (persistent) return;
      document.title = previousTitle;
      created.forEach((el) => el.parentNode?.removeChild(el));
      scripts.forEach((el) => el.parentNode?.removeChild(el));
    };
  }, [title, description, canonical, keywords, jsonLd, jsonLdId, persistent]);
  return null;
}