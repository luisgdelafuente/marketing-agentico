import React from 'react';
import { Container } from '../shared/Container';
import { brand } from '../../brand';
export function ApplicationsHero() {
  return (
    <header className="w-full border-b border-border bg-surface1/30">
      <Container className="py-16 md:py-24">
        <p className="text-xs uppercase tracking-wider text-text-tertiary">
          Casos de uso
        </p>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-text-primary leading-[1.1]">
          {brand.applications.h1}
        </h1>
        <p className="mt-6 max-w-prose text-lg md:text-xl text-text-secondary leading-relaxed">
          {brand.applications.intro}
        </p>
      </Container>
    </header>);

}