import React from 'react';
import { Container } from '../shared/Container';
import { brand } from '../../brand';
export function DefinitionBlock() {
  const { definition } = brand.home;
  return (
    <section
      aria-labelledby="definition-heading"
      className="w-full border-b border-border">
      
      <Container className="py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-wider text-text-tertiary">
              {definition.heading}
            </p>
          </div>
          <div className="md:col-span-8 max-w-prose">
            <p className="text-xl md:text-2xl leading-relaxed text-text-primary font-medium">
              {definition.body}
            </p>
            <p className="mt-6 text-base md:text-lg text-text-secondary leading-relaxed">
              {definition.extended}
            </p>
          </div>
        </div>
      </Container>
    </section>);

}