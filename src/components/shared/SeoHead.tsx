import { Helmet } from 'react-helmet-async';
import { brand } from '../../brand';

type SeoHeadProps = {
  title?: string;
  description?: string;
  canonical?: string;
  keywords?: readonly string[];
  jsonLd?: unknown[];
  jsonLdId?: string;
};

export function SeoHead({ title, description, canonical, keywords, jsonLd, jsonLdId }: SeoHeadProps) {
  const { baseUrl, defaultOgImage, siteName, twitterCard } = brand.seo;
  const image = baseUrl + defaultOgImage;
  return (
    <Helmet>
      {title && <title>{title}</title>}
      {title && !canonical && <meta name="robots" content="noindex" />}
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords.join(', ')} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {canonical && <meta property="og:url" content={canonical} />}
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={brand.site.locale} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content={twitterCard} />
      {title && <meta name="twitter:title" content={title} />}
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={image} />
      {jsonLd?.map((data, i) => (
        <script key={i} id={jsonLdId + '-' + i} type="application/ld+json">
          {JSON.stringify(data).replace(/</g, '\\u003c')}
        </script>
      ))}
    </Helmet>
  );
}
