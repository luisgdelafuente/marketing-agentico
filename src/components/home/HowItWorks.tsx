import React from 'react';
import { Container } from '../shared/Container';
import { brand } from '../../brand';
export function HowItWorks() {
  const { howItWorks } = brand.home;
  return (
    <section
      aria-labelledby="how-heading"
      className="w-full border-b border-border">
      
      <Container className="py-16 md:py-24">
        <div className="max-w-3xl">
          <h2
            id="how-heading"
            className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
            
            {howItWorks.heading}
          </h2>
          <p className="mt-4 text-base md:text-lg text-text-secondary leading-relaxed">
            {howItWorks.intro}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {howItWorks.steps.map((step) =>
          <li
            key={step.number}
            className="flex flex-col gap-3 bg-surface1 p-8">
            
              <span className="font-mono text-sm text-accent">
                {step.number}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-text-primary">
                {step.title}
              </h3>
              <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                {step.body}
              </p>
            </li>
          )}
        </ol>
      </Container>
    </section>);

}