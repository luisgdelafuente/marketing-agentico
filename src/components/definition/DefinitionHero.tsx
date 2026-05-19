import React from 'react';
import { Container } from '../shared/Container';
import { brand } from '../../brand';
import { ClockIcon } from 'lucide-react';
export function DefinitionHero() {
  const { h1, canonicalDefinition, lastUpdated } = brand.definition;
  return (
    <header className="w-full border-b border-border bg-surface1/30">
      <Container className="py-16 md:py-24">
        <p className="text-xs uppercase tracking-wider text-text-tertiary">
          Guía de referencia
        </p>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-text-primary leading-[1.1]">
          {h1}
        </h1>
        <p className="mt-8 max-w-prose text-lg md:text-xl text-text-primary leading-relaxed">
          {canonicalDefinition}
        </p>
        <p className="mt-8 inline-flex items-center gap-2 text-xs text-text-tertiary">
          <ClockIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {lastUpdated}
        </p>
      </Container>
    </header>);

}