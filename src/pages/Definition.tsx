import React, { useMemo } from 'react';
import { SeoHead } from '../components/shared/SeoHead';
import { Container } from '../components/shared/Container';
import { DefinitionHero } from '../components/definition/DefinitionHero';
import { DefinitionTOC } from '../components/definition/DefinitionTOC';
import { DefinitionSection } from '../components/definition/DefinitionSection';
import { RelatedTerms } from '../components/definition/RelatedTerms';
import { brand } from '../brand';
import {
  buildArticleSchema,
  buildDefinedTermSchema,
  buildBreadcrumbSchema } from
'../lib/schema';
export function Definition() {
  const meta = brand.seo.perRoute['/que-es-marketing-agentico'];
  const canonical = `${brand.seo.baseUrl}/que-es-marketing-agentico`;
  const jsonLd = useMemo(
    () => [
    buildArticleSchema(),
    buildDefinedTermSchema(),
    buildBreadcrumbSchema([
    {
      name: 'Inicio',
      url: '/'
    },
    {
      name: brand.definition.h1,
      url: '/que-es-marketing-agentico'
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
        jsonLdId="definition-schema" />
      
      <DefinitionHero />
      <article className="w-full">
        <Container className="py-16 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <DefinitionTOC />
            </aside>
            <div className="lg:col-span-9">
              <div className="flex flex-col gap-16">
                {brand.definition.sections.map((section) =>
                <DefinitionSection key={section.id} section={section} />
                )}
                <RelatedTerms />
              </div>
            </div>
          </div>
        </Container>
      </article>
    </>);

}