import React, { useMemo } from 'react';
import { SeoHead } from '../components/shared/SeoHead';
import { Container } from '../components/shared/Container';
import { ApplicationsHero } from '../components/applications/ApplicationsHero';
import { ApplicationCard } from '../components/applications/ApplicationCard';
import { brand } from '../brand';
import { buildApplicationsItemList, buildBreadcrumbSchema } from '../lib/schema';
export function Applications() {
  const meta = brand.seo.perRoute['/aplicaciones'];
  const canonical = `${brand.seo.baseUrl}/aplicaciones`;
  const jsonLd = useMemo(
    () => [
    buildApplicationsItemList(),
    buildBreadcrumbSchema([
    {
      name: 'Inicio',
      url: '/'
    },
    {
      name: 'Aplicaciones',
      url: '/aplicaciones'
    }]
    )],

    []
  );
  return (
    <>
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={canonical}
        keywords={meta.keywords}
        jsonLd={jsonLd}
        jsonLdId="applications-schema" />
      
      <ApplicationsHero />
      <section aria-label="Listado de aplicaciones" className="w-full">
        <Container className="py-16 md:py-24">
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {brand.applications.items.map((item, idx) =>
            <li key={item.title}>
                <ApplicationCard
                iconKey={item.iconKey}
                title={item.title}
                summary={item.summary}
                detail={item.detail}
                index={idx} />
              
              </li>
            )}
          </ul>
        </Container>
      </section>
    </>);

}