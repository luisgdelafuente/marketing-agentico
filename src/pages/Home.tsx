import React from 'react';
import { SeoHead } from '../components/shared/SeoHead';
import { Hero } from '../components/home/Hero';
import { DefinitionBlock } from '../components/home/DefinitionBlock';
import { HowItWorks } from '../components/home/HowItWorks';
import { ApplicationsPreviewGrid } from '../components/home/ApplicationsPreviewGrid';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { brand } from '../brand';
import { buildFaqSchema } from '../lib/schema';
import { useFadeInOnScroll } from '../components/shared/useFadeInOnScroll';
export function Home() {
  useFadeInOnScroll();
  const meta = brand.seo.perRoute['/'];
  const canonical = `${brand.seo.baseUrl}/`;
  return (
    <>
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={canonical}
        keywords={meta.keywords}
        jsonLd={[buildFaqSchema()]}
        jsonLdId="home-schema" />
      
      <Hero />
      <DefinitionBlock />
      <HowItWorks />
      <ApplicationsPreviewGrid />
      <FaqAccordion />
    </>);

}